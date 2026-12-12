// forge/hand/duo/rakhi.mjs: a rakhi read at a glance: a big round scalloped medallion with an accent jewel, tied on a twisted thread running out to both sides and ending in two bead tassels.
const f = n => String(Math.round(n * 100) / 100)
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
function scallop(cx, cy, r, n) {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a)
    const br = r * Math.sin(Math.PI / n) * 1.1
    d += i === 0 ? `M${f(x)} ${f(y)}` : ` A${f(br)} ${f(br)} 0 0 1 ${f(x)} ${f(y)}`
  }
  return d + ' Z'
}
const MED = scallop(12, 12, 6.25, 10)
export default function render() {
  return [
    ['path', { d: 'M5.75 12 C5 11.25 4.25 11.25 3.5 12 M18.25 12 C19 12.75 19.75 12.75 20.5 12', class: 'wm-k' }],
    ['circle', { cx: 2.25, cy: 12, r: 1.25, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['circle', { cx: 21.75, cy: 12, r: 1.25, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['path', { d: MED, ...TINT, class: 'wm-k' }],
    ['path', { d: MED, class: 'wm-k' }],
    ['circle', { cx: 12, cy: 12, r: 2.4, stroke: ACC, class: 'wm-s' }],
    ['circle', { cx: 12, cy: 12, r: 0.5, fill: 'currentColor', stroke: ACC, 'stroke-width': 1, class: 'wm-s' }],
  ]
}
