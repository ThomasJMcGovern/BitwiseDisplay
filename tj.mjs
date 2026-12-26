const theme = document.querySelector('.tj-theme')
const root = document.documentElement
theme.hidden = false
theme.addEventListener('click', () => {
  const light = root.dataset.theme !== 'light'
  root.dataset.theme = light ? 'light' : 'dark'
  theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode')
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--tj-paper').trim()
})
