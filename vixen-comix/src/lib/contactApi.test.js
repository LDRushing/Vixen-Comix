import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  DEFAULT_CONTACT_ENDPOINT,
  contactErrorMessage,
  resolveContactEndpoint,
  sendContactForm,
} from './contactApi.js'

test('an unset contact address falls back to /contact.php', () => {
  assert.equal(resolveContactEndpoint(undefined), DEFAULT_CONTACT_ENDPOINT)
  assert.equal(DEFAULT_CONTACT_ENDPOINT, '/contact.php')
})

test('an empty contact address switches the form off', () => {
  assert.equal(resolveContactEndpoint(''), '')
  assert.equal(resolveContactEndpoint('   '), '')
})

test('a custom contact address is used as given, trimmed', () => {
  assert.equal(resolveContactEndpoint(' https://example.com/send '), 'https://example.com/send')
})

test('sendContactForm posts JSON and keeps the status on failure', async () => {
  const original = globalThis.fetch
  const calls = []
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options })
    return { ok: false, status: 429 }
  }
  try {
    await assert.rejects(
      sendContactForm('/contact.php', { name: 'A', email: 'a@b.co', message: 'Hi', website: '' }),
      (error) => error.status === 429,
    )
    assert.equal(calls[0].url, '/contact.php')
    assert.equal(calls[0].options.method, 'POST')
    assert.deepEqual(JSON.parse(calls[0].options.body), {
      name: 'A',
      email: 'a@b.co',
      message: 'Hi',
      website: '',
    })
  } finally {
    globalThis.fetch = original
  }
})

test('error messages explain rate limits and bad input', () => {
  assert.match(contactErrorMessage({ status: 429 }), /try again in an hour/)
  assert.match(contactErrorMessage({ status: 422 }), /check your name/)
  assert.match(contactErrorMessage(new Error('x')), /Failed to send/)
})
