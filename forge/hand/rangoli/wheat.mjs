// forge/hand/rangoli/wheat.mjs — an ear of wheat: a slim kumkum-to-violet stalk with a curling leaf, seven glowing
// teardrop grains alternating up it to a tapered top grain, each with a soft crease, and a small corner sparkle
// clear of the ear (the generated drawing was a narrow muddy stick with cream bars and a crowding badge).
// Motion: the whole ear sways from 12 22; sparkle wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const N = 'wheat'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => `${r2(x)} ${r2(y)}`
// a teardrop grain from base (bx, by), tilted deg from vertical (+ = right), length L, half-width w
function grain(bx, by, deg, L, w, dy = 0) {
  const a = deg * Math.PI / 180, u = [Math.sin(a), -Math.cos(a)], n = [-u[1], u[0]]
  const q = (s, k) => P(bx + u[0] * s * L + n[0] * k * w, by + dy + u[1] * s * L + n[1] * k * w)
  return `M${q(0, 0)}C${q(0.02, 1.2)} ${q(0.5, 1.45)} ${q(1, 0)}C${q(0.5, -1.45)} ${q(0.02, -1.2)} ${q(0, 0)}Z`
}
function crease(bx, by, deg, L) {
  const a = deg * Math.PI / 180, u = [Math.sin(a), -Math.cos(a)]
  return `M${P(bx + u[0] * L * 0.3, by + u[1] * L * 0.3)}L${P(bx + u[0] * L * 0.68, by + u[1] * L * 0.68)}`
}
const G = [[11.6, 17.4, -40], [12.4, 15.5, 40], [11.6, 13.6, -38], [12.4, 11.7, 38], [11.6, 9.8, -34], [12.4, 8.0, 34], [12, 7.2, 0]]
const L = i => i === 6 ? 5 : 4.6, W = i => i === 6 ? 1.5 : 1.6
const ear = dy => G.map((g, i) => grain(g[0], g[1], g[2], L(i), W(i), dy)).join('')

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9.5, cy: 5, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 12, y1: 8, x2: 12, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: ear(0.55), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: 'M12 21.75V12', fill: 'none', stroke: url(1), 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M12 20.2C13.4 18.6 15.6 18 17.4 18.6C16.2 20.2 14 20.9 12 20.2Z', fill: url(1), class: 'wm-k' }],
    ['path', { d: ear(0), fill: url(0), class: 'wm-k' }],
    ['path', { d: G.map((g, i) => crease(g[0], g[1], g[2], L(i))).join(''), fill: 'none', stroke: col('shadow'), 'stroke-opacity': 0.35, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M10.9 5.2Q11.1 3.6 11.9 2.6', fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: sparkle(5, 4.6, 1.7), fill: col('accent'), class: 'wm-deco' }],
  ]
}
