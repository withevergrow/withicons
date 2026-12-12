// forge/hand/blueprint/pinata.mjs — the drafted donkey pinata hanging from a short cord: a rounded body, raised neck and
// muzzle with one pointed ear, a scalloped fringe band, two stubby legs, a tassel tail and a small star beside it (the
// generated drawing was a block on stick legs that read as a chair or a llama).
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const dim = (a, b) => [
  ['path', { d: `M${a} 23H${b}M${a} 21.7V23.3M${b} 21.7V23.3`, ...con }],
  ['path', { d: `M${a - 0.65} 23.65L${a + 0.65} 22.35M${b - 0.65} 23.65L${b + 0.65} 22.35`, ...tick }],
]
const scallops = (x0, x1, y, n, s) => {
  const w = (x1 - x0) / n, r = Math.round(((w * w) / 4 + s * s) / (2 * s) * 100) / 100
  let d = `M${x0} ${y}`
  for (let i = 1; i <= n; i++) d += `A${r} ${r} 0 0 0 ${Math.round((x0 + w * i) * 100) / 100} ${y}`
  return d
}

export default function render() {
  return [
    ...dim(3, 16),
    ['path', { d: 'M9 1.75V9.5'
      + 'M4.5 9.5H12.25V5L12.75 1.75L14.5 5H18.5A1.75 1.75 0 0 1 20.25 6.75V7.25A1.75 1.75 0 0 1 18.5 9H16V14A1.5 1.5 0 0 1 14.5 15.5H4.5A1.5 1.5 0 0 1 3 14V11A1.5 1.5 0 0 1 4.5 9.5Z'
      + 'M5 15.5V19H7.25V15.5M11.75 15.5V19H14V15.5M3 11.5L1.5 13'
      + scallops(3, 16, 12.25, 4, 0.8), class: 'wm-a' }],
    ['path', { d: 'M20 12.25L20.45 13.55L21.75 14L20.45 14.45L20 15.75L19.55 14.45L18.25 14L19.55 13.55Z', class: 'wm-k' }],
  ]
}
