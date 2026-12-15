import { createHash, randomBytes } from 'node:crypto';
import { FRONTEND_ORIGIN, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from '../config.js';

const callbackPath = '/pinterest-clon-api/auth/google/callback';

export const googleOAuthIsConfigured = () =>
  Boolean(FRONTEND_ORIGIN && GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

export const googleIsAuthoritativeForEmail = ({ email, hostedDomain }) => {
  const domain = email.toLowerCase().split('@')[1];
  return domain === 'gmail.com' ||
    (typeof hostedDomain === 'string' && hostedDomain.toLowerCase() === domain);
};

export const googleCallbackUrl = () => new URL(callbackPath, FRONTEND_ORIGIN).toString();

export const createGoogleAuthorization = () => {
  const state = randomBytes(32).toString('base64url');
  const verifier = randomBytes(32).toString('base64url');
  const challenge = createHash('sha256').update(verifier).digest('base64url');
  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  url.search = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: googleCallbackUrl(),
    response_type: 'code',
    scope: 'openid email profile',
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
    prompt: 'select_account',
  }).toString();
  return { url: url.toString(), state, verifier };
};

export const getGoogleProfile = async ({ code, verifier }) => {
  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: GOOGLE_CLIENT_ID,
      client_secret: GOOGLE_CLIENT_SECRET,
      redirect_uri: googleCallbackUrl(),
      grant_type: 'authorization_code',
      code_verifier: verifier,
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!tokenResponse.ok) throw new Error('GOOGLE_TOKEN_EXCHANGE_FAILED');
  const token = await tokenResponse.json();
  if (typeof token.access_token !== 'string') throw new Error('GOOGLE_TOKEN_MISSING');

  const profileResponse = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${token.access_token}` },
    signal: AbortSignal.timeout(10000),
  });
  if (!profileResponse.ok) throw new Error('GOOGLE_PROFILE_FAILED');
  const profile = await profileResponse.json();
  if (
    typeof profile.sub !== 'string' || !profile.sub ||
    typeof profile.email !== 'string' || !profile.email ||
    profile.email_verified !== true
  ) {
    throw new Error('GOOGLE_EMAIL_NOT_VERIFIED');
  }
  return {
    sub: profile.sub,
    email: profile.email,
    givenName: typeof profile.given_name === 'string' ? profile.given_name : '',
    familyName: typeof profile.family_name === 'string' ? profile.family_name : '',
    picture: typeof profile.picture === 'string' ? profile.picture : '',
    locale: typeof profile.locale === 'string' ? profile.locale : 'en',
    hostedDomain: typeof profile.hd === 'string' ? profile.hd : '',
  };
};
