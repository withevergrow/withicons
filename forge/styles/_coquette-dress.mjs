// COQUETTE dress: the automatic path for STATIC icons. Where auto() (_coquette-auto.mjs, still used by the
// Live icons, loaders and k.auto) fuses a drawing into one blush mass, dress() keeps every filled shape a satin part
// of its own, with its own fine wine outline and its own material, the way the hand-composed exemplars are built:
//
//   fills     one part each, back to front: shapes whose outline is left open tuck behind their neighbours, shapes
//             inside another lie on it. The largest is blush, secondary ones rose, A-plate ones rose.
//   lines     along a fill's edge: part of that fill. Inside the drawing: fine wine detail (0.8u); closed A rings:
//             a cream (large) or rose (small) panel. Outside: satin bars (K) or gold (A).
//   dots      pearls, or wine eyes on creatures.  S plate: ribbon-red satin, a corner glyph on a whole badge disc.
//             (loader parts wear none)
//   ornament  ONE at most, only where it hides nothing (measured, see ornament()): a small bow tied on a clean
//             corner, a heart charm on open satin, a gold twinkle in an empty corner, or none.
//
// Per-icon dressing (materials, order, ornament) is data: DRESS in _coquette-dress-data.mjs.
import { distToPolyline, pointInRing, area as ringArea, arclen, resample, bbox } from '../kernel/geom.mjs'
import * as F from './_coquette-field.mjs'
import { exact, erode } from './_coquette-paint.mjs'
import * as K from './_coquette-kit.mjs'
import { skeleton } from './_coquette-auto.mjs'
import { DRESS } from './_coquette-dress-data.mjs'

const MATERIAL = { b: 'blush', r: 'rose', c: 'cream', g: 'gold', s: 'ribbon', p: 'pearl', l: 'lace' }
const SCALE = 0.9 / 0.86 // optical size of the exemplars (skeleton() already applies auto's 0.86)
const at = (f, p) => { const i = Math.round(p[0] / F.H), j = Math.round(p[1] / F.H); return i < 0 || j < 0 || i >= F.N || j >= F.N ? 9 : f[j * F.N + i] }
const dense = l => { if (l.pts.length < 2) return l.pts; const r = resample(l.pts, 0.3, l.closed).map(o => o.p); return r.length ? r : l.pts }
const frac = (P, t) => P.length ? P.filter(t).length / P.length : 0
const mid = pts => { const b = bbox(pts); return [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2] }
const ext = pts => { const b = bbox(pts); return Math.max(b.w, b.h) }
const round = l => l.closed && l.pts.length > 5 && (() => { const b = bbox(l.pts); return Math.min(b.w, b.h) / Math.max(b.w, b.h) > 0.7 })()

// "0c 2g L3s Z2,0,1" -> { f: {0:'cream',2:'gold'}, l: {3:'ribbon'}, c: {}, z: [2,0,1] }. x drops a part, i draws a line
// as fine ink, t<material> (L3tg) forces a line to a tube, h<material> a closed line to a panel
export function parse(m) {
  const o = { f: {}, l: {}, c: {}, z: null }
  for (const w of String(m || '').split(/\s+/).filter(Boolean)) {
    if (w[0] === 'Z') { o.z = w.slice(1).split(',').map(Number); continue }
    const q = w.match(/^([LC]?)([\d,]+)([a-z]+)$/)
    if (q) for (const i of q[2].split(',')) o[q[1] === 'L' ? 'l' : q[1] === 'C' ? 'c' : 'f'][+i] = q[3]
  }
  return o
}

