// forge/hand/rangoli/kayak.mjs — a kayak in side view: a long slim saffron-glow hull with up-swept ends, a cream deck
// stripe and a violet cockpit rim, a double-blade paddle crossing it diagonally and a little wave under the stern;
// the generated drawing read as a leaf with a stick. Motion: the paddle rocks (wm-a), the wave is decoration.
import { col } from '../../styles/_rangoli-core.mjs'
import { sparkle } from '../../styles/_rangoli-motifs.mjs'

const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
const P = p => `${r2(p[0])} ${r2(p[1])}`
const HULL = dy => { const y = v => r2(v + dy); return `M1.3 ${y(11.4)}Q12 ${y(12.2)} 22.7 ${y(11.4)}Q21 ${y(14.9)} 12 ${y(15.1)}Q3 ${y(14.9)} 1.3 ${y(11.4)}Z` }
// paddle axis through (12, 11.6), leaning to the right
const U = [0.42, -0.907], N = [0.907, 0.42], C = [12, 11.6]
const at = (s, t = 0) => [C[0] + U[0] * s + N[0] * t, C[1] + U[1] * s + N[1] * t]
const blade = s0 => {
  const L = 2.6, w = 1.35, a = at(s0 - L), b = at(s0 + L)
  const q = (s, t) => at(s0 + s, t)
  return `M${P(a)}C${P(q(-L * 0.6, w))} ${P(q(L * 0.5, w * 1.05))} ${P(b)}C${P(q(L * 0.5, -w * 1.05))} ${P(q(-L * 0.6, -w))} ${P(a)}Z`
}

export default function render(icon) {
  const name = (icon && icon.name) || 'kayak'
  const id = n => `wg-rangoli-${name}-${n}`, url = n => `url(#${id(n)})`
  const ln = w => ({ fill: 'none', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 7, cy: 11, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 8, y1: 2, x2: 17, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: 'M13.6 19.6Q14.8 18.6 16 19.6T18.4 19.6T20.8 19.6', ...ln(1.1), stroke: url(1), class: 'wm-deco' }],
    ['path', { d: HULL(0.5), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: HULL(0), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M3.8 12.8Q12 13.6 20.2 12.8', ...ln(0.7), stroke: col('tint'), 'stroke-opacity': 0.9, class: 'wm-k' }],
    ['path', { d: 'M9.2 11.9Q9.5 10.1 12 10.1Q14.5 10.1 14.8 11.9Z', fill: url(1), class: 'wm-k' }],
    ['path', { d: 'M4.6 12Q6.6 12.3 8.4 12.35', ...ln(0.5), stroke: col('shine'), 'stroke-opacity': 0.7, class: 'wm-shine' }],
    ['path', { d: `M${P(at(-6.6))}L${P(at(6.6))}`, ...ln(1.1), stroke: col('c4'), class: 'wm-a' }],
    ['path', { d: blade(8.4) + blade(-8.4), fill: url(1), class: 'wm-a' }],
    ['path', { d: sparkle(5, 5, 1.7), fill: col('accent'), class: 'wm-deco' }],
  ]
}
