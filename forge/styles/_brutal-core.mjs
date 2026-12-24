// BRUTAL core: the geometry behind forge/styles/brutal.mjs.
//
// Everything is modelled on signed distance fields (_brutal-field.mjs). A drawing is a stack of solid PARTS, each a flat
// colour ringed in ink, so nothing is ever a bare black stroke:
//   BODY    the fills and every closed ring, with one ink pen on the outline; lines lying inside are ink detail and
//           split the body into separate colour fields (a door, a calendar header, a lens)
//   TUBES   every open line outside the body (a handle, a leg, an antenna, an arrow) is a fat round tube with a colour
//           core: behind the body when it starts at its edge, in front when it crosses it; dots are round beads
//   SIL     the union of all of it, drawn once in ink; the colour fields lie on top. The hard shadow is the same
//           silhouette moved down-right: one clean offset, nothing else
//   S       modifiers are stuck on top of a WHOLE object (the variant's base icon is drawn uncut): a slash is a solid
//           bar, a glyph a coloured disc, a search lens a magnifier; each has its own small hard shadow
// Colours per part come from the data map in _brutal-tune.mjs: "body groups / tube groups", largest first.
import { parsePath, simplify, area, pointInRing, distToPolyline, resample } from '../kernel/geom.mjs'
import * as F from './_brutal-field.mjs'
import { textInfo, textWeight } from './_live-text.mjs'
import { wholeIcon, classify, isModName } from './_soft3d-mods.mjs'
import { BASES } from './_soft3d-bases.mjs'
import { prepare } from './_prepare.mjs'
import { tune } from './_brutal-tune.mjs'

export const K = {
  W: 1.55,          // ink weight of an outline on a simple drawing
  W_MIN: 1.15,      // ...and on a dense one
  DETAIL: 0.78,      // detail lines inside a body (x W)
  TEXT_W: 1.75,     // live-icon text weight
  SHIFT: -0.45,     // the drawing moves up-left so drawing + shadow sit centred
  OFF: 1,           // hard shadow offset (u, down-right)
  BOFF: 0.75,       // a badge's own shadow offset
  TUCK: 0,
  HOLE: 10, 
  TUBE: 4.3,        // line-only glyph: outer width of the tube
  CORE: 1.9,        // ...and its colour core
  TUBE_PART: 3.5,   // a tube that belongs to an object (a handle, a leg)
  TUBE_MIN: 2.7,    // tubes that run close together thin down to this
  TOL: 0.035, TOL_C: 0.05,
  // density -> pen (inkWeight): measured with a reference pen of W_REF, floor W_REFMIN
  W_REF: 2.2, W_REFMIN: 1.5,
  VIS: 0.5, VIS_LINE: 0.4, LINE_FILL: 16, VIS_EDGE: 0.3,
  GAP: 0.7, GAP_TOUCH: 1.7, GAP_TOL: 3,
  MIN_FILL: 4,      // visible colour (u^2) below which an icon counts as line-only
  CUT_NEAR: 2.6,    // an open cutout that hugs the ink is already drawn by the ink
}

// ADAPTIVE WEIGHT. A bold pen is the look, but on a busy drawing (a christmas tree, a wreath, an abacus,
// a snowflake) it closes the gaps between parts and eats the colour fields: the icon turns into a black mass.
// Two measures, both from the drawing itself, and the pen is the widest that passes both:
//   space - the open space the drawing holds (everything a 1.2 pen leaves inside its closed hull: colour
//           fields and the paper between parts): VIS of it must stay VIS_EDGE clear of the ink;
//   gaps  - two separate strokes running side by side (centreline spacing s, joints excluded) keep GAP of
//           paper between them, w <= s - GAP, unless they are meant to touch (s < GAP_TOUCH); a pinch
//           shorter than GAP_TOL is tolerated.
// The measured weight (W_REFMIN..W_REF) maps onto the pen range (W_MIN..W). A tuned `w` overrides it. Deterministic.
export function spaceWeight(L, fillRings, vis = K.VIS) {
  const REACH = K.W_REF / 2 + K.VIS_EDGE + 0.2, THIN = 0.6
  const d = F.strokes(L, 0, REACH)
  const fill = F.field(1.2)
  for (const rings of fillRings) F.region(rings, 1.2, fill)
  const hull = F.offset(F.copy(d), -THIN)
  F.union(hull, fill)
  for (let i = 0; i < hull.length; i++) hull[i] = -hull[i]
  const closed = F.open(hull, 1.0)
  for (let i = 0; i < closed.length; i++) closed[i] = -closed[i]
  F.fillHoles(closed, K.HOLE)
  const BINS = 200, hist = new Uint32Array(BINS + 1)
  let n = 0
  for (let k = 0; k < d.length; k++) {
    if (!(closed[k] < 0) || d[k] <= THIN) continue
    n++
    hist[Math.min(BINS, Math.floor((d[k] - THIN) / (REACH - THIN) * BINS))]++
  }
  if (n * F.H * F.H < 4) return K.W_REF
  // the clearance that VIS of the open space reaches
  const need = n * (1 - vis)
  let acc = 0, q = BINS
  for (let b = 0; b <= BINS; b++) { acc += hist[b]; if (acc > need) { q = b; break } }
  return 2 * (THIN + q / BINS * (REACH - THIN) - K.VIS_EDGE)
}
export function gapWeight(L, far = K.W_REF + K.GAP) {
  const STEP = 0.25, GROW = 0.45, FAR = far
  const S = L.map(l => l.pts.length > 1 ? resample(l.pts, STEP, l.closed).map(o => o.p) : l.pts)
  const sp = []
  for (let i = 0; i < L.length; i++) {
    const best = new Float64Array(S[i].length).fill(Infinity)
    for (let j = 0; j < L.length; j++) {
      if (i === j) continue
      const b = L[j]
      const dj = S[i].map(p => distToPolyline(p, b.pts, b.closed))
      if (!dj.some(d => d >= K.GAP_TOUCH && d < FAR)) continue
      const joints = S[i].filter((p, k) => dj[k] < K.GAP_TOUCH)
      S[i].forEach((p, k) => {
        const d = dj[k]
        if (d < K.GAP_TOUCH || d >= FAR || d >= best[k]) return
        let s = Infinity
        for (const q of joints) s = Math.min(s, Math.hypot(p[0] - q[0], p[1] - q[1]))
        if (d < GROW * s) best[k] = d
      })
    }
    for (const d of best) if (d < Infinity) sp.push(d)
  }
  sp.sort((a, b) => a - b)
  const k = Math.round(K.GAP_TOL / STEP)
  return sp.length > k ? sp[k] - K.GAP : far - K.GAP
}
export function inkWeight(lines, fillRings = []) {
  const L = lines.filter(l => l.pts && l.pts.length)
  if (!L.length) return K.W
  let fa = 0
  if (fillRings.length) { const R = F.field(1.2); for (const rings of fillRings) F.region(rings, 1.2, R); fa = F.extent(R, 0).area }
  const w = Math.min(spaceWeight(L, fillRings, fa < K.LINE_FILL ? K.VIS_LINE : K.VIS), gapWeight(L))
  const t = Math.max(0, Math.min(1, (w - K.W_REFMIN) / (K.W_REF - 0.15 - K.W_REFMIN)))
  return Math.round((K.W_MIN + t * (K.W - K.W_MIN)) * 20) / 20
}

