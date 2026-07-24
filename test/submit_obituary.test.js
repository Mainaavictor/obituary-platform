const test = require('node:test');
const assert = require('node:assert/strict');
const router = require('../routes/submit_obituary');

test('rejects a death date before the birth date', () => {
  const errors = router.validatePayload({
    name: 'Ada Lovelace',
    date_of_birth: '1990-01-01',
    date_of_death: '1989-01-01',
    content: 'A short but valid obituary body with enough detail.',
    author: 'Grace Hopper'
  });

  assert.ok(errors.includes('Date of death must be after date of birth.'));
});

test('accepts a death date after the birth date', () => {
  const errors = router.validatePayload({
    name: 'Ada Lovelace',
    date_of_birth: '1990-01-01',
    date_of_death: '2020-01-01',
    content: 'A short but valid obituary body with enough detail.',
    author: 'Grace Hopper'
  });

  assert.ok(!errors.includes('Date of death must be after date of birth.'));
});
