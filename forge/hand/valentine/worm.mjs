// forge/hand/valentine/worm.mjs — a wriggly earthworm: a rosy ringed body in one wave from a round tail tip up to a big round head with a dot eye, smile and blush; the generated S-tube had no head and read as a pill.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const r2 = v => Math.round(v * 100) / 100
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
// the cream die-cut rim behind a shape, an ink-outlined fill, a round ink-cased tube
const rim = (d, cls = 'wm-k', w = 1.82) => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': r2(w), ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]
const tubeRim = (d, w, cls = 'wm-k') => rim(d, cls, w + 1.82)
const tube = (d, w, color, cls = 'wm-k') => [
  ['path', { d, fill: 'none', stroke: C.ink, 'stroke-width': r2(w + 0.72), ...LJ, class: cls }],
  ['path', { d, fill: 'none', stroke: color, 'stroke-width': r2(w - 0.72), ...LJ, class: cls }],
]
const line = (d, color, w, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: color, 'stroke-width': w, ...LJ, class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const dot = (cx, cy, r = 0.4, cls = 'wm-shine') => ['circle', { cx, cy, r, fill: C.shine, 'fill-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5, cls = 'wm-shadow') => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: cls }]
const heart = (x, y, r) => ['path', { d: heartD(x, y, r), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

// sample a chain of cubic segments into points with unit normals (left of travel), then a tube of half width w(s)
function sample(segs, n = 14) {
  const out = []
  segs.forEach(([a, b, c, d], si) => {
    for (let i = si ? 1 : 0; i <= n; i++) {
      const t = i / n, u = 1 - t
      const p = [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])
      const v = [0, 1].map(k => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]))
      const L = Math.hypot(v[0], v[1]) || 1
      out.push({ p, n: [v[1] / L, -v[0] / L] })
    }
  })
  return out
}
const P2 = ([x, y]) => `${r2(x)} ${r2(y)}`
const off = (S, i, h) => [S[i].p[0] + S[i].n[0] * h, S[i].p[1] + S[i].n[1] * h]
function ribbon(S, w) {
  const A = [], B = [], m = S.length - 1
  S.forEach((_, i) => { const h = w(i / m); A.push(off(S, i, h)); B.push(off(S, i, -h)) })
  const h0 = w(0)
  return 'M' + A.map(P2).join('L') + 'L' + B.reverse().map(P2).join('L') + `A${r2(h0)} ${r2(h0)} 0 0 1 ${P2(A[0])}Z`
}
// a path offset h from the centre between sample fractions s0..s1
const along = (S, s0, s1, h) => { const m = S.length - 1, pts = []; for (let i = Math.round(s0 * m); i <= Math.round(s1 * m); i++) pts.push(off(S, i, h)); return 'M' + pts.map(P2).join('L') }
// a straight cut across the tube at fraction s
const across = (S, s, h) => { const i = Math.round(s * (S.length - 1)); return `M${P2(off(S, i, h))}L${P2(off(S, i, -h))}` }
const G = 'url(#wg-valentine-worm-0)'
const SEGS = [
  [[3.5, 18.75], [3.5, 15], [5.5, 12.5], [8, 12.5]],
  [[8, 12.5], [10, 12.5], [10.75, 14.25], [11.5, 15.75]],
  [[11.5, 15.75], [12.25, 17.25], [13, 18], [14.25, 18]],
  [[14.25, 18], [16.5, 18], [17.5, 15.5], [17.5, 11.5]],
]
const W = 4.6
const D = 'M' + P2(SEGS[0][0]) + SEGS.map(s => 'C' + s.slice(1).map(P2).join(' ')).join('')
const HEAD = 'M14.25 9.5A3.25 3.25 0 1 0 20.75 9.5A3.25 3.25 0 1 0 14.25 9.5Z'

export default function render() {
  const S = sample(SEGS)
  const h = W / 2 - 0.15
  const rings = [0.12, 0.27, 0.47, 0.64, 0.82].map(s => across(S, s, h)).join('')
  const m = S.length - 1
  return [
    ['defs', {}, [lin('wg-valentine-worm-0', 8, 8, 12, 20)]],
    tubeRim(D, W),
    rim(HEAD),
    heart(4.75, 7, 1.5),
    heart(10.75, 5, 1.05),
    ...tube(D, W, G),
    line(rings, C.ink, 0.55),
    shine(along(S, 0.04, 0.22, 1.2)),
    ink(HEAD, G),
    shine('M15.4 8.7Q15.8 7.2 17.1 6.75'),
    // face, looking right
    ['circle', { cx: 18.6, cy: 9.1, r: 0.78, fill: C.ink, class: 'wm-a' }],
    ['circle', { cx: 18.85, cy: 8.8, r: 0.28, fill: C.shine, class: 'wm-a' }],
    line('M18 11Q18.85 11.75 19.7 11', C.ink, 0.55, 'wm-a'),
    ['ellipse', { cx: 16.4, cy: 10.75, rx: 0.8, ry: 0.5, fill: C.edge, 'fill-opacity': 0.85, class: 'wm-a' }],
  ]
}