export function dress(icon, opts = {}) {
  const T = { ...(DRESS[icon.name] || {}), ...opts }
  const M = parse(T.m)
  const sk = skeleton(icon, { scale: SCALE * (T.scale || 1), dx: (T.dx || 0) + 0.1, dy: (T.dy || 0) - 0.25 })
  const s = sk.s, G = 0.85 * s // half a skeleton stroke, on the canvas
  const lines = sk.lines.map((l, i) => ({ ...l, i, P: dense(l), len: l.dot ? 0 : arclen(l.pts, l.closed), o: M.l[i] })).filter(l => l.o !== 'x')
  const isDot = l => l.dot || (l.len < 1.1 && ext(l.pts) < 1.1) || (round(l) && ext(l.pts) <= 2.5)

  // ---- fills: whose edge does each line draw?
  const fills = sk.fills.map((rings, i) => ({ i, rings, o: M.f[i], area: Math.abs(rings.reduce((a, r) => a + (rings.some(q => q !== r && pointInRing(r[0], q)) ? -1 : 1) * Math.abs(ringArea(r)), 0)) })).filter(f => f.o !== 'x')
  const edgeD = (p, f) => Math.min(...f.rings.map(r => distToPolyline(p, r, true)))
  for (const l of lines) if (!isDot(l) && !l.o) {
    const own = fills.filter(f => frac(l.P, p => edgeD(p, f) < 0.4) > 0.8)
    if (own.length) { l.edge = own.map(f => f.i); continue }
    // a line that runs along several fills in turn (one outline over split fills)
    const any = frac(l.P, p => fills.some(f => edgeD(p, f) < 0.4))
    if (any > 0.86) l.edge = fills.filter(f => frac(l.P, p => edgeD(p, f) < 0.4) > 0.12).map(f => f.i)
  }
  for (const f of fills) {
    const mine = lines.filter(l => l.edge && l.edge.includes(f.i))
    const R = f.rings.flatMap(r => resample(r, 0.4, true).map(o => o.p))
    f.cover = frac(R, p => mine.some(l => distToPolyline(p, l.pts, l.closed) < 0.45))
    const v = { K: 0, A: 0, S: 0 }
    for (const l of mine) v[l.plate || 'K'] += l.len
    f.plate = T.plate || (mine.length ? ['K', 'A', 'S'].reduce((a, b) => v[b] > v[a] ? b : a) : 'K')
    const g = f.cover > 0.35 ? G : 0.4
    f.f = F.strokes(f.rings.map(r => ({ pts: r, closed: true })), 2 * g, 2.4)
    F.union(f.f, F.region(f.rings, 2.4))
  }
  const mass = F.field(2.4)
  for (const f of fills) F.union(mass, f.f)
  const hasMass = F.any(mass)
  const inMass = l => frac(l.P, p => at(mass, p) < -0.35)

  // back to front: open outlines tuck behind, what lies inside another shape comes after it
  const inside = (a, b) => a !== b && a.area < b.area && frac(a.rings.flat(), p => at(b.f, p) < 0.1) > 0.9
  let order = fills.slice().sort((a, b) => (a.cover < 0.93 ? 0 : 1) - (b.cover < 0.93 ? 0 : 1) || a.i - b.i)
  for (let g = 0; g < order.length; g++) for (let i = 0; i < order.length; i++) for (let j = i + 1; j < order.length; j++) if (inside(order[i], order[j])) { const [x] = order.splice(i, 1); order.splice(j, 0, x) }
  if (M.z) order = [...M.z.map(i => fills.find(f => f.i === i)).filter(Boolean), ...order.filter(f => !M.z.includes(f.i))]
  const big = Math.max(0, ...fills.filter(f => f.plate === 'K').map(f => f.area)) || Math.max(0, ...fills.map(f => f.area))

  const behind = [], parts = [], over = [], detail = F.field(2.4)
  const feats = F.field(2.4) // what an ornament must not touch
  const put = (list, f, mat, o = {}) => list.push({ f, mat, ...o })
  for (const f of order) {
    let mat = f.o ? MATERIAL[f.o[0]] : null
    // a small round knob lying on another shape is a pearl
    if (!mat && f.area < 7 && f.rings.length === 1 && round({ closed: true, pts: f.rings[0] }) && inMassOf(f)) mat = 'pearl'
    if (!mat) mat = f.plate === 'S' ? 'ribbon' : f.plate === 'A' ? 'rose' : f.area > big * 0.72 ? (T.mat || 'blush') : f.area < big * 0.45 ? 'rose' : (T.mat || 'blush')
    put(parts, f.f, mat, { plate: f.plate, ...(f.area < 9 ? { ow: 0.5 } : {}) })
    if (f.area < big * 0.5) F.union(feats, f.f)
  }
  function inMassOf(f) { return order.some(g => g !== f && inside(f, g)) }

  // ---- lines
  const dots = [], tubes = { K: [], A: [], S: [] }, badge = []
  for (const l of lines) {
    if (l.edge) continue
    const pl = l.plate || 'K'
    if (l.o) {
      const h = l.o[0] === 'h', t = l.o[0] === 't', mat = MATERIAL[l.o[h || t ? 1 : 0]]
      if (l.o[0] === 'i') F.strokes([l], T.wd || 0.85, 2.4, detail)
      else if (h) { const f = F.strokes([l], 1.2, 2.4); F.region([l.pts], 2.4, f); put(l.o[2] === 'b' ? behind : over, f, mat, { plate: pl, ow: 0.5 }) }
      else if (isDot(l)) { const c = mid(l.pts); put(over, K.disc(c[0], c[1], Math.max(1, ext(l.pts) / 2 + 0.5)), mat, { plate: pl, ow: 0.45 }) }
      else put(l.o.endsWith('b') && l.o.length > 1 ? behind : over, F.strokes([l], T.wt || 2, 2.4), mat || 'gold', { plate: pl, ow: 0.5 })
      F.strokes([l], 1.4, 2.4, feats)
      continue
    }
    if (pl === 'S') { badge.push(l); continue }
    if (isDot(l)) { dots.push(l); F.strokes([l], 2, 2.4, feats); continue }
    if (hasMass && inMass(l) > 0.6) {
      if (l.closed && l.pts.length > 2) {
        const a = Math.abs(ringArea(l.pts)), f = F.strokes([l], 1.1, 2.4)
        F.region([l.pts], 2.4, f)
        put(over, f, a > 13 ? 'cream' : 'rose', { plate: pl, ow: 0.5 })
        l.panel = true
      } else F.strokes([l], T.wd || 0.85, 2.4, detail)
      F.strokes([l], 1.4, 2.4, feats)
      continue
    }
    tubes[pl].push(l)
    F.strokes([l], 2, 2.4, feats)
  }
  const wl = T.wl || (hasMass ? 2.05 : 2.75)
  if (tubes.K.length) put(behind, F.strokes(tubes.K, wl, 2.4), hasMass ? 'rose' : (T.mat || 'blush'), { plate: 'K' })
  if (tubes.A.length) put(hasMass ? behind : parts, F.strokes(tubes.A, hasMass ? T.wa || 1.95 : wl * 0.9, 2.4), hasMass || T.gold ? 'gold' : 'rose', { plate: 'A' })

  // ---- cutouts the lines did not already draw
  sk.cutouts.forEach((c, i) => {
    if (M.c[i] === 'x') return
    const l = { ...c, P: dense(c) }, m = mid(c.pts), e = ext(c.pts)
    if (!M.c[i]) {
      if (lines.some(q => q.edge ? false : frac(l.P, p => distToPolyline(p, q.pts, q.closed) < 0.5) > 0.7)) return
      if (lines.some(q => (q.closed || isDot(q)) && !q.edge && Math.hypot(mid(q.pts)[0] - m[0], mid(q.pts)[1] - m[1]) < 0.5 && e - ext(q.pts) < 2.2)) return
      // the seam between two fills is already their outline
      if (!c.closed && frac(l.P, p => fills.some(f => Math.abs(edgeD(p, f)) < 0.4)) > 0.75) return
      if (!hasMass) return
    }
    if (c.closed && e <= 2.4) { dots.push({ ...l, len: 0 }); F.strokes([c], 1.2, 2.4, feats); return }
    if (c.closed) {
      const f = K.inter(F.region([c.pts], 2.4), erode(exact(mass), 0.5))
      put(over, f, MATERIAL[(M.c[i] || 'c')[0]] || 'cream', { plate: 'K', ow: 0.5 }); F.union(feats, f)
    } else { F.strokes([c], T.wd || 0.85, 2.4, detail); F.strokes([c], 1.4, 2.4, feats) }
  })

  const out = [...behind]
  if (hasMass) F.intersect(detail, erode(exact(mass), 0.3))
  out.push(...parts, ...over)
  if (F.any(detail)) out.push(K.ink(detail, 0, { plate: 'A' }))
  // ---- dots: pearls; on a creature, wine eyes
  if (dots.length) {
    const eyes = T.eyes ?? icon.category === 'avatars'
    for (const pl of ['K', 'A']) {
      const D = dots.filter(l => (l.plate || 'K') === pl)
      if (!D.length) continue
      const f = K.union(D.map(l => { const c = mid(l.pts); return K.disc(c[0], c[1], eyes ? Math.max(0.75, ext(l.pts) / 2 + 0.1) : hasMass && at(mass, c) < 0 ? Math.max(0.95, ext(l.pts) / 2 + 0.35) : Math.max(1.25, ext(l.pts) / 2 + 0.75)) }))
      out.push(eyes ? K.ink(f, 0, { plate: pl }) : { f, mat: T.dots ? MATERIAL[T.dots] : 'pearl', plate: pl, ow: 0.42 })
    }
  }
  // ---- S plate
  if (badge.length) {
    const rings = badge.filter(l => l.closed && l.pts.length > 2 && !isDot(l))
    const free = badge.filter(l => !rings.some(r => r === l || frac(l.P, p => pointInRing(p, r.pts)) > 0.8))
    const inner = badge.filter(l => !free.includes(l) && !rings.includes(l))
    if (rings.length) {
      const f = F.strokes(rings, 1.7, 2.4)
      for (const r of rings) F.region([r.pts], 2.4, f)
      out.push(K.satin(f)); F.union(feats, f)
      if (inner.length) out.push(K.fill(F.strokes(inner, 1.25, 2.4), 'edge', { plate: 'S' }))
    }
    if (free.length) { const f = F.strokes(free, T.ws || 2, 2.4); out.push(K.satin(f, { ow: 0.5 })); F.union(feats, f) }
  }
  if (T.extra) out.push(...[T.extra(K, { icon, sk })].flat(Infinity).filter(Boolean))
  if (T.orn !== null && icon.category !== 'loader') out.push(...ornament(icon, T, { out, feats, mass, hasMass, rings: fills.flatMap(f => f.rings) }))
  return out
}

