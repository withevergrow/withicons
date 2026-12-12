// forge/hand/clay/violin.mjs: a warm wooden clay violin: a big figure-8 body with two f-hole creases, a dark
// fingerboard running up into the neck and a round scroll, and a pale bow laid across it on the diagonal (the generated
// violin was a slim violet body with an orange stick, cramped at 24px). Same model and light as _clay-core.mjs.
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

const WOOD = { c1: '#D9843A', tint: '#FCE0BD', shadow: '#4A1E06', c2: '#3E2A24', c3: '#1F1310', ink: '#2A1208', accent: '#FFF1D6' }
const BODY = 'M12 9.25C15 9.25 16.75 10.5 16.75 12.5C16.75 14 15.25 14.5 15.25 15.75C15.25 16.75 17.75 17.25 17.75 19.5C17.75 21.5 15.5 22.25 12 22.25C8.5 22.25 6.25 21.5 6.25 19.5C6.25 17.25 8.75 16.75 8.75 15.75C8.75 14.5 7.25 14 7.25 12.5C7.25 10.5 9 9.25 12 9.25Z'
const r2 = n => Math.round(n * 100) / 100
// skeleton point -> drawing point (the clay model's scale about the centre and lift)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const seg = (a, b, dx = 0, dy = 0) => { const p = tf(...a), q = tf(...b); return `M${r2(p[0] + dx)} ${r2(p[1] + dy)}L${r2(q[0] + dx)} ${r2(q[1] + dy)}` }
// the bow: a slim stick from its tip (upper left) down across the body to the frog (lower right), hair just under it
const TIP = [4.5, 6], FROG = [19.75, 20.25]

export default function render(icon) {
  const name = (icon && icon.name) || 'violin'
  const nodes = build(skeleton(name, [
    { f: BODY, plate: 'K' },
    { f: disc(12, 3.25, 1.6), plate: 'A' },
    // the neck and fingerboard: one dark strip from the scroll down over the body
    { d: 'M12 4.75V16.75', plate: 'A' },
  ], ['M9.25 16.25C9.75 17 9.25 17.75 9.5 18.75', 'M14.75 16.25C14.25 17 14.75 17.75 14.5 18.75']))
  // the bow laid over the violin: contact shadow, cream hair, dark stick with a lit edge, the frog and the tip
  const ux = FROG[0] - TIP[0], uy = FROG[1] - TIP[1], L = Math.hypot(ux, uy), nx = -uy / L, ny = ux / L
  const fr = [FROG[0] - ux / L * 1.6, FROG[1] - uy / L * 1.6]
  nodes.push(
    ['path', { d: seg(TIP, FROG, 0.2, 0.4), stroke: 'var(--with-clay-shadow, #4A1E06)', 'stroke-opacity': 0.3, 'stroke-width': 1.1, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: seg([TIP[0] + nx * 0.45, TIP[1] + ny * 0.45], [fr[0] + nx * 0.45, fr[1] + ny * 0.45]), stroke: 'var(--with-clay-accent, #FFF1D6)', 'stroke-width': 0.45, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: seg(TIP, FROG), stroke: 'var(--with-clay-c2, #3E2A24)', 'stroke-width': 0.8, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: seg([TIP[0] + 0.3, TIP[1] + 0.3], [FROG[0] - 0.6, FROG[1] - 0.6], -0.12, -0.12), stroke: 'var(--with-clay-shine, #FFFFFF)', 'stroke-opacity': 0.5, 'stroke-width': 0.22, 'stroke-linecap': 'round', fill: 'none', class: 'wm-shine' }],
    ['path', { d: seg(fr, [fr[0] + ux / L * 1.1, fr[1] + uy / L * 1.1], nx * 0.35, ny * 0.35), stroke: 'var(--with-clay-c2, #3E2A24)', 'stroke-width': 1.3, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
    ['path', { d: seg(TIP, [TIP[0] + nx * 0.9, TIP[1] + ny * 0.9]), stroke: 'var(--with-clay-c2, #3E2A24)', 'stroke-width': 0.8, 'stroke-linecap': 'round', fill: 'none', class: 'wm-k' }],
  )
  return nodes.map(n => recolor(n, WOOD))
}
