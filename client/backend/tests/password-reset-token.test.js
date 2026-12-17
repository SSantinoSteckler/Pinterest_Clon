import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';

process.env.SECRETKEY = 'local-test-secret';
const {
  createPasswordResetToken,
  readPasswordResetEmail,
  verifyPasswordResetToken,
} = await import('../libs/password-reset-token.js');

test('reset token expires and is tied to the current password hash', () => {
  const emailAddress = 'person@example.com';
  const token = createPasswordResetToken({ emailAddress, passwordHash: 'old-hash' });

  assert.equal(readPasswordResetEmail(token), emailAddress);
  assert.equal(verifyPasswordResetToken({ token, passwordHash: 'old-hash' }), emailAddress);
  assert.equal(verifyPasswordResetToken({ token, passwordHash: 'new-hash' }), null);

  const expiredToken = jwt.sign(
    { emailAddress, purpose: 'password-reset' },
    'local-test-secret:old-hash',
    { expiresIn: -1 }
  );
  assert.equal(verifyPasswordResetToken({ token: expiredToken, passwordHash: 'old-hash' }), null);
});

test('ordinary session tokens cannot be used for password reset', () => {
  const token = jwt.sign({ emailAddress: 'person@example.com' }, 'local-test-secret:old-hash');
  assert.equal(readPasswordResetEmail(token), null);
});