const polyArea = r => Math.abs(area(r))
const fracInside = (pts, ring) => pts.length ? pts.filter(p => pointInRing(p, ring)).length / pts.length : 0

// zero-length subpaths ("M12 16 L12 16") stroke as a round dot; the parser drops them
function dots(icon) {
  const out = []
  for (const p of icon.paths || []) {
    for (const chunk of String(p.d || '').split(/(?=[Mm])/)) {
      const m = chunk.match(/^M\s*(-?[\d.]+(?:e[-+]?\d+)?)[\s,]*(-?[\d.]+(?:e[-+]?\d+)?)/)
      if (!m || !/[LlHhVvCcSsQqTtAaZz]/.test(chunk)) continue
      let subs
      try { subs = parsePath(chunk) } catch { subs = [] }
      if (!subs.length) out.push({ pts: [[+m[1], +m[2]]], closed: false, plate: p.plate || 'K', pathId: p.id })
    }
  }
  return out
}

const rs = (pts, closed, step = 0.3) => pts.length > 1 ? resample(pts, step, closed).map(o => o.p) : pts
const at = (Fd, p) => {
  const i = Math.round(p[0] / F.H), j = Math.round(p[1] / F.H)
  return i < 0 || j < 0 || i >= F.N || j >= F.N ? 1.2 : Fd[j * F.N + i]
}
// a line's place against the mass: shares of its length outside, inside and along the edge
function place(Fd, l) {
  const P = rs(l.pts, l.closed)
  let o = 0, i = 0
  for (const p of P) { const d = at(Fd, p); if (d > 0.4) o++; else if (d < -0.4) i++ }
  return { out: o / P.length, in: i / P.length, edge: 1 - (o + i) / P.length }
}
const lenOf = l => { let s = 0; for (let k = 1; k < l.pts.length; k++) s += Math.hypot(l.pts[k][0] - l.pts[k - 1][0], l.pts[k][1] - l.pts[k - 1][1]); return s }
const isDot = l => l.pts.length === 1 || (lenOf(l) < 0.7 && !l.closed)
const centre = pts => { const x = pts.map(p => p[0]), y = pts.map(p => p[1]); return [(Math.min(...x) + Math.max(...x)) / 2, (Math.min(...y) + Math.max(...y)) / 2] }
// polyline stretches of a ring that no drawn line covers
function bare(ring, lines, d = 0.55) {
  const P = rs(ring, true, 0.25), out = []
  let run = null
  const free = P.map(p => !lines.some(l => distToPolyline(p, l.pts, l.closed) < d))
  if (free.every(Boolean)) return [{ pts: ring, closed: true }]
  const s = free.indexOf(false)
  for (let k = 0; k <= P.length; k++) {
    const q = (s + k) % P.length
    if (free[q] && k < P.length) (run ||= [P[(q - 1 + P.length) % P.length]]).push(P[q])
    else if (run) { run.push(P[q]); if (run.length > 4) out.push({ pts: run, closed: false }); run = null }
  }
  return out
}
// a fill's rings -> its separate islands (an outer ring with its holes)
function islands(rings) {
  const R = rings.filter(r => r.length > 2 && polyArea(r) > 0.05).sort((a, b) => polyArea(b) - polyArea(a))
  const out = []
  for (const r of R) { const h = out.find(o => o.length && fracInside(r, o[0]) > 0.9 && inRings(r[0], o)); if (h) h.push(r); else out.push([r]) }
  return out
}
const inRings = (p, rings) => rings.reduce((n, r) => n + (pointInRing(p, r) ? 1 : 0), 0) % 2 === 1
// a closed line that crosses itself (an infinity loop) bounds no area: it is a line
const crossed = pts => { const x = pts.map(p => p[0]), y = pts.map(p => p[1]); return polyArea(pts) < 0.3 * (Math.max(...x) - Math.min(...x)) * (Math.max(...y) - Math.min(...y)) }
const depth = Fd => { let d = 0; for (let k = 0; k < Fd.length; k++) if (-Fd[k] > d) d = -Fd[k]; return d }
// connected colour fields -> groups of like parts (two wheels, five leaves), largest first
function groups(Fd, each = false, min = 0.12) {
  const comps = F.components(Fd, true).filter(c => {
    let deep = 0
    for (const q of c.cells) if (Fd[q] < -0.3) deep++
    return deep * F.H * F.H >= min
  }).sort((a, b) => b.area - a.area)
  const gs = []
  for (const c of comps) {
    const w = c.x1 - c.x0, h = c.y1 - c.y0, lo = Math.min(w, h), hi = Math.max(w, h)
    const g = !each && gs.find(g => c.area > 0.8 * g.area && Math.abs(g.lo - lo) < 0.15 * g.lo + 0.15 && Math.abs(g.hi - hi) < 0.12 * g.hi + 0.15)
    if (g) g.cells.push(...c.cells)
    else gs.push({ area: c.area, lo, hi, cells: c.cells })
  }
  return gs
}
function pick(Fd, cells) {
  const G = F.field(F.H), keep = new Uint8Array(Fd.length)
  for (const q of cells) keep[q] = 1
  // the cells and one ring of neighbours, so the contour stays exact
  for (let k = 0; k < G.length; k++) if (keep[k]) for (const n of [0, 1, -1, F.N, -F.N]) { const q = k + n; if (q >= 0 && q < G.length && (keep[q] || Fd[q] >= 0)) G[q] = Fd[q] }
  return G
}