// ---------------------------------------------------------------------------
// ONE ornament, measured. T.orn: null none | 'bow' | 'heart' | 'sparkle' | [kind, x, y, size, rot] placed by hand.
// Unset: soft things try the bow first, plain objects a heart charm, festive ones may take a twinkle; whatever would touch a
// detail or a seam is passed over, and none is a fine answer.
const TWINKLES = new Set(['weather', 'christmas', 'halloween', 'valentines', 'indian-festivals', 'lunar-new-year'])
const BOWS = new Set(['nature', 'avatars', 'valentines', 'home', 'food', 'christmas'])
export function ornament(icon, T, { out, feats, mass, hasMass, rings }) {
  const o = T.orn
  if (Array.isArray(o)) {
    const [kind, x, y, w, rot = 0] = o
    return [kind === 'bow' ? K.bow(x, y, w || 0.55, rot) : kind === 'heart' ? K.heart(x, y, w || 3.8, rot) : kind === 'pearl' ? K.pearl(x, y, w || 1) : K.sparkle(x, y, w || 1.5)].flat()
  }
  const U = F.field(2.4)
  for (const p of out) F.union(U, p.f)
  const seams = o === null || !hasMass ? feats : F.copy(feats)
  if (seams !== feats) for (const r of rings || []) F.strokes([{ pts: r, closed: true }], 0.6, 2.4, seams)
  const tries = o ? [o] : [...(BOWS.has(icon.category) ? ['bow', 'heart'] : hasMass ? ['heart', 'bow'] : []), ...(TWINKLES.has(icon.category) ? ['sparkle'] : [])]
  for (const t of tries) {
    const r = t === 'bow' ? bowSpot(U, feats, T) : t === 'heart' ? heartSpot(mass, seams) : sparkleSpot(U)
    if (r) return r
  }
  return []
}
// a corner where a small bow sits half on the edge and covers no detail
export function bowSpot(U, feats, T = {}) {
  const s = T.bowS || 0.55, b = K.box(U)
  let best = null
  for (const [cx, cy, rot, bias] of [[b[2], b[1], 20, 0], [b[0], b[1], -20, 0.3]]) {
    let bp = null, bd = 99
    for (let j = 0; j < F.N; j += 2) for (let i = 0; i < F.N; i += 2) {
      const v = U[j * F.N + i]
      if (v < -0.4 && v > -1) { const d = Math.hypot(i * F.H - cx, j * F.H - cy); if (d < bd) { bd = d; bp = [i * F.H, j * F.H] } }
    }
    if (!bp || bd > 4.2) continue
    const x = Math.min(23.2 - 5 * s, Math.max(0.8 + 5 * s, bp[0])), y = Math.min(20, Math.max(0.8 + 4 * s, bp[1]))
    if (at(U, [x, y]) > -0.1) continue
    let hit = 0, n = 0
    for (let q = -3.6 * s; q <= 4.4 * s; q += 0.3) for (let p = -4.8 * s; p <= 4.8 * s; p += 0.3) { n++; if (at(feats, [x + p, y + q]) < 0) hit++ }
    const sc = hit / n + bias * 0.05 + bd * 0.01
    if (hit / n < 0.05 && (!best || sc < best.sc)) best = { sc, x, y, rot }
  }
  return best ? K.bow(best.x, best.y, s, best.rot) : null
}
// open satin wide enough for a heart charm
export function heartSpot(mass, feats) {
  const E = exact(mass, 4.5), N = exact(feats, 4.5)
  const b = K.box(mass), mx = (b[0] + b[2]) / 2
  let best = null
  // (on the object's axis: a charm off to one side reads as a stain)
  for (let j = 0; j < F.N; j += 2) for (let i = 0; i < F.N; i++) {
    if (Math.abs(i * F.H - mx) > 0.35) continue
    const k = j * F.N + i, c = Math.min(-E[k], F.any(feats) ? N[k] : 9)
    if (c > 2.5 && (!best || c > best.c + 0.05)) best = { c, x: i * F.H, y: j * F.H }
  }
  return best ? [K.heart(best.x, best.y + 0.1, Math.min(4.6, 1.45 * best.c), 0, { plate: 'K' })] : null
}
// an empty corner beside the object for one gold twinkle
export function sparkleSpot(U) {
  const E = exact(U, 3)
  for (const [x, y] of [[20.2, 3.8], [3.8, 3.8], [20.4, 19.6], [3.6, 19.6]]) if (at(E, [x, y]) > 2.3) return [K.sparkle(x, y, 1.6)]
  return null
}
