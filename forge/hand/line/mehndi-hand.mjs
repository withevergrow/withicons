// forge/hand/line/mehndi-hand.mjs — an open right palm with four fingers and a thumb and one clear six-petal flower
// with a dot heart in the middle of the palm (was a fist-like hand with a dense knot).
const f = n => Math.round(n * 100) / 100
function flower(cx, cy, R, n, rot) {
  const r = f(R * Math.sin(Math.PI / n) * 1.1)
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = rot + i * 2 * Math.PI / n, x = f(cx + R * Math.cos(a)), y = f(cy + R * Math.sin(a))
    d += i ? `A${r} ${r} 0 0 1 ${x} ${y}` : `M${x} ${y}`
  }
  return d + 'Z'
}
export default function render() {
  return [
    ['path', { d: 'M16.75 21.75C17.75 20.25 19 18.25 19 15.25V8A1.5 1.5 0 0 0 16 8V11.75V5.5A1.5 1.5 0 0 0 13 5.5V11.25V4.25A1.5 1.5 0 0 0 10 4.25V11.25V6.25A1.5 1.5 0 0 0 7 6.25V14.5L5.5 12.25A1.5 1.5 0 0 0 3 13.75L6.25 19C6.75 20 7.25 20.75 7.75 21.75', class: 'wm-k' }],
    ['path', { d: flower(13, 15.75, 2.5, 6, -Math.PI / 2), class: 'wm-a' }],
    ['circle', { cx: 13, cy: 15.75, r: 0.5, fill: 'currentColor', class: 'wm-a' }],
  ]
}