// user-<modifier>: the person is drawn whole (the skeleton cuts the shoulder back for the modifier)
const PERSON = ['M12.25 7.5 A3.75 3.75 0 1 1 4.75 7.5 A3.75 3.75 0 1 1 12.25 7.5 Z', 'M2 21 V19.5 A4.5 4.5 0 0 1 6.5 15 H10.5 A4.5 4.5 0 0 1 15 19.5 V21 Z']
const onBase = (icon, raw, only) => {
  const S = (icon.paths || []).filter(p => p.plate === 'S')
  if (!raw || !(icon.fills || []).length) return { icon, heal: false }
  const lines = raw.paths.flatMap(([d]) => parsePath(d))
  for (const p of icon.paths) if (p.plate === 'A' && !only) { // the modifier's own A parts (a padlock's shackle)
    const P = p.subs.flatMap(q => q.pts)
    if (P.length && P.filter(t => lines.some(l => distToPolyline(t, l.pts, l.closed) < 0.6)).length / P.length < 0.3) S.push({ ...p, plate: 'S' })
  }
  const b = prepare({ name: icon.name, paths: raw.paths.map(([d, plate]) => ({ d, plate })), fills: raw.fills, cutouts: raw.cutouts })
  return { icon: relined(icon, [...b.paths.map((p, i) => ({ ...p, id: 'b' + i })), ...S], b), heal: false }
}
const relined = (icon, paths, b) => ({ ...icon, paths, fills: b.fills, fillSet: b.fillSet, cutouts: b.cutouts, lines: paths.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))) })
const person = icon => onBase(icon, { paths: PERSON.map(d => [d, 'K']), fills: PERSON, cutouts: [] })
// the modifier replaces what the base shows inside (a clock's hands under a check, a pin's hole under a plus)
const cleared = w => ({ heal: w.heal, icon: relined(w.icon, w.icon.paths.filter(p => p.plate === 'S' || p.subs.some(q => !(w.icon.fills || []).some(f => f.subs[0] && q.pts.every(t => pointInRing(t, f.subs[0].pts))))), { ...w.icon, cutouts: [] }) })

