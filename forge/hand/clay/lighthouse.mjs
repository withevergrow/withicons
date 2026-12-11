// forge/hand/clay/lighthouse.mjs: a tall clay lighthouse: a tapered red tower with two cream bands, a gallery ledge,
// a glowing yellow lamp room under a red cap, and a slim yellow beam on each side (the generated tower was tiny with
// detached pink wing-like beams). Same model and light as the generator (_clay-core.mjs).
import { parsePath, resample, distToPolyline, pointInRing } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'
import { K } from '../../styles/_clay-model.mjs'

// a fill's own plate: tiny closed rings set just inside its edge (their tubes stay within the fill), so the fill keeps its
// exact outline and is claimed by its plate rather than by whichever line runs nearest
const R = { K: 1.33, A: 1.21, S: 1.21 }
function anchors(f, plate) {
  const r = R[plate], out = []
  for (const s of parsePath(f)) {
    if (!s.closed) continue
    for (const o of resample(s.pts, 0.6, true)) {
      for (const sg of [1, -1]) {
        const p = [o.p[0] - sg * o.t[1] * (r + 0.02), o.p[1] + sg * o.t[0] * (r + 0.02)]
        if (pointInRing(p, s.pts) && distToPolyline(p, s.pts, true) >= r) out.push(p)
      }
    }
  }
  return out.map(([x, y]) => { const a = Math.round(x * 100) / 100, b = Math.round(y * 100) / 100; return `M${a} ${b}h0.02v0.02h-0.02Z` }).join('')
}
// a skeleton in the shape the clay model expects: parts { d (a line), f (a fill), plate }, cutouts are creases / pits
function skeleton(name, parts, cuts = []) {
  const P = parts.map(p => (p.d || !p.f) ? p : { ...p, d: anchors(p.f, p.plate || 'K') }).filter(p => p.d)
  const paths = P.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  // fills carry evenly spaced ring points (straight edges too), so the plate vote samples the whole outline
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.closed ? resample(s.pts, 0.25, true).map(o => o.p) : s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
// natural clay colours for this object: only the fallbacks change, every colour stays a role variable
function recolor(n, MAP) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-(\w+), #[0-9A-Fa-f]+\)/g, (m, r) => MAP[r] ? `var(--with-clay-${r}, ${MAP[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, MAP))] : [tag, b]
}
// a dot: a tiny closed ring the model strokes as a ball; a disc as a closed path
const dot = (x, y) => `M${x} ${y}h0.02v0.02h-0.02Z`
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

const RED = { c1: '#FF5B6E', tint: '#FFDCE1', shadow: '#6A0F2E', c2: '#FFF7EE', c3: '#FFD24A' }
// a domed cap over the lamp room, and a tower tapering from a wide foot
const ROOF = 'M9.5 7C9.5 5 10.5 3.75 12 3.75C13.5 3.75 14.5 5 14.5 7Z'
const TOWER = 'M9.75 11H14.25L16.25 20.75H7.75Z'
// slim beams, narrow at the lamp, wide out at sea
const BEAM_L = 'M10 8.25L2.25 6.25V10.25Z'
const BEAM_R = 'M14 8.25L21.75 6.25V10.25Z'

const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const poly = pts => 'M' + pts.map(p => tf(...p).join(' ')).join('L') + 'Z'
// the tower's edge at height y (skeleton units)
const edge = y => { const t = (y - 11) / 9.75; return [9.75 - 2 * t, 14.25 + 2 * t] }
const band = (y0, y1) => { const [a0, b0] = edge(y0), [a1, b1] = edge(y1); return poly([[a0, y0], [b0, y0], [b1, y1], [a1, y1]]) }

export default function render(icon) {
  const name = (icon && icon.name) || 'lighthouse'
  const nodes = build(skeleton(name, [
    { d: dot(12, 5.75), f: ROOF, plate: 'K' },
    // the gallery ledge and the tower
    { d: 'M10.25 10.5H13.75', plate: 'K' },
    { f: TOWER, plate: 'K' },
    // the lamp room: a glowing pane between the gallery and the cap
    { d: 'M11.6 8.3H12.4', plate: 'S' },
  ]))
  // beams: slim soft triangles of light, behind the tower
  const beams = [BEAM_L, BEAM_R].flatMap(b => {
    const pts = b.match(/-?[\d.]+/g).map(Number), P = [[pts[0], pts[1]], [pts[2], pts[3]], [pts[2], pts[4]]]
    const mid = [[P[0][0], P[0][1]], [P[1][0], 7.6], [P[1][0], 8.9]]
    return [
      ['path', { d: poly(P), fill: 'var(--with-clay-c3, #FFD24A)', 'fill-opacity': 0.92, class: 'wm-s' }],
      ['path', { d: poly(mid), fill: 'var(--with-clay-shine, #FFFFFF)', 'fill-opacity': 0.55, class: 'wm-s' }],
    ]
  })
  // two cream bands painted round the tower (translucent, so the clay's shading reads through)
  const bands = [[12.9, 14.6], [16.6, 18.4]].map(([a, b]) => ['path', { d: band(a, b), fill: 'var(--with-clay-c2, #FFF7EE)', 'fill-opacity': 0.88, class: 'wm-k' }])
  // the bands sit on the tower's face, under its glossy highlight (the first shine node is the tower's glow)
  const out = nodes[0][0] === 'defs' ? [nodes[0], ...beams, ...nodes.slice(1)] : [...beams, ...nodes]
  const at = out.findIndex(n => n[1] && n[1].class === 'wm-shine')
  out.splice(at < 0 ? out.length : at, 0, ...bands)
  return out.map(n => recolor(n, RED))
}
