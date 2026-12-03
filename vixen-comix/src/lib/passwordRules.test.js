import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MIN_PASSWORD_LENGTH, PASSWORD_RULES_TEXT, passwordProblem } from './passwordRules.js'

test('a password with every kind of character is accepted', () => {
  assert.equal(passwordProblem('Fox!Comix2026'), null)
  assert.equal(passwordProblem('aA1!aA1!'), null)
})

test('short passwords are refused first', () => {
  assert.match(passwordProblem('aA1!'), /at least 8 characters/)
  assert.match(passwordProblem(''), /at least 8 characters/)
  assert.match(passwordProblem(undefined), /at least 8 characters/)
  assert.equal(MIN_PASSWORD_LENGTH, 8)
})

test('the message names what is missing', () => {
  assert.equal(passwordProblem('password123'), 'Your password also needs an uppercase letter and a symbol such as ! or ?.')
  assert.equal(passwordProblem('PASSWORD123!'), 'Your password also needs a lowercase letter.')
  assert.equal(passwordProblem('Password!!!'), 'Your password also needs a number.')
  assert.equal(passwordProblem('Password123'), 'Your password also needs a symbol such as ! or ?.')
  assert.equal(
    passwordProblem('abcdefgh'),
    'Your password also needs an uppercase letter, a number and a symbol such as ! or ?.',
  )
})

test('every symbol Supabase accepts counts, and a space or letter with an accent does not', () => {
  for (const symbol of '!@#$%^&*()_+-=[]{};\':"\\|<>?,./`~') {
    assert.equal(passwordProblem(`Abcdef1${symbol}`), null, `symbol ${symbol}`)
  }
  assert.match(passwordProblem('Abcdef1 é'), /symbol/)
})

test('the hint on the page lists the same rules', () => {
  assert.match(PASSWORD_RULES_TEXT, /8 characters/)
  assert.match(PASSWORD_RULES_TEXT, /lowercase/)
  assert.match(PASSWORD_RULES_TEXT, /uppercase/)
  assert.match(PASSWORD_RULES_TEXT, /number/)
  assert.match(PASSWORD_RULES_TEXT, /symbol/)
})
