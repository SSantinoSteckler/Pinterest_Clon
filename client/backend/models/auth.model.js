import { Crypt, CryptCompare } from '../libs/crypt.js';
import { dateNow as createdAt } from '../libs/date.js';
import { pool } from '../dbpool.js';
import { createHash } from 'node:crypto';
import { googleIsAuthoritativeForEmail } from '../libs/google-oauth.js';

export default class AuthModel {
  static async googleProfileIsComplete({ id }) {
    const result = await pool.query(
      `SELECT (birthdate IS NOT NULL AND gender_id IS NOT NULL AND
        country_id IS NOT NULL AND lang_id IS NOT NULL) AS complete
       FROM users WHERE id = $1 AND google_sub IS NOT NULL`,
      [id]
    );
    return Boolean(result.rows[0]?.complete);
  }

  static async completeGoogleProfile({ id, birthdate, genderId, countryId, langId }) {
    const result = await pool.query(
      `UPDATE users SET birthdate = $2, gender_id = $3,
        country_id = $4, lang_id = $5
       WHERE id = $1 AND google_sub IS NOT NULL RETURNING id`,
      [id, birthdate, genderId, countryId, langId]
    );
    return result.rowCount > 0;
  }

  static async findOrCreateGoogleUser({ sub, email, givenName, familyName, picture, locale, hostedDomain }) {
    const linked = await pool.query('SELECT id FROM users WHERE google_sub = $1', [sub]);
    if (linked.rowCount) return linked.rows[0].id;

    const existing = await pool.query(
      'SELECT id, google_sub FROM users WHERE lower(email_address) = lower($1)',
      [email]
    );
    if (existing.rowCount) {
      if (existing.rows[0].google_sub && existing.rows[0].google_sub !== sub) {
        throw new Error('GOOGLE_ACCOUNT_CONFLICT');
      }
      if (!existing.rows[0].google_sub && !googleIsAuthoritativeForEmail({ email, hostedDomain })) {
        throw new Error('GOOGLE_EXISTING_EMAIL_NEEDS_PASSWORD');
      }
      const linkedAccount = await pool.query(
        'UPDATE users SET google_sub = $1 WHERE id = $2 AND (google_sub IS NULL OR google_sub = $1) RETURNING id',
        [sub, existing.rows[0].id]
      );
      if (!linkedAccount.rowCount) throw new Error('GOOGLE_ACCOUNT_CONFLICT');
      return linkedAccount.rows[0].id;
    }

    const lang = ['en', 'es', 'pt'].includes(locale?.slice(0, 2)) ? locale.slice(0, 2) : 'en';
    const language = await pool.query(
      'SELECT id FROM languages WHERE abbreviation = $1 LIMIT 1',
      [lang]
    );
    if (!language.rowCount) throw new Error('GOOGLE_LANGUAGE_NOT_CONFIGURED');

    const baseName = email.split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 20) || 'user';
    const suffix = createHash('sha256').update(sub).digest('hex').slice(0, 8);
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const username = `${baseName}_${suffix}${attempt > 0 ? attempt : ''}`;
      try {
        const created = await pool.query(
          `INSERT INTO users
            (username, email_address, google_sub, lang_id, name, surname, avatar, avatar_letter)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           RETURNING id`,
          [username, email, sub, language.rows[0].id, givenName || null,
            familyName || null, picture || null, (givenName || username).charAt(0).toUpperCase()]
        );
        return created.rows[0].id;
      } catch (error) {
        if (error.code !== '23505') throw error;
        const account = await pool.query(
          'SELECT id, google_sub FROM users WHERE lower(email_address) = lower($1)',
          [email]
        );
        if (account.rowCount) {
          if (account.rows[0].google_sub !== sub) throw new Error('GOOGLE_ACCOUNT_CONFLICT');
          return account.rows[0].id;
        }
      }
    }
    throw new Error('GOOGLE_USERNAME_UNAVAILABLE');
  }

  static async checkIfEmailAlreadyExists({ emailAddress }) {
    const response = await pool.query(
      'SELECT id FROM users WHERE email_address = $1;',
      [emailAddress]
    );

    if (!response.rowCount) return { response, ok: true };
    return { response, ok: false };
  }

  static async register({
    emailAddress,
    password,
    username,
    birthdate,
    genderId,
    langId,
    countryId,
    avatarBackground,
    avatarLetterColor,
    avatarLetter,
    avatar,
  }) {
    const alreadyExists = await pool.query(
      'SELECT id FROM users WHERE username = $1;',
      [username]
    );

    if (alreadyExists.rowCount) throw new Error('Username already exists!');

    const encryptedPassword = await Crypt(password);

    const response = await pool.query(
      'INSERT INTO users(username, email_address, password, country_id, lang_id, birthdate, gender_id, created_at, avatar_background, avatar_letter, avatar_letter_color, avatar) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING id;',
      [
        username,
        emailAddress,
        encryptedPassword,
        countryId,
        langId,
        birthdate,
        genderId,
        createdAt,
        avatarBackground,
        avatarLetter,
        avatarLetterColor,
        avatar,
      ]
    );

    const [data] = response.rows;

    if (response) return { response: data, ok: true };

    return { response, ok: false };
  }

  static async logIn({ emailAddress, password }) {
    const getUserPassword = await pool.query(
      'SELECT password FROM users WHERE email_address = $1;',
      [emailAddress]
    );

    if (!getUserPassword.rowCount) throw new Error('Invalid credentials');

    const [user] = getUserPassword.rows;
    const { password: dbUserPassword } = user;

    const validUserPassword = await CryptCompare(password, dbUserPassword);
    if (!validUserPassword) throw new Error('Invalid user password!');

    const response = await pool.query(
      'SELECT id FROM users WHERE email_address = $1;',
      [emailAddress]
    );

    const [data] = response.rows;

    if (response) return { response: data, ok: true };

    return { response, ok: false };
  }

  static async recoverAccount({ emailAddress }) {
    const response = await pool.query(
      'SELECT password FROM users WHERE email_address = $1;',
      [emailAddress]
    );

    const [data] = response.rows;

    if (response.rowCount) return { response: data, ok: true };

    return { response, ok: false };
  }

  static async resetPassword({ password, emailAddress }) {
    const encryptedPassword = await Crypt(password);

    const response = await pool.query(
      'UPDATE users SET password = $1 WHERE email_address = $2;',
      [encryptedPassword, emailAddress]
    );

    if (!response.rowCount) return { response, ok: false };

    return { response, ok: true };
  }
}
