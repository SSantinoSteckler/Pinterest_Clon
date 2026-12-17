import jwt from 'jsonwebtoken';
import { SECRETKEY } from '../config.js';

const signingKey = (passwordHash) => `${SECRETKEY}:${passwordHash}`;

export const createPasswordResetToken = ({ emailAddress, passwordHash }) => {
  if (!SECRETKEY) throw new Error('SECRETKEY is required');
  return jwt.sign({ emailAddress, purpose: 'password-reset' }, signingKey(passwordHash), {
    expiresIn: '15m',
  });
};

export const readPasswordResetEmail = (token) => {
  const decoded = jwt.decode(token);
  if (!decoded || typeof decoded !== 'object') return null;
  if (decoded.purpose !== 'password-reset') return null;
  return typeof decoded.emailAddress === 'string' ? decoded.emailAddress : null;
};

export const verifyPasswordResetToken = ({ token, passwordHash }) => {
  try {
    if (!SECRETKEY) return null;
    const decoded = jwt.verify(token, signingKey(passwordHash));
    return decoded.purpose === 'password-reset' ? decoded.emailAddress : null;
  } catch {
    return null;
  }
};
