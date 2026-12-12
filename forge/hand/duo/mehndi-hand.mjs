// forge/hand/duo/mehndi-hand.mjs: an open palm with slim fingers and a thumb, a big accent mehndi flower (petal ring around a solid centre) on the palm and accent dots on the fingertips.
const f = n => String(Math.round(n * 100) / 100)
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const HAND = 'M7 13.5 V6.5 A1.5 1.5 0 0 1 10 6.5 V4.5 A1.5 1.5 0 0 1 13 4.5 V5.5 A1.5 1.5 0 0 1 16 5.5 V8 A1.5 1.5 0 0 1 19 8 V15.5 ' +
  'C19 19 16.5 21.5 13 21.5 H11.5 C9.5 21.5 8 20.75 6.75 19.25 L3.5 15.25 A1.6 1.6 0 0 1 5.75 13 L7 14.25 Z'
const SPLITS = 'M10 6.5 V10.5 M13 5.5 V10.5 M16 8 V10.5'
// petal ring: n lobes on a circle of radius r around (cx, cy)
function petals(cx, cy, r, n) {
  let d = ''
  const br = r * Math.sin(Math.PI / n) * 1.25
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
    const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a)
    d += i === 0 ? `M${f(x)} ${f(y)}` : ` A${f(br)} ${f(br)} 0 0 1 ${f(x)} ${f(y)}`
  }
  return d + ' Z'
}
const FLOWER = petals(13, 15.75, 2.6, 6)
export default function render() {
  return [
    ['path', { d: HAND, ...TINT }],
    ['path', { d: HAND }],
    ['path', { d: SPLITS }],
    ['path', { d: FLOWER, stroke: ACC, 'stroke-width': 1.5, class: 'wm-a' }],
    ['circle', { cx: 13, cy: 15.75, r: 1, fill: ACC, stroke: 'none', class: 'wm-a' }],
    ...[[8.5, 6.25], [11.5, 4.25], [14.5, 5.25], [17.5, 7.75]].map(([cx, cy]) => ['circle', { cx, cy, r: 0.75, fill: ACC, stroke: 'none', class: 'wm-deco' }]),
  ]
}
