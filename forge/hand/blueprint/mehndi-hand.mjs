// forge/hand/blueprint/mehndi-hand.mjs — the drafted mehndi hand: an open right palm with four straight round-tipped
// fingers and a thumb, the fingers parted by single lines, and one five-petal flower in the palm (the generated drawing
// had lumpy fingers and several small ornaments, so it was busy). Dimension line under the wrist.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const f = v => Math.round(v * 100) / 100

function petals(cx, cy, r, n, b) {
  let d = ''
  for (let i = 0; i < n; i++) {
    const a0 = (i - 0.5) * 2 * Math.PI / n - Math.PI / 2, a1 = a0 + 2 * Math.PI / n, am = (a0 + a1) / 2
    const q = (a, R) => `${f(cx + R * Math.cos(a))} ${f(cy + R * Math.sin(a))}`
    d += (i ? '' : `M${q(a0, r)}`) + `Q${q(am, r + 2 * b)} ${q(a1, r)}`
  }
  return d + 'Z'
}

export default function render() {
  return [
    ['path', { d: 'M8.25 23.25H17M8.25 21.95V23.55M17 21.95V23.55', ...con(0.5) }],
    ['path', { d: 'M7.6 23.9L8.9 22.6M16.35 23.9L17.65 22.6', ...tick }],
    // palm, thumb and finger outline
    ['path', { d: 'M8.25 21.5L7.5 18.75C6.5 17.25 5 15.5 3.85 13.6A1.3 1.3 0 0 1 6 12.1L7 13.5V7A1.5 1.5 0 0 1 10 7V5.5A1.5 1.5 0 0 1 13 5.5V6.5A1.5 1.5 0 0 1 16 6.5V8.63A1.38 1.38 0 0 1 18.75 8.63V15C18.75 17.75 17.5 19.5 17 21.5', class: 'wm-k' }],
    // finger partings
    ['path', { d: 'M10 7V11M13 6.5V11M16 8.63V11', class: 'wm-k' }],
    // palm flower
    ['path', { d: petals(12.9, 15.75, 1.75, 5, 0.85), class: 'wm-a' }],
    ['circle', { cx: 12.9, cy: 15.75, r: 0.6, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
