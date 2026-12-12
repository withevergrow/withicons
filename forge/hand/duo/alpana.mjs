// forge/hand/duo/alpana.mjs: an alpana floor motif reduced to an eight-petal rosette with an accent heart and one outer ring of eight dots.
const f = n => String(Math.round(n * 100) / 100)
const ACC = 'var(--with-duo-accent, currentColor)'
function rosette(cx, cy, rv, n, br) {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + Math.PI / n + (i * 2 * Math.PI) / n
    const x = cx + rv * Math.cos(a), y = cy + rv * Math.sin(a)
    d += i === 0 ? `M${f(x)} ${f(y)}` : ` A${br} ${br} 0 1 1 ${f(x)} ${f(y)}`
  }
  return d + ' Z'
}
const PETALS = rosette(12, 12, 4.5, 8, 1.9)
const DOTS = Array.from({ length: 8 }, (_, i) => {
  const a = -Math.PI / 2 + Math.PI / 8 + (i * Math.PI) / 4
  return ['circle', { cx: f(12 + 9.6 * Math.cos(a)), cy: f(12 + 9.6 * Math.sin(a)), r: 1.2, fill: 'currentColor', stroke: 'none', class: 'wm-a' }]
})
export default function render() {
  return [
    ['path', { d: PETALS, fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none', class: 'wm-k' }],
    ['path', { d: PETALS, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 12, r: 1.6, stroke: ACC, class: 'wm-k' }],
    ...DOTS,
  ]
}
