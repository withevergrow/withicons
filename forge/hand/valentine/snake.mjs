// forge/hand/valentine/snake.mjs — a slim rosy snake in one S from a pointed tail up to a broad wedge head with a dot eye and a red forked tongue, chocolate diamond markings down its back; the generated thick S read as a letter.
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
const G = 'url(#wg-valentine-snake-0)'
const W = 2.8
// the body: a stroked S from the tail joint up to the neck; the tail: a tapering ribbon
const SEGS = [
  [[8.5, 20.75], [12, 20.75], [14.25, 19.5], [14.25, 17.25]],
  [[14.25, 17.25], [14.25, 14.5], [8.25, 15], [8.25, 11.75]],
  [[8.25, 11.75], [8.25, 8.75], [11, 7.75], [14, 8.25]],
]
const TAILSEG = [[[3, 19.75], [4.75, 20.5], [6.5, 20.75], [8.75, 20.75]]]
const D = 'M' + P2(SEGS[0][0]) + SEGS.map(s => 'C' + s.slice(1).map(P2).join(' ')).join('')
const HEAD = 'M13.25 6.1C15.6 4.8 18.5 5.3 20.1 7.15Q20.65 7.85 20.1 8.55C18.5 10.4 15.6 10.9 13.25 9.6Q12.35 7.85 13.25 6.1Z'
const TONGUE = 'M20.5 7.85H21.5L22.5 7.05M21.5 7.85L22.5 8.65'

export default function render() {
  const S = sample(SEGS), T = sample(TAILSEG)
  const TAIL = ribbon(T, s => r2(0.35 + (W / 2 - 0.35) * s))
  const m = S.length - 1
  const marks = [0.1, 0.4, 0.66].map(s => {
    const i = Math.round(s * m), [x, y] = S[i].p, [nx, ny] = S[i].n, r = 0.75
    const tx = -ny, ty = nx
    return `M${P2([x + tx * r * 1.3, y + ty * r * 1.3])}L${P2([x + nx * r, y + ny * r])}L${P2([x - tx * r * 1.3, y - ty * r * 1.3])}L${P2([x - nx * r, y - ny * r])}Z`
  }).join('')
  return [
    ['defs', {}, [lin('wg-valentine-snake-0', 8, 6, 12, 22)]],
    tubeRim(TONGUE, 0.6),
    tubeRim(D, W),
    rim(TAIL),
    rim(HEAD),
    heart(4.5, 6.5, 1.5),
    heart(19.5, 13.5, 1.05),
    line(TONGUE, C.c2, 0.75),
    ['path', { d: D, fill: 'none', stroke: C.ink, 'stroke-width': W + 0.72, ...LJ, class: 'wm-k' }],
    ink(TAIL, G),
    ['path', { d: D, fill: 'none', stroke: G, 'stroke-width': W - 0.72, ...LJ, class: 'wm-k' }],
    line(along(S, 0.05, 0.3, -0.95), C.shadow, 0.6, 'wm-shadow'),
    ['path', { d: marks, fill: C.c3, stroke: C.ink, 'stroke-width': 0.35, 'stroke-linejoin': 'round', class: 'wm-k' }],
    ink(HEAD, G),
    shade('M19.9 8.3C18.4 9.95 15.6 10.5 13.4 9.35Q15.8 10.05 19.9 8.3Z', 0.55),
    shine('M14.3 6.65Q15.8 5.95 17.2 6.05'),
    ['circle', { cx: 16.9, cy: 7.35, r: 0.75, fill: C.ink, class: 'wm-a' }],
    ['circle', { cx: 17.15, cy: 7.05, r: 0.28, fill: C.shine, class: 'wm-a' }],
    ['ellipse', { cx: 15.4, cy: 8.75, rx: 0.75, ry: 0.45, fill: C.edge, 'fill-opacity': 0.8, class: 'wm-a' }],
  ]
}
