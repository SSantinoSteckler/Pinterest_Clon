import AuthModel from '../models/auth.model.js';
import { createJWT } from '../libs/jwt.js';
import generateUserAuthCode from '../libs/generateUserAuthCode.js';
import {
  registerSchema,
  loginSchema,
  resetPasswordSchema,
  recoverAccountSchema,
  checkEmailAddressSchema,
  googleProfileSchema,
} from '../schemas/auth.schema.js';
import { resend } from '../resend.js';
import { recoverAccountEmail } from '../email.js';
import { FRONTEND_ORIGIN, NODE_ENV } from '../config.js';
import {
  createGoogleAuthorization,
  getGoogleProfile,
  googleOAuthIsConfigured,
} from '../libs/google-oauth.js';
import { uploadImage } from '../libs/storage-files.js';
import {
  createPasswordResetToken,
  readPasswordResetEmail,
  verifyPasswordResetToken,
} from '../libs/password-reset-token.js';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  maxAge: 1000 * 60 * 60 * 24 * 30,
  secure: NODE_ENV === 'production',
};

const googleCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: NODE_ENV === 'production',
  path: '/api/auth/callback/google',
  maxAge: 10 * 60 * 1000,
};
const googleCookieClearOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: NODE_ENV === 'production',
  path: '/api/auth/callback/google',
};

const googleErrorUrl = (reason) =>
  new URL(`/auth/google-error?reason=${encodeURIComponent(reason)}`, FRONTEND_ORIGIN).toString();

export default class AuthController {
  static startGoogle(req, res) {
    if (!googleOAuthIsConfigured()) {
      return FRONTEND_ORIGIN
        ? res.redirect(googleErrorUrl('configuration'))
        : res.status(503).json({ message: 'Google login is not configured.' });
    }
    const { url, state, verifier } = createGoogleAuthorization();
    return res
      .cookie('google_oauth_state', state, googleCookieOptions)
      .cookie('google_oauth_verifier', verifier, googleCookieOptions)
      .redirect(url);
  }

  static async finishGoogle(req, res) {
    const state = req.cookies.google_oauth_state;
    const verifier = req.cookies.google_oauth_verifier;
    res.clearCookie('google_oauth_state', googleCookieClearOptions);
    res.clearCookie('google_oauth_verifier', googleCookieClearOptions);

    if (!googleOAuthIsConfigured()) {
      return res.redirect(googleErrorUrl('configuration'));
    }
    if (req.query.error) return res.redirect(googleErrorUrl('denied'));
    if (
      typeof req.query.code !== 'string' ||
      typeof req.query.state !== 'string' ||
      typeof state !== 'string' ||
      typeof verifier !== 'string' ||
      !state || req.query.state !== state
    ) {
      return res.redirect(googleErrorUrl('expired'));
    }

    try {
      const profile = await getGoogleProfile({ code: req.query.code, verifier });
      const id = await AuthModel.findOrCreateGoogleUser(profile);
      const profileComplete = await AuthModel.googleProfileIsComplete({ id });
      const accessToken = await createJWT({ id });
      return res
        .cookie('access_token', accessToken, cookieOptions)
        .redirect(new URL(profileComplete ? '/' : '/auth/complete-profile', FRONTEND_ORIGIN).toString());
    } catch (error) {
      console.error('Google OAuth callback failed:', error);
      return res.redirect(googleErrorUrl(
        error?.message === 'GOOGLE_EXISTING_EMAIL_NEEDS_PASSWORD' ? 'existing-account' : 'failed'
      ));
    }
  }

