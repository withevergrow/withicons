// forge/hand/duo/rangoli-pattern.mjs: a concentric rangoli: centre dot, four large tinted almond petals on the axes and an outer ring of eight dots.
const f = n => String(Math.round(n * 100) / 100)
const ACC = 'var(--with-duo, currentColor)'
// up petal, rotated to the four axes
const P = [[12, 4.5], [15.25, 6.25], [15.25, 9], [12, 9.9], [8.75, 9], [8.75, 6.25]]
function petal(k) {
  const c = [[1, 0], [0, 1], [-1, 0], [0, -1]][k]
  const r = ([x, y]) => { const dx = x - 12, dy = y - 12; return `${f(12 + dx * c[0] - dy * c[1])} ${f(12 + dx * c[1] + dy * c[0])}` }
  return `M${r(P[0])} C${r(P[1])} ${r(P[2])} ${r(P[3])} C${r(P[4])} ${r(P[5])} ${r(P[0])} Z`
}
const PETALS = [0, 1, 2, 3].map(petal).join(' ')
const DOTS = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4, rr = i % 2 ? 7.25 : 9.75
  return ['circle', { cx: f(12 + rr * Math.cos(a)), cy: f(12 + rr * Math.sin(a)), r: i % 2 ? 1.1 : 1.2, fill: 'currentColor', stroke: 'none', class: 'wm-a' }]
})
export default function render() {
  return [
    ['path', { d: PETALS, fill: ACC, 'fill-opacity': '0.2', stroke: 'none', class: 'wm-k' }],
    ['path', { d: PETALS, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 12, r: 1.1, fill: 'var(--with-duo-accent, currentColor)', stroke: 'none', class: 'wm-k' }],
    ...DOTS,
  ]
}