// -------------------------------------------------------------------------------
// icon -> { sil, off, fields: [{ c, f }], S: { sil, off, fields } | null, text }; c = a colour key of T.colors
export function build(icon0, opt = {}) {
  const T = tune(icon0.name)
  const live = !!icon0.params
  const whole = live || T.cut ? { icon: icon0, heal: false } : /^user-/.test(icon0.name) ? person(icon0) : T.base ? onBase(icon0, BASES[T.base], T.only) : T.clear ? cleared(wholeIcon(icon0)) : wholeIcon(icon0)
  const icon = whole.icon, heal = whole.heal
  const s = opt.s || 1, tx = opt.tx ?? K.SHIFT, ty = opt.ty ?? K.SHIFT
  const mv = pts => pts.map(p => [12 + (p[0] - 12) * s + tx, 12 + (p[1] - 12) * s + ty])
  const caps = new Map()
  for (const p of icon.paths || []) { const t = textInfo(p); if (t) caps.set(p.id, t.cap) }
  const isTxt = l => caps.has(l.pathId)
  const raw = [...(icon.lines || []), ...dots(icon)].filter(l => l.pts && l.pts.length)
  const lines = raw.map(l => ({ ...l, pts: mv(l.pts) }))
  const tlines = lines.filter(isTxt)
  const base = lines.filter(l => l.plate !== 'S' && !isTxt(l))
  const sig = lines.filter(l => l.plate === 'S' && !isTxt(l))
  const box = [Infinity, Infinity, -Infinity, -Infinity]
  const ext = (pts, r) => { for (const [x, y] of pts) { if (x - r < box[0]) box[0] = x - r; if (y - r < box[1]) box[1] = y - r; if (x + r > box[2]) box[2] = x + r; if (y + r > box[3]) box[3] = y + r } }

  // --- the modifiers (S plate). Items: soft3d's reading of a modifier variant, else plain parts
  let items = []
  if (sig.length) {
    const mod = !live && !T.plain && isModName(icon.name) && (icon.fills || []).length
    if (mod) items = classify({ ...icon, paths: icon.paths.filter(p => !caps.has(p.id)) }, icon.fillSet)
    else items = [{ kind: 'object', g: raw.filter(l => l.plate === 'S' && !isTxt(l)).map(l => ({ pts: l.pts, closed: l.closed, dot: isDot(l) })) }]
  }

  // --- the body mass
  let fills = (T.line ? [] : icon.fills || []).filter(f => f.set && f.set.length).map(f => f.set.map(mv))
  const Sclosed = sig.filter(l => l.closed && l.pts.length > 2)
  if (Sclosed.length) fills = fills.filter(r => { // a fill that belongs to the badge itself
    const pts = r.flat()
    return !Sclosed.some(b => pts.filter(p => distToPolyline(p, b.pts, true) < 0.6).length / pts.length > 0.6)
  })
  if (!T.open) { // a closed ring no fill covers is a solid part too (a wheel, a barcode bar, a node)
    const R = F.field(1.2)
    for (const r of fills) F.region(r, 1.2, R)
    for (const l of base) if (l.closed && l.pts.length > 2 && polyArea(l.pts) > 2.2 && !crossed(l.pts) && place(R, l).out > 0.8) fills.push([l.pts])
  }
  fills = fills.flatMap(islands)
  const W = opt.w || T.w || inkWeight(base, fills), WD = W * K.DETAIL
  // small solid pieces (a wheel hub, a chart bar, a spark) grow a little and get a finer pen, so they keep a colour core
  const pieces = []
  if (!heal) fills = fills.filter((r, i) => {
    const R = F.region(r, 2), dp = depth(R)
    if (dp >= 1.5 || fills.some((q, j) => j !== i && r.flat().every(p => inRings(p, q)))) return true
    // a thin ring (a scissor's bow, a key's) is a round tube with its hole kept
    const loop = r.length > 1 && dp < 1.35 ? base.find(l => l.closed && place(R, l).out < 0.1) : null
    if (loop) { loop.tube = true; for (const l of base.filter(l => l !== loop && l.closed && place(R, l).out < 0.1)) base.splice(base.indexOf(l), 1); return false }
    const hug = base.filter(l => l.pts.length > 1 && place(R, l).edge > 0.75)
    const other = base.filter(l => !hug.includes(l)).flatMap(l => rs(l.pts, l.closed)).concat(fills.filter(q => q !== r).flat(2))
    let gap = Infinity
    for (const ring of r) for (const p of other) { const d = distToPolyline(p, ring, true); if (d < gap && d > 0.5) gap = d }
    const pen = Math.max(0.9, Math.min(W, 1.05)), grow = Math.max(0, Math.min(1.5 - dp, 0.75, gap < 4 ? (gap - 1.7) / 2 : 9), 1.1 - dp)
    F.offset(R, -grow)
    pieces.push({ R: F.redistance(R, F.trace(R, 0.02, 0.05), 1.2), pen, pts: r.flat(), grow })
    for (const l of hug) base.splice(base.indexOf(l), 1)
    return false
  })
  let mass = F.field(1.2)
  for (const r of fills) F.region(r, 1.2, mass)
  const cutRings = [], cutLine = []
  // a thin cutout beside the ink only parts two strokes in Solid; the ink draws that already
  const own0 = rings => depth(F.region(rings, 2)) > 1.15 || rings.flatMap(r => rs(r, true)).filter(p => !base.some(l => distToPolyline(p, l.pts, l.closed) < 1.3)).length > 0.5 * rings.flatMap(r => rs(r, true)).length
  const Sbox = Sclosed.filter(b => polyArea(b.pts) > 4)
  for (const c of T.line || T.nocut ? [] : icon.cutouts || []) {
    const rings = []
    for (const q of c.subs || []) {
      if (!q.pts || !q.pts.length) continue
      const pts = mv(q.pts)
      if (Sbox.some(b => fracInside(pts, b.pts) > 0.9)) continue
      if (sig.length && pts.filter(p => sig.some(l => distToPolyline(p, l.pts, l.closed) < 1.6)).length / pts.length > 0.7) continue
      if (tlines.length && pts.filter(p => tlines.some(l => distToPolyline(p, l.pts, l.closed) < 0.3)).length / pts.length > 0.8) continue
      if (q.closed && pts.length > 2) { rings.push(pts); continue }
      const P = rs(pts, false)
      if (P.filter(p => base.some(l => distToPolyline(p, l.pts, l.closed) < K.CUT_NEAR * 0.5)).length / P.length <= 0.5) cutLine.push({ pts, closed: false })
    }
    if (rings.length) cutRings.push(rings)
  }
  // a mass that its cutouts only carve into thick strokes (wifi's fan) is line work
  if (fills.length && !T.fill) {
    const ref = F.strokes(base, 2.2, 1.2), knock = F.copy(mass)
    for (const r of cutRings) F.subtract(knock, F.region(r, 1.2))
    F.subtract(knock, ref)
    const full = F.subtract(F.copy(mass), ref)
    const cov = F.offset(F.copy(full), 0.9)
    if (F.extent(knock, 0.6).area < K.MIN_FILL && (F.extent(cov, 0.3).area < 2 || F.extent(knock, 0.3).area < 1.2) && base.some(l => !l.closed)) {
      mass = F.field(1.2); fills = []; cutRings.length = 0; cutLine.length = 0
    }
  }
  if (T.hole) for (const r of cutRings.splice(0)) F.subtract(mass, F.region(r, 1.2))
  for (let k = cutRings.length - 1; k >= 0; k--) if (!own0(cutRings[k])) cutRings.splice(k, 1)
  // heal the bite a modifier cut into a body without a known base
  if (heal && fills.length) {
    const near = F.strokes(sig, 4.6, 1.2)
    const neg = F.copy(mass); for (let k = 0; k < neg.length; k++) neg[k] = -neg[k]
    const cl = F.open(neg, 2.2); for (let k = 0; k < cl.length; k++) cl[k] = -cl[k]
    F.union(mass, F.intersect(cl, near))
    mass = F.redistance(mass, F.trace(mass, 0.02, 0.1), 1.2)
  }

  // --- sort the lines: outline + detail ink, extra closed parts, tubes behind and in front
  const ink = [], back = [], front = [], beads = [], own = [], discs = []
  const rings = base.filter(l => l.closed && l.pts.length > 2)
  for (const l of base) {
    if (isDot(l)) { const c = [centre(l.pts)]; (at(mass, c[0]) < 0 ? ink : beads).push({ pts: c, closed: false, dot: true }); continue }
    if (l.tube || (l.closed && crossed(l.pts) && polyArea(l.pts) < 2)) { back.push(l); continue }
    const q = place(mass, l)
    if (l.closed && l.pts.length > 2) {
      const ar = polyArea(l.pts)
      if (!T.open && (q.out > 0.12 && q.in > 0.12 || q.in > 0.85 && ar < 9 && ar > 2.6) && !discs.some(o => fracInside(l.pts, o.pts) > 0.9)) {
        const R = F.region([l.pts], 2), pen = Math.max(0.9, Math.min(W, 1.1))
        F.offset(R, -Math.max(0, Math.min(0.5, (q.in > 0.85 ? 1.35 : 1.75) - depth(R))))
        discs.push({ R: F.redistance(R, F.trace(R, 0.02, 0.05), 1.2), pen, pts: l.pts, body: q.in > 0.85 })
        continue
      }
      if (q.out > 0.35 && !T.open) {
        if (polyArea(l.pts) < 2.2 && !rings.some(r => r !== l && fracInside(l.pts, r.pts) > 0.9)) { beads.push({ pts: [centre(l.pts)], r: Math.sqrt(polyArea(l.pts) / Math.PI) }); continue }
        own.push(l)
      } else if (q.out > 0.35) { back.push(l); continue }
      ink.push(l)
      continue
    }
    if (T.front && q.edge + q.out > 0.6 && q.out > 0.05 && l.plate === 'K' && l === base.find(o => !o.closed && o.pts.length > 1)) { front.push(l); continue }
    if (own.length && place(F.region(own.map(o => o.pts), 1.2), l).out < 0.2) { ink.push(l); continue }
    if (T.over && q.out > 0.02) front.push(l)
    else if (q.out < 0.2 || T.split || (q.edge > 0.35 && q.out < 0.6 && !T.whole)) {
      // the stretch that leaves the body (a cart's handle, a flagpole's foot) is a part of its own: a tube behind it
      const P = rs(l.pts, false, 0.25)
      let run = [], last = 0, cut = false
      for (let k = 0; k <= P.length; k++) {
        if (k < P.length && at(mass, P[k]) > 0.45) { run.push(k); continue }
        if (run.length * 0.25 > 2) {
          back.push({ ...l, pts: P.slice(Math.max(0, run[0] - 3), run.at(-1) + 4), part: true })
          if (run[0] - last > 2) ink.push({ ...l, pts: P.slice(last, run[0] + 1) })
          last = run.at(-1) + 1; cut = true
        }
        run = []
      }
      if (!cut) ink.push(l)
      else if (P.length - last > 2) ink.push({ ...l, pts: P.slice(last) })
    }
    else if (T.behind || (q.in < 0.15 && q.edge < 0.3)) back.push(l)
    else front.push(l)
  }
  // an arrowhead that lies on the body follows its shaft
  for (let k = ink.length - 1; k >= 0; k--) {
    const l = ink[k]
    if (l.dot || l.closed || lenOf(l) > 10) continue
    const f = front.find(o => o.plate === l.plate && [o.pts[0], o.pts.at(-1)].some(e => distToPolyline(e, l.pts, false) < 0.3))
    if (f && place(mass, l).in > 0.6) { front.push(l); ink.splice(k, 1) }
  }
  for (let k = back.length - 1; k >= 0; k--) {
    const l = back[k]
    if (front.some(o => o.plate === l.plate && [o.pts[0], o.pts.at(-1)].some(e => distToPolyline(e, l.pts, l.closed) < 0.3)) && lenOf(l) < 10) { front.push(l); back.splice(k, 1) }
  }
  if (own.length) {
    // a dark knot: a line first read as a tube may lie inside a closed ring that came later
    const R = F.field(1.2)
    for (const l of own) F.region([l.pts], 1.2, R)
    for (const list of [back, front, beads]) for (let k = list.length - 1; k >= 0; k--) {
      const l = list[k]
      if (place(R, l).out < 0.2 && place(R, l).edge < 0.9) { ink.push(l.r ? { pts: l.pts, dot: true } : l); list.splice(k, 1) }
    }
    F.union(mass, R)
  }
  const hasBody = fills.length || own.length || pieces.length > 0
  // ink edges for fills and cutouts no line draws
  const drawn = ink.filter(l => !l.dot)
  if (heal && fills.length) { /* rim added from the field below */ }
  else for (const r of fills) for (const ring of r) if (polyArea(ring) > 0.8) ink.push(...bare(ring, [...drawn, ...front]))
  const solid = F.field(1.2)
  for (const r of cutRings) {
    const R = F.region(r, 1.2)
    let deep = 0; for (let k = 0; k < R.length; k++) if (-R[k] > deep) deep = -R[k]
    if (deep > 0.62 && deep < 1.4 && r.length === 1 && polyArea(r[0]) > 2) { // a slim opening (a kanban bar, a slot) is a coloured part
      const o = F.region(r, 2); F.offset(o, -Math.max(0, Math.min(0.55, 1.35 - deep)))
      const near = ink.filter(l => l.closed && !l.dot && rs(l.pts, true).every(p => distToPolyline(p, r[0], true) < 0.8))
      for (const l of near) ink.splice(ink.indexOf(l), 1)
      if (!discs.some(d => fracInside(r[0], d.pts) > 0.5)) discs.push({ R: F.redistance(o, F.trace(o, 0.02, 0.05), 1.2), pen: 0.95, pts: r[0], body: true })
      continue
    }
    if (deep < 0.95) { F.union(solid, deep < 0.4 ? F.offset(R, -0.2) : R); continue }
    for (const ring of r) for (const b of bare(ring, [...drawn, ...front])) ink.push({ ...b, detail: true })
  }

  // tube weights: as fat as the drawing allows
  const tubes = [...back, ...front]
  let To = T.tube || (hasBody ? K.TUBE_PART : K.TUBE)
  if (!T.tube && tubes.length > 1) To = Math.max(K.TUBE_MIN, Math.min(To, gapWeight(tubes, K.TUBE + 0.35 + K.GAP) + 0.35))
  const Tp = hasBody ? Math.max(0.85, Math.min(W, To * 0.3)) : Math.max(0.85, To * 0.29), Tc = To - 2 * Tp

  // --- fields
  const I = F.field(1.2)
  const outline = ink.filter(l => !l.dot && !l.detail && place(mass, l).in < 0.6), detail = ink.filter(l => !l.dot && !outline.includes(l))
  // a single mark on a body (a check in a circle, a clock's hands) is the message: it gets the bold pen
  const free = detail.filter(l => !l.closed && !l.detail), bold = free.length && free.length < 5 && free.reduce((a, l) => a + lenOf(l), 0) < 20 && W > 1.4
  F.strokes(outline, W, 1.2, I)
  // a line that ends on the body's edge stops at the outline: its round, bolder end would poke out as a nub
  const ends = detail.filter(l => !place(mass, l).out), on = F.field(1.2), pen = l => bold && free.includes(l) ? W * 1.12 : WD
  for (const l of detail) F.strokes([l], pen(l), 1.2, ends.includes(l) ? on : I)
  F.union(I, F.intersect(on, F.offset(F.copy(mass), -W / 2)))
  F.strokes(ink.filter(l => l.dot), Math.max(1.7, W * 1.25), 1.2, I)
  F.strokes(cutLine, WD, 1.2, I)
  if (heal && fills.length) for (let k = 0; k < I.length; k++) { const d = Math.abs(mass[k]) - W / 2; if (d < I[k] && Math.abs(mass[k]) < 1.15) I[k] = d }
  F.union(I, F.intersect(solid, F.copy(mass)))
  // discs sit on the body: their own rim, nothing of the body's ink runs through them
  const Dk = discs.length ? F.field(1.2) : null, Dc = Dk && F.field(1.2), Db = Dk && F.field(1.2)
  for (const d of discs) {
    const o = F.offset(F.copy(d.R), -d.pen / 2)
    const inner = ink.filter(l => l !== d && fracInside(l.pts, d.pts) > 0.9 && polyArea(l.pts) < polyArea(d.pts))
    const to = d.body ? Db : Dc
    F.union(Dk, o); F.union(to, F.offset(F.copy(d.R), d.pen / 2))
    if (inner.length && depth(d.R) > 1.15) F.subtract(to, F.strokes(inner.map(l => l.closed ? { pts: [centre(l.pts)] } : l), 1.2, 1.2))
    ext(d.pts, d.pen / 2 + 0.2)
  }
  for (const p of pieces) {
    F.subtract(I, p.R)
    for (let k = 0; k < I.length; k++) { const d = Math.abs(p.R[k]) - p.pen / 2; if (d < I[k] && d < 0.6) I[k] = d }
    F.union(mass, p.R); ext(p.pts, p.pen / 2 + p.grow)
  }
  const bodySil = F.union(F.copy(mass), I)
  const sil = F.copy(bodySil)
  const beadR = b => Math.max(b.r ? b.r + W / 2 : 0, To * 0.42, 1.6)
  const TBo = F.strokes(back, To, 1.2), TBc = F.strokes(back, Tc, 1.2)
  for (const b of beads) { F.strokes([b], 2 * beadR(b), 1.2, TBo); F.strokes([b], 2 * (beadR(b) - Math.min(W, Tp, 0.95)), 1.2, TBc) }
  const TFo = F.strokes(front, To, 1.2), TFc = F.strokes(front, Tc, 1.2)
  F.union(sil, TBo); F.union(sil, TFo)
  const cBody = F.subtract(F.subtract(F.copy(mass), I), TFo)
  if (Dk) { F.union(sil, Dk); F.subtract(cBody, Dk); F.union(cBody, F.subtract(Db, TFo)); F.subtract(TFc, Dk) }
  F.subtract(F.subtract(TBc, bodySil), TFo)
  const cTube = F.union(TBc, TFc)
  if (Dk) { F.subtract(cTube, Dk); F.union(cTube, Dc) }
  for (const l of [...outline, ...cutLine]) ext(l.pts, W / 2)
  for (const r of fills) ext(r.flat(), W / 2)
  for (const l of tubes) ext(l.pts, To / 2)
  for (const b of beads) ext(b.pts, beadR(b))

  // --- S on top
  let S = null
  if (items.length) {
    const sSil = F.field(1.2), sIn = F.field(1.2), sg = [] // sg: [colour key, field]
    const tw = Math.min(3.5, Math.max(2.9, To))
    const tube = (list, key, w = tw, p = Math.min(1, w * 0.29)) => { F.strokes(list, w, 1.2, sSil); sg.push([key, F.strokes(list, w - 2 * p, 1.2)]); for (const l of list) ext(l.pts, w / 2) }
    for (const it of items) {
      if (it.kind === 'rod') tube([{ pts: mv([it.a, it.b]) }], 'S', 3.5, 0.95)
      else if (it.kind === 'ball') { const c = mv([it.c]), r = Math.max(1.6, it.r * s); F.strokes([{ pts: c }], 2 * r + 0.6, 1.2, sSil); sg.push(['S', F.strokes([{ pts: c }], 2 * r - 1.6, 1.2)]); ext(c, r + 0.3) }
      else if (it.kind === 'token') {
        const c = mv([it.c]), R = Math.max(3.7, Math.min(4.6, it.ext / 2 + 2.1)), far = Math.max(0.5, ...it.g.flatMap(g => mv(g.pts)).map(p => Math.hypot(p[0] - c[0][0], p[1] - c[0][1]))), k = Math.min(1, (R - 1.85) / far)
        F.strokes([{ pts: c }], 2 * R, 1.2, sSil)
        const G = F.strokes(it.g.map(g => ({ pts: mv(g.pts).map(p => [c[0][0] + (p[0] - c[0][0]) * k, c[0][1] + (p[1] - c[0][1]) * k]) })), it.g.length > 1 && it.ext > 4.6 ? 1.35 : 1.6, 1.2)
        sg.push(['S', F.subtract(F.strokes([{ pts: c }], 2 * R - 2.3, 1.2), G)])
        ext(c, R)
      } else if (it.kind === 'inlay') F.strokes(it.g.map(g => ({ pts: mv(g.pts) })), 1.9, 1.2, sIn)
      else if (it.kind === 'lens') {
        const c = mv([it.c]), r = it.r * s, h = mv([it.h0, it.h1])
        tube([{ pts: h }], 'H', 3)
        F.strokes([{ pts: c }], 2 * r + 2, 1.2, sSil); ext(c, r + 1)
        for (const g of sg) F.subtract(g[1], F.strokes([{ pts: c }], 2 * r + 2, 1.2))
        sg.push(['L', F.strokes([{ pts: c }], 2 * r - 0.6, 1.2)])
      } else {
        const g = it.g.map(q => ({ pts: mv(q.pts), closed: q.closed, dot: q.dot }))
        const cl = g.filter(q => q.closed && q.pts.length > 2 && !q.dot)
        const outer = cl.filter(q => !cl.some(o => o !== q && polyArea(o.pts) > polyArea(q.pts) && fracInside(q.pts, o.pts) > 0.9))
        const inner = g.filter(q => !outer.includes(q) && outer.some(o => fracInside(q.pts, o.pts) > 0.5))
        const free = g.filter(q => !outer.includes(q) && !inner.includes(q))
        for (const o of outer) {
          if (polyArea(o.pts) < 3 && !inner.length) { const c = [centre(o.pts)], r = Math.max(1.55, Math.sqrt(polyArea(o.pts) / Math.PI) + W / 2); F.strokes([{ pts: c }], 2 * r, 1.2, sSil); sg.push(['S', F.strokes([{ pts: c }], 2 * (r - 0.9), 1.2)]); ext(c, r); continue }
          const R = F.region([o.pts], 1.2), rim = F.strokes([o], W, 1.2)
          F.union(sSil, R); F.union(sSil, rim); ext(o.pts, W / 2)
          F.subtract(R, rim)
          const inn = inner.filter(q => fracInside(q.pts, o.pts) > 0.5)
          if (inn.length) F.subtract(R, F.strokes(inn.map(q => q.dot ? { pts: [centre(q.pts)] } : q), W, 1.2))
          sg.push(['S', R])
        }
        // free strokes on the body are ink detail; off it, tubes
        const on = outer.length ? [] : free.filter(q => at(mass, centre(q.pts)) < 0 && place(mass, q).in > 0.75), off = free.filter(q => !on.includes(q))
        if (on.length) F.strokes(on, Math.max(W, 1.5), 1.2, sIn)
        const dotsF = off.filter(q => q.dot || isDot(q)), lin = off.filter(q => !dotsF.includes(q))
        if (lin.length) {
          tube(lin, 'S', hasBody ? tw : To, hasBody ? Math.min(1, tw * 0.29) : Tp)
          for (const o of outer) F.subtract(sg.at(-1)[1], F.offset(F.region([o.pts], 1.2), -W / 2))
        }
        for (const q of dotsF) { const c = [centre(q.pts)]; F.strokes([{ pts: c }], To * 0.9, 1.2, sSil); sg.push(['S', F.strokes([{ pts: c }], To * 0.9 - 1.9, 1.2)]); ext(c, To * 0.45) }
      }
    }
    const tb = tlines.filter(l => Sclosed.some(b => fracInside(l.pts, b.pts) > 0.5))
    let tbInk = null
    for (const l of tb) tbInk = F.strokes([l], textWeight(caps.get(l.pathId) ?? 6, { base: K.TEXT_W }), 1.2, tbInk)
    if (tbInk) for (const g of sg) F.subtract(g[1], tbInk)
    const by = new Map()
    for (const [k, f] of sg) by.set(k, by.has(k) ? F.union(by.get(k), f) : f)
    S = { sil: sSil, off: K.BOFF, fields: [...by].map(([c, f]) => ({ c, f })), ink: sIn }
  }

  // --- fit: the drawing with its shadow stays inside the box
  const OFF = K.OFF * (0.85 + 0.15 * (W - K.W_MIN) / (K.W - K.W_MIN))
  if (!opt.fit && box[0] < Infinity) {
    const lo = 0.65, hi = 23.1 - OFF, w = Math.max(box[2] - box[0], box[3] - box[1])
    if (box[0] < lo || box[1] < lo || box[2] > hi || box[3] > hi) {
      const k = Math.min(1, (hi - lo) / w), c = i => {
        const a = box[i], b = box[i + 2], m = (a + b) / 2 - 12, half = (b - a) / 2 * k
        const q = 12 + (m - K.SHIFT) * k + K.SHIFT // centre after scaling
        return Math.min(hi - half, Math.max(lo + half, q)) - q + K.SHIFT
      }
      return build(icon0, { ...opt, fit: true, s: k, tx: c(0), ty: c(1), w: W })
    }
  }

  // --- free text (a reading under a sun): printed ink, no shadow
  const tFree = tlines.filter(l => !Sclosed.some(b => fracInside(l.pts, b.pts) > 0.5))
  let text = null
  for (const l of tFree) text = F.strokes([l], textWeight(caps.get(l.pathId) ?? 6, { base: K.TEXT_W }), 1.2, text)
  if (text) {
    // text inside the body cuts nothing; outside, the silhouette keeps clear of it
    const pad = F.offset(F.copy(text), -0.5)
    const outside = F.subtract(F.copy(pad), F.offset(F.copy(mass), 0.3))
    for (let k = 0; k < outside.length; k++) if (outside[k] > 0.65) outside[k] = 9 // the field ends here: far cells must not cut
    F.subtract(sil, outside); F.subtract(cTube, F.offset(F.copy(outside), -0.6))
  }

  // --- colours
  const fields = new Map()
  const lay = (Fd, letters, deflt) => {
    const gs = groups(Fd, T.each), L = letters || deflt(gs.length)
    gs.forEach((g, i) => {
      const c = L[T.each ? i % L.length : Math.min(i, L.length - 1)]
      fields.set(c, (fields.get(c) || []).concat([[Fd, g.cells]]))
    })
  }
  const [bodyL, tubeL] = String(T.c || '').split('/')
  lay(cBody, bodyL, () => 'YPB')
  lay(cTube, tubeL || (hasBody ? null : bodyL), () => hasBody ? 'B' : 'Y')
  const out = []
  for (const [c, list] of fields) {
    let f = null
    for (const src of [cBody, cTube]) {
      const cells = list.filter(q => q[0] === src).flatMap(q => q[1])
      if (cells.length) { const g = pick(src, cells); f = f ? F.union(f, g) : g }
    }
    out.push({ c, f })
  }
  return { w: W, off: OFF, sil, fields: out, S, text, tune: T }
}

