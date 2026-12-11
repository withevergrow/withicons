// forge/hand/suite/kite.mjs — a diamond kite tilted into the wind: four panels in two hues, crossed spars, and a curling tail with two bows
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'kite'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
const r2 = v => Math.round(v * 100) / 100
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = r2(v[i] + dy)
  return c + v.join(' ')
})

const C = [13.25, 9.25], A = 18 * Math.PI / 180, K = 1.08
const rot = ([x, y]) => [r2(C[0] + K * (x * Math.cos(A) - y * Math.sin(A))), r2(C[1] + K * (x * Math.sin(A) + y * Math.cos(A)))]
const T = rot([0, -7.5]), R = rot([5.75, -2]), B = rot([0, 7.5]), L = rot([-5.75, -2]), X = rot([0, -2])
const P = p => `${p[0]} ${p[1]}`
const tri = (a, b) => `M${P(a)}L${P(b)}L${P(X)}Z`
const kite = (dy = 0) => [T, R, B, L].map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${r2(p[1] + dy)}`).join('') + 'Z'
const rd = (role, cls) => ({ fill: col(role), stroke: col(role), 'stroke-width': 0.9, 'stroke-linejoin': 'round', class: cls })
const TAIL = `M${P(B)}C10 18.75 7.75 18.25 6.5 19.75C5.6 20.9 4.5 21.4 3.25 21`
// a little bow: two triangles meeting on the tail
const bow = (x, y) => `M${x} ${y}L${r2(x - 0.6)} ${r2(y - 1.15)}L${r2(x - 1.2)} ${r2(y + 0.3)}ZM${x} ${y}L${r2(x + 1.2)} ${r2(y - 0.3)}L${r2(x + 0.6)} ${r2(y + 1.15)}Z`

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 7.5, 2, 19.5, 16.5)]],
    ['path', { d: TAIL, stroke: col('c2'), 'stroke-width': 1.25, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: bow(9.1, 18.75), ...rd('accent', 'wm-s') }],
    ['path', { d: bow(5.2, 20.85), ...rd('accent', 'wm-s') }],
    ['path', { d: kite(0.6), fill: url(0), stroke: col('shadow'), 'stroke-width': 0.9, 'stroke-linejoin': 'round', 'stroke-opacity': 0.3, class: 'wm-shadow' }],
    ['path', { d: tri(T, R), ...rd('c1', 'wm-k') }],
    ['path', { d: tri(R, B), ...rd('c2', 'wm-k') }],
    ['path', { d: tri(B, L), ...rd('c1', 'wm-k') }],
    ['path', { d: tri(L, T), ...rd('c2', 'wm-k') }],
    ['path', { d: kite(), fill: url(1), class: 'wm-k' }],
    // crossed spars
    ['path', { d: `M${P(T)}L${P(B)}M${P(L)}L${P(R)}`, stroke: col('edge'), 'stroke-width': 0.9, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-k' }],
  ]
}