  static async completeGoogleProfile(req, res) {
    const parsed = googleProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: 'Invalid profile data.', issues: parsed.error.issues });
    }
    try {
      const updated = await AuthModel.completeGoogleProfile({ id: req.user.id, ...parsed.data });
      if (!updated) return res.status(403).json({ message: 'Google account required.' });
      return res.status(200).json({ message: 'Profile complete.' });
    } catch (error) {
      console.error('Cannot complete Google profile:', error);
      return res.status(400).json({ message: 'Cannot save profile data.' });
    }
  }

  static async checkIfEmailAlreadyExists(req, res) {
    const { emailAddress } = req.body;

    try {
      const result = checkEmailAddressSchema.safeParse({ emailAddress });

      if (!result.success) {
        return res.status(400).json({ issues: result.error.issues });
      }
    } catch (err) {
      return res.status(500).json({ message: 'Internal error!' });
    }

    try {
      const alreadyExists = await AuthModel.checkIfEmailAlreadyExists({
        emailAddress,
      });

      if (alreadyExists.ok) {
        return res.status(200).json({ message: 'Valid email address!' });
      }

      return res.status(400).json({ message: 'Email address already exists!' });
    } catch (err) {
      return res.status(400).json({ message: 'Email address already exists!' });
    }
  }

  static async register(req, res) {
    let avatar;

    const {
      password,
      emailAddress,
      birthdate,
      username,
      genderId,
      countryId,
      langId,
      avatarBackground,
      avatarLetterColor,
      avatarLetter,
    } = req.body;

    try {
      const result = registerSchema.safeParse(req.body);

      if (!result.success) {
        return res.status(400).json({ issues: result.error.issues });
      }
    } catch (err) {
      return res.status(500).json({ message: 'Internal error!' });
    }

    try {
      if (req.files?.avatar) {
        const result = await uploadImage(req.files.avatar.tempFilePath);
        avatar = result.secure_url;
      }
      const data = await AuthModel.register({
        password,
        emailAddress,
        birthdate,
        username,
        genderId,
        countryId,
        langId,
        avatarBackground,
        avatarLetterColor,
        avatarLetter,
        avatar,
      });

      if (data.ok) {
        const { id } = data.response;

        const accessToken = await createJWT({
          id,
        });

        res
          .status(200)
          .cookie('access_token', accessToken, cookieOptions)
          .json({ message: 'User successfully created!' });
      }
    } catch (err) {
      console.error(err);
      return res.status(401).json({ message: 'User already exists!' });
    }
  }

  static async logIn(req, res) {
    const { emailAddress, password } = req.body;

    try {
      const result = loginSchema.safeParse(req.body);

      if (!result.success) {
        return res.status(400).json({ issues: result.error.issues });
      }
    } catch (err) {
      return res.status(500).json({ message: 'Internal error!' });
    }

    try {
      const data = await AuthModel.logIn({
        emailAddress,
        password,
      });

      if (data.ok) {
        const { id } = data.response;

        const accessToken = await createJWT({
          id,
        });

        res
          .status(200)
          .cookie('access_token', accessToken, cookieOptions)
          .json({ message: 'User successfully logged in!' });
      }
    } catch (err) {
      return res
        .status(404)
        .json({ message: 'User not found! Try to create a new account!' });
    }
  }

  static async logOut(req, res) {
    res.cookie('access_token', '', {
      expires: new Date(Date.now()),
    });

    return res.status(200).json({ message: 'User successfully logout!' });
  }

  static async recoverAccount(req, res) {
    const { emailAddress } = req.body;

    if (!resend) {
      return res.status(503).json({ message: 'Password recovery email is not configured.' });
    }

    try {
      const result = recoverAccountSchema.safeParse({ emailAddress });

      if (!result.success) {
        return res.status(400).json({ issues: result.error.issues });
      }
    } catch (err) {
      return res.status(500).json({ message: 'Internal error!' });
    }

    try {
      const checkIfExists = await AuthModel.recoverAccount({ emailAddress });

      if (checkIfExists.ok) {
        const token = createPasswordResetToken({
          emailAddress,
          passwordHash: checkIfExists.response.password,
        });
        const resetPasswordEmail = await recoverAccountEmail({ emailAddress, token });

        const { data, error } = await resend.emails.send(resetPasswordEmail);

        if (error) {
          console.error(error);
          return res.status(400).json({ message: 'Cannot send email!' });
        }

        return res.status(200).json({ message: 'If the account exists, a reset email was sent.' });
      }
      return res.status(200).json({ message: 'If the account exists, a reset email was sent.' });
    } catch (err) {
      return res.status(500).json({ message: 'Cannot send reset email!' });
    }
  }

  static async resetPassword(req, res) {
    const { password, token } = req.body;
    const emailAddress = typeof token === 'string' ? readPasswordResetEmail(token) : null;

    if (!emailAddress) {
      return res.status(400).json({ message: 'Invalid or expired reset link.' });
    }

    try {
      const result = resetPasswordSchema.safeParse({ password, emailAddress });

      if (!result.success) {
        return res.status(400).json({ issues: result.error.issues });
      }
    } catch (err) {
      return res.status(500).json({ message: 'Internal error!' });
    }

    try {
      const user = await AuthModel.recoverAccount({ emailAddress });
      if (!user.ok || verifyPasswordResetToken({ token, passwordHash: user.response.password }) !== emailAddress) {
        return res.status(400).json({ message: 'Invalid or expired reset link.' });
      }
      const data = await AuthModel.resetPassword({ password, emailAddress });

      if (data.ok) {
        return res
          .status(200)
          .json({ message: 'Account successfully recover!' });
      }
    } catch (err) {
      return res.status(401).json({ message: 'Cannot reset password!' });
    }
  }
}
