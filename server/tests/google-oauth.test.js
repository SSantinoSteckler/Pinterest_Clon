import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

process.env.FRONTEND_ORIGIN = 'http://localhost:3000';
process.env.GOOGLE_CLIENT_ID = 'test-client-id';
process.env.GOOGLE_CLIENT_SECRET = 'test-client-secret';

const { createGoogleAuthorization, getGoogleProfile, googleCallbackUrl, googleIsAuthoritativeForEmail } =
  await import('../libs/google-oauth.js');
const { googleProfileSchema } = await import('../schemas/auth.schema.js');

test('Google profile completion requires all fields and a valid age', () => {
  const data = {
    birthdate: '2000-01-01',
    genderId: '00000000-0000-4000-8000-000000000003',
    countryId: '00000000-0000-4000-8000-000000000021',
    langId: '00000000-0000-4000-8000-000000000011',
  };
  assert.equal(googleProfileSchema.safeParse(data).success, true);
  assert.equal(googleProfileSchema.safeParse({ ...data, countryId: '' }).success, false);
  assert.equal(googleProfileSchema.safeParse({ ...data, birthdate: '2020-01-01' }).success, false);
});

test('existing account linking requires a Google-owned email domain', () => {
  assert.equal(googleIsAuthoritativeForEmail({ email: 'person@gmail.com' }), true);
  assert.equal(googleIsAuthoritativeForEmail({ email: 'person@example.com' }), false);
  assert.equal(googleIsAuthoritativeForEmail({ email: 'person@example.com', hostedDomain: 'example.com' }), true);
});

test('Google authorization uses the frontend callback, state and PKCE', () => {
  const { url, state, verifier } = createGoogleAuthorization();
  const authorization = new URL(url);

  assert.equal(googleCallbackUrl(), 'http://localhost:3000/api/auth/callback/google');
  assert.equal(authorization.searchParams.get('redirect_uri'), googleCallbackUrl());
  assert.equal(authorization.searchParams.get('state'), state);
  assert.equal(authorization.searchParams.get('scope'), 'openid email profile');
  assert.equal(authorization.searchParams.get('code_challenge_method'), 'S256');
  assert.equal(
    authorization.searchParams.get('code_challenge'),
    createHash('sha256').update(verifier).digest('base64url')
  );
});

test('Google profile requires a verified email', async () => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url, options });
    return new Response(JSON.stringify(
      requests.length === 1
        ? { access_token: 'test-token' }
        : { sub: 'google-id', email: 'person@example.com', email_verified: false }
    ), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };

  try {
    await assert.rejects(
      getGoogleProfile({ code: 'test-code', verifier: 'test-verifier' }),
      /GOOGLE_EMAIL_NOT_VERIFIED/
    );
    assert.equal(requests[0].options.body.get('code_verifier'), 'test-verifier');
    assert.equal(requests[0].options.body.get('redirect_uri'), googleCallbackUrl());
    assert.equal(requests[1].options.headers.Authorization, 'Bearer test-token');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
