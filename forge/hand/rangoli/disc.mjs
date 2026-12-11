// forge/hand/rangoli/disc.mjs — a compact disc face on: a glowing platter with a centre hole, a kumkum-to-violet label
// ring around the hole, two fine concentric grooves and a bright tapered reflection sweeping across the upper left and
// lower right, with a small sparkle clear of the rim (the generated disc had an offset cut and read as a donut).
// Motion: the disc spins on its centre (12 12); sparkle wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'disc'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => `${r2(x)} ${r2(y)}`
const ring = (cx, cy, r) => `M${P(cx - r, cy)}A${r} ${r} 0 1 0 ${P(cx + r, cy)}A${r} ${r} 0 1 0 ${P(cx - r, cy)}Z`
const ringR = (cx, cy, r) => `M${P(cx - r, cy)}A${r} ${r} 0 1 1 ${P(cx + r, cy)}A${r} ${r} 0 1 1 ${P(cx - r, cy)}Z`
// a tapered glint: annular sector from a0 to a1 (deg), widest in the middle
function glint(a0, a1, r0, r1) {
  const at = (a, r) => [12 + r * Math.cos(a * Math.PI / 180), 12 + r * Math.sin(a * Math.PI / 180)]
  const m = (a0 + a1) / 2, rm = (r0 + r1) / 2
  return `M${P(...at(a0, rm))}Q${P(...at(m, r1 + 0.9))} ${P(...at(a1, rm))}Q${P(...at(m, r0 - 0.9))} ${P(...at(a0, rm))}Z`
}

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8, cy: 7.5, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 9, y1: 9, x2: 15, y2: 15, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: ring(12, 12.6, 9.4) + ringR(12, 12.6, 1.3), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: ring(12, 12, 9.4) + ringR(12, 12, 1.3), fill: url(0), class: 'wm-k' }],
    ['path', { d: ring(12, 12, 3.7) + ringR(12, 12, 1.9), fill: url(1), class: 'wm-k' }],
    ['path', { d: ring(12, 12, 5.6) + ring(12, 12, 7.6), fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.6, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: glint(198, 252, 4.6, 8.4) + glint(32, 62, 4.8, 8), fill: col('shine'), 'fill-opacity': 0.75, class: 'wm-shine' }],
    ['path', { d: sparkle(20.6, 3.4, 1.5), fill: col('accent'), class: 'wm-deco' }],
  ]
}
