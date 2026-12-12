// forge/hand/line/marigold.mjs — a marigold bloom seen from above: an outer ring of eight round petals, an inner ring of
// five smaller petals and a dot centre (was a twelve-tooth ring that read as a gear).
const f = n => Math.round(n * 100) / 100
function ring(R, n, k, rot) {
  const r = f(R * Math.sin(Math.PI / n) * k)
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = rot + i * 2 * Math.PI / n, x = f(12 + R * Math.cos(a)), y = f(12 + R * Math.sin(a))
    d += i ? `A${r} ${r} 0 0 1 ${x} ${y}` : `M${x} ${y}`
  }
  return d + 'Z'
}
export default function render() {
  return [
    ['path', { d: ring(7.25, 8, 1.12, -Math.PI / 2 + Math.PI / 8), class: 'wm-k' }],
    ['path', { d: ring(3.25, 5, 1.1, -Math.PI / 2 + Math.PI / 5), class: 'wm-a' }],
    ['circle', { cx: 12, cy: 12, r: 0.6, fill: 'currentColor', class: 'wm-a' }],
  ]
}
