import test from 'node:test'
import assert from 'node:assert/strict'
import { SCORE_SYMBOLS } from '../src/browser/popup/score_symbols.js'

const descriptionOf = name => SCORE_SYMBOLS.find(sym => sym.name === name)?.description

test('every symbol is listed once with a description', () => {
  const names = SCORE_SYMBOLS.map(sym => sym.name)
  assert.equal(new Set(names).size, names.length)
  for (const sym of SCORE_SYMBOLS) {
    assert.match(sym.name, /^[A-Z0-9_]+$/, sym.name)
    assert.ok(sym.description.trim().length > 0, sym.name)
  }
})

test('describes the Fastmail sender reputation tags (#82)', () => {
  for (const name of [
    'ME_SENDERREP_ALLOW',
    'ME_SENDERREP_HAM',
    'ME_SENDERREP_NEUTRAL',
    'ME_SENDERREP_SPAM',
    'ME_SENDERREP_DENY'
  ]) {
    assert.match(descriptionOf(name), /^Fastmail: sender has/, name)
  }
})

test('fixes descriptions that were cut off or belonged to another rule', () => {
  assert.equal(descriptionOf('FWD_GOOGLE'), 'Message was forwarded by Google')
  assert.equal(descriptionOf('TO_DN_RECIPIENTS'), 'To header display name is "Recipients"')
  assert.equal(descriptionOf('R_SUSPICIOUS_IMAGES'), 'Message has high image to text ratio')
  assert.equal(descriptionOf('SPECIFIC_CONTENT_CHECK'), undefined)
})
