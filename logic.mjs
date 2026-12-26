export const weights = [128, 64, 32, 16, 8, 4, 2, 1]

export function parseByte(text) {
  const trimmed = text.trim()
  if (!/^\d{1,3}$/.test(trimmed) || Number(trimmed) > 255) return null
  return Number(trimmed)
}

export function flip(value, weight) {
  return value ^ weight
}

export function combine(input, mask, operation) {
  if (operation === 'AND') return input & mask
  if (operation === 'OR') return input | mask
  throw new RangeError('Expected AND or OR')
}

// The C program prints the most significant byte first, with a space after each byte.
export function displayBits(byte) {
  return '00000000 00000000 00000000 ' + byte.toString(2).padStart(8, '0') + ' '
}

export function transcript(input, mask, operation) {
  const result = combine(input, mask, operation)
  const symbol = operation === 'AND' ? '&' : '|'
  return [
    'number1 ' + symbol + ' mask1 result',
    displayBits(input),
    operation,
    displayBits(mask),
    '==',
    displayBits(result),
  ].join('\n') + '\n'
}
