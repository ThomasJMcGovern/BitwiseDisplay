import { test } from 'node:test'
import assert from 'node:assert/strict'
import { weights, parseByte, flip, combine, displayBits, transcript } from './logic.mjs'

test('an unsigned byte is a decimal integer between 0 and 255', () => {
  for (const [text, number] of [['0', 0], [' 008 ', 8], ['255', 255]]) assert.equal(parseByte(text), number)
  for (const text of ['', ' ', '256', '1.5', '-1', '2e1', '0xff', '4a']) assert.equal(parseByte(text), null)
})

test('each switch flips only its own bit and is reversible', () => {
  assert.deepEqual(weights, [128, 64, 32, 16, 8, 4, 2, 1])
  for (let value = 0; value <= 255; value++) {
    for (const weight of weights) {
      const set = Math.floor(value / weight) % 2
      assert.equal(flip(value, weight), set ? value - weight : value + weight)
      assert.equal(flip(flip(value, weight), weight), value)
    }
    assert.equal(parseInt(displayBits(value).replaceAll(' ', ''), 2), value)
  }
})

test('AND and OR match their truth tables on all 65,536 byte pairs', () => {
  // Derive each bit with arithmetic so the oracle does not reuse the operators under test.
  for (let a = 0; a < 256; a++) {
    for (let b = 0; b < 256; b++) {
      let intersection = 0
      let union = 0
      for (const weight of weights) {
        const x = Math.floor(a / weight) % 2
        const y = Math.floor(b / weight) % 2
        if (x && y) intersection += weight
        if (x || y) union += weight
      }
      assert.equal(combine(a, b, 'AND'), intersection)
      assert.equal(combine(a, b, 'OR'), union)
    }
  }
  assert.throws(() => combine(1, 2, 'OTHER'), RangeError)
})

test('the 12 and 10 example reproduces both original C output blocks', () => {
  for (const [name, sign, binary] of [['AND', '&', '00001000'], ['OR', '|', '00001110']]) {
    const prefix = '00000000 00000000 00000000 '
    assert.equal(transcript(12, 10, name),
      'number1 ' + sign + ' mask1 result\n' + prefix + '00001100 \n' +
      name + '\n' + prefix + '00001010 \n==\n' + prefix + binary + ' \n')
  }
})
