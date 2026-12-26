import { weights, parseByte, flip, combine, transcript } from './logic.mjs'

const find = id => document.getElementById(id)
const defaults = { input: 12, mask: 10 }
const values = { ...defaults }
const rows = Object.keys(values)
const switches = {}
const operators = document.querySelectorAll('input[name="operator"]')

function addCells(container, create) {
  return weights.map(weight => {
    const cell = create(weight)
    find(container).append(cell)
    return cell
  })
}

addCells('weights', weight => {
  const cell = document.createElement('span')
  cell.textContent = weight
  return cell
})
const lamps = addCells('result-bits', () => document.createElement('span'))

function setError(row, invalid) {
  find(row).setAttribute('aria-invalid', String(invalid))
  const error = find(row + '-error')
  const text = invalid ? 'Enter a whole number from 0 to 255.' : ''
  if (error.textContent !== text) error.textContent = text
}

function syncInput(row) {
  find(row).value = values[row]
  setError(row, false)
}

for (const row of rows) {
  switches[row] = addCells(row + '-bits', weight => {
    const button = document.createElement('button')
    button.type = 'button'
    button.setAttribute('aria-label', row + ' bit ' + weight)
    button.addEventListener('click', () => {
      values[row] = flip(values[row], weight)
      syncInput(row)
      render()
    })
    return button
  })
  const field = find(row)
  field.addEventListener('input', () => {
    const byte = parseByte(field.value)
    setError(row, byte === null)
    if (byte !== null) values[row] = byte
    render()
  })
  field.addEventListener('focus', () => field.select())
  field.addEventListener('blur', () => syncInput(row))
  field.addEventListener('keydown', event => {
    if (event.key === 'Escape') field.blur()
    if (event.key === 'Enter' && parseByte(field.value) !== null) field.blur()
  })
}

function setBit(cell, bit) {
  const digit = bit ? '1' : '0'
  if (cell.textContent === digit) return
  cell.textContent = digit
  if (cell.tagName === 'BUTTON') cell.setAttribute('aria-pressed', String(Boolean(bit)))
  else cell.classList.toggle('on', Boolean(bit))
}

function render() {
  const operation = document.querySelector('input[name="operator"]:checked').value
  const { input, mask } = values
  const result = combine(input, mask, operation)
  weights.forEach((weight, i) => {
    for (const row of rows) setBit(switches[row][i], values[row] & weight)
    setBit(lamps[i], result & weight)
  })
  find('rule').textContent = operation === 'AND'
    ? 'A bit lights up when both switches above it are on.'
    : 'A bit lights up when at least one switch above it is on.'
  find('result').value = result
  const label = input + ' ' + operation + ' ' + mask + ' equals ' + result
  find('result').setAttribute('aria-label', label)
  find('listing').textContent = transcript(input, mask, operation)
}

function reset() {
  Object.assign(values, defaults)
  for (const row of rows) syncInput(row)
  operators[0].checked = true
  render()
}

for (const radio of operators) radio.addEventListener('change', render)
find('reset').addEventListener('click', reset)
reset()
