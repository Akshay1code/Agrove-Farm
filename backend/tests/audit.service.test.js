const test = require('node:test');
const assert = require('node:assert/strict');
const { maskEmail, log } = require('../services/audit.service.js');

test('masks failed-login email addresses', () => {
  assert.equal(maskEmail('farmer@example.com'), 'fa***@example.com');
});

test('audit logging is fire-and-forget and never throws', () => {
  assert.doesNotThrow(() => log({ req: {}, action: 'LOGIN_FAILED', outcome: 'failed', reason: 'invalid credentials' }));
});
