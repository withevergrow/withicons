// forge/hand/rangoli/dumpling.mjs — a half-moon dumpling sitting on its flat base: a glowing body whose top edge is a
// crimped frill of nine small pleats, each
// pleat folding down into the body, a soft flat shadow underneath and a small
// sparkle of steam (the generated drawing was a plain bun with three creases that read as a bread roll).
// Motion: the dumpling breathes and wobbles; sparkle wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'dumpling'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => `${r2(x)} ${r2(y)}`
const CX = 12, CY = 15.6, RX = 9.3, RY = 8.6, K = 9
const A0 = Math.PI, A1 = Math.PI * 2
const pt = (a, k = 1) => [CX + RX * k * Math.cos(a), CY + RY * k * Math.sin(a)]
const ang = i => A0 + (A1 - A0) * i / K
function body(dy = 0) {
  const p0 = pt(A0)
  let d = `M${P(p0[0], p0[1] + dy)}`
  for (let i = 0; i < K; i++) {
    const c = pt((ang(i) + ang(i + 1)) / 2, 1.13), e = pt(ang(i + 1))
    d += `Q${P(c[0], c[1] + dy)} ${P(e[0], e[1] + dy)}`
  }
  d += `C${P(21.1, 18.8 + dy)} ${P(17.2, 20.4 + dy)} ${P(12, 20.4 + dy)}C${P(6.8, 20.4 + dy)} ${P(2.9, 18.8 + dy)} ${P(p0[0], p0[1] + dy)}Z`
  return d
}
// pleat folds: from each scallop valley a fold sweeps down toward the middle of the base
function pleats() {
  let d = ''
  for (let i = 1; i < K; i++) {
    const a = ang(i), s = pt(a, 0.99), e = pt(a, 0.76), lean = (a - Math.PI * 1.5) * 0.12, c = pt(a + lean, 0.88)
    d += `M${P(...s)}Q${P(...c)} ${P(...e)}`
  }
  return d
}
export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8.5, cy: 9.5, r: 14, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
    ]],
    ['path', { d: 'M4 20.9C4 20.2 7.6 19.9 12 19.9C16.4 19.9 20 20.2 20 20.9C20 21.6 16.4 21.9 12 21.9C7.6 21.9 4 21.6 4 20.9Z', fill: col('shadow'), 'fill-opacity': 0.4, class: 'wm-shadow' }],
    ['path', { d: body(), fill: url(0), class: 'wm-k' }],
    ['path', { d: pleats(), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.45, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M5 17.4Q5.6 15.9 7 15.2', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(20, 4.2, 1.6), fill: col('accent'), class: 'wm-deco' }],
  ]
}