// -------------------------------------------------------------------------------
// output: compact relative path data (absolute M, relative l/h/v, minimal numbers)
const num = (v, dp) => {
  let s = (v / 10 ** dp).toFixed(dp)
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '')
  if (s === '-0') s = '0'
  return s.replace(/^(-?)0\./, '$1.')
}
const join = arr => arr.reduce((acc, s) => acc + (acc && !s.startsWith('-') && !/[a-z]$/i.test(acc) ? ' ' : '') + s, '')
export function loopsD(loops, dp = 2, dx = 0, dy = 0) {
  const k = 10 ** dp
  let d = ''
  for (const ring of loops) {
    const P = ring.map(p => [Math.round((p[0] + dx) * k), Math.round((p[1] + dy) * k)])
    const Q = P.filter((p, i) => i === 0 || p[0] !== P[i - 1][0] || p[1] !== P[i - 1][1])
    if (Q.length > 1 && Q[0][0] === Q.at(-1)[0] && Q[0][1] === Q.at(-1)[1]) Q.pop()
    if (Q.length < 3) continue
    let s = 'M' + join([num(Q[0][0], dp), num(Q[0][1], dp)])
    let last = 'M'
    for (let i = 1; i < Q.length; i++) {
      const ex = Q[i][0] - Q[i - 1][0], ey = Q[i][1] - Q[i - 1][1]
      let cmd, nums
      if (ey === 0) { cmd = 'h'; nums = [num(ex, dp)] }
      else if (ex === 0) { cmd = 'v'; nums = [num(ey, dp)] }
      else { cmd = 'l'; nums = [num(ex, dp), num(ey, dp)] }
      if (cmd === last) s += (nums[0].startsWith('-') ? '' : ' ') + join(nums)
      else s += cmd + join(nums)
      last = cmd
    }
    d += s + 'z'
  }
  return d
}
export const trace = (Fd, tol, minArea) => F.trace(Fd, tol, minArea)
export { simplify }
