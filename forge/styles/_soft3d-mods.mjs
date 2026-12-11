// SOFT 3D modifiers: how an icon's S plate (slashes, badges, lenses) is drawn in 3D.
//
// Flat line icons cut the base object back around a modifier so the two never touch. In 3D that cut reads as a
// chopped, broken object (bluetooth-off in fragments, calendar-off without corners), so this style:
//   1. draws the base WHOLE: the modifier's base icon (bell-off -> bell, calendar-search -> calendar) supplies K, A,
//      fills and cutouts when its drawing is the same (wholeIcon), otherwise the cut mass is healed near S (model heal);
//   2. draws the modifier as its own 3D object in front of it (paintMods): a slash is a glossy rod lying across the
//      object with a soft contact shadow; a small glyph badge (+ - x check !) is a 3D token disc with the glyph embossed
//      in white; a glyph inside the body (heart-plus) is embossed straight onto it; a dot is a glossy ball; a search
//      lens is a magnifier (glass lens, rim, handle), never a cut ring. Other S shapes (a cog, a clock, a lock) stay
//      raised solids (classified 'object', drawn by the core).
// Deterministic; every function degrades instead of throwing.
import { arclen, area, distToPolyline, resample, simplify, circle, fmt } from '../kernel/geom.mjs'
import { prepare } from './_prepare.mjs'
import { capsule, insideFrac, cleanSet, U, I_, bboxOf } from './_soft3d-model.mjs'
import { pathD } from './_soft3d-path.mjs'
import { BASES } from './_soft3d-bases.mjs'

// words after the first that mark a modifier variant (the badge or slash on a base object)
export const MOD_WORDS = new Set(`off plus minus x check search lock clock cog alert dot pen star heart key zap backup crash
  warning play down up download upload sparkles charging missed call forwarded incoming outgoing closed`.split(/\s+/).filter(Boolean))
export const isModName = name => { const ws = String(name || '').split('-'); return ws.length > 1 && ws.slice(1).some(w => MOD_WORDS.has(w)) }

const rsmp = (pts, c) => pts.length > 1 ? resample(pts, 0.5, c).map(o => o.p) : pts
function baseFor(icon) {
  try {
    const ws = String(icon.name || '').split('-')
    for (let k = ws.length - 1; k >= 1; k--) {
      const b = ws.slice(0, k).join('-'), raw = BASES[b]
      if (!raw) continue
      const bi = prepare({ name: b, paths: raw.paths.map(([d, plate]) => ({ d, plate })), fills: raw.fills, cutouts: raw.cutouts })
      // the variant's own K/A drawing must lie on the base's: then the base is the same object, uncut
      const bl = bi.lines || []
      const mine = (icon.lines || []).filter(l => l.plate !== 'S').flatMap(l => rsmp(l.pts, l.closed))
      if (!mine.length) return null
      const near = mine.filter(p => bl.some(l => l.pts.length > 1 && distToPolyline(p, l.pts, l.closed) < 0.6)).length / mine.length
      return near >= 0.85 ? bi : null
    }
  } catch { /* heal instead */ }
  return null
}

// the icon to build: the base drawn whole + this icon's S plate. __as names the base (mode, depth, colours follow it)
export function wholeIcon(icon) {
  if (!icon || icon.params || !(icon.paths || []).some(p => p.plate === 'S') || !isModName(icon.name)) return { icon, heal: false }
  const base = baseFor(icon)
  if (!base) return { icon, heal: true }
  const S = icon.paths.filter(p => p.plate === 'S').map((p, i) => ({ ...p, id: 's' + i }))
  const KA = base.paths.filter(p => p.plate !== 'S').map((p, i) => ({ ...p, id: 'b' + i }))
  const paths = [...KA, ...S]
  return {
    icon: { ...icon, __as: base.name, paths, fills: base.fills, fillSet: base.fillSet, cutouts: base.cutouts,
      lines: paths.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))) },
    heal: false,
  }
}

// heal the cut: along a slash, close the mass (dilate then erode) so the narrow gaps fill back in; around a badge, fill
// the body's convex hull near it (the round notch cut for the badge; the token covers what is left of the seam)
export function heal(mass, S, dil, ero, items = null) {
  try {
    if (!mass.length || !S.length) return mass
    const adds = []
    const rods = (items || []).filter(m => m.kind === 'rod'), rest = (items || []).filter(m => m.kind !== 'rod')
    const rodSet = items ? U(rods.map(m => capsule([m.a, m.b], 2))) : S
    if (rodSet.length) adds.push(I_(ero(dil(mass, 2.3), 2.3), dil(rodSet, 2.4)))
    // badges: the hull of the body near each badge (a local hull: the chord across the notch, never across the icon)
    for (const m of rest) {
      if (m.kind === 'object' || m.kind === 'lens' || !(m.set && m.set.length)) continue
      const near = I_(mass, dil(m.set, 4.2))
      if (near.length) adds.push(I_([hull(near)], dil(m.set, 2.2)))
    }
    const add = U(adds)
    return add.length ? U([mass, add]) : mass
  } catch { return mass }
}
function hull(set) {
  const pts = set.flat().map(p => [p[0], p[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const lo = [], up = []
  for (const p of pts) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p) }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p) }
  return lo.slice(0, -1).concat(up.slice(0, -1))
}
const itemSet = g => U(g.map(s => s.dot ? [circle(s.pts[0][0], s.pts[0][1], 1.2, 0.25)] : s.closed && Math.abs(area(s.pts)) < 45 ? U([[s.pts.slice()], capsule([...s.pts, s.pts[0], s.pts[1]], 2)]) : capsule(s.pts, 2)))

// ---------------------------------------------------------------------------
// CLASSIFY the S plate into modifier items (skeleton space)
function sDots(icon) {
  const out = []
  for (const p of icon.paths || []) {
    if (p.plate !== 'S') continue
    for (const chunk of String(p.d || '').split(/(?=[Mm])/)) {
      const m = chunk.match(/^M\s*(-?[\d.]+)[\s,]*(-?[\d.]+)\s*[LlVvHh]?\s*(-?[\d.]+)?[\s,]*(-?[\d.]+)?/)
      if (!m) continue
      // "M18 20.25 V20.75": a dot drawn as a tiny stroke
      const subs = (p.subs || []).filter(s => s.pts.length && Math.hypot(s.pts[0][0] - +m[1], s.pts[0][1] - +m[2]) < 0.01)
      const len = subs.length ? arclen(subs[0].pts) : 0
      if (!subs.length || len < 0.8) out.push({ pts: [[+m[1], +m[2]]], dot: true, closed: false, len })
    }
  }
  return out
}
export function classify(icon, mass) {
  const subs = []
  for (const p of icon.paths || []) if (p.plate === 'S') for (const s of p.subs || []) if (s.pts && s.pts.length > 1 && arclen(s.pts, s.closed) >= 0.8) subs.push({ pts: s.pts, closed: !!s.closed })
  subs.push(...sDots(icon))
  if (!subs.length) return []
  // clusters: subs whose strokes touch
  const par = subs.map((_, i) => i), find = i => par[i] === i ? i : (par[i] = find(par[i]))
  const samp = subs.map(s => s.dot ? s.pts : rsmp(s.pts, s.closed))
  for (let i = 0; i < subs.length; i++) for (let j = i + 1; j < subs.length; j++) {
    let near = false
    const lim = subs[i].dot || subs[j].dot ? 3.6 : 2.6
    for (const p of samp[i]) { for (const q of samp[j]) if (Math.hypot(p[0] - q[0], p[1] - q[1]) < lim) { near = true; break } if (near) break }
    if (near) par[find(i)] = find(j)
  }
  const groups = {}
  subs.forEach((s, i) => (groups[find(i)] = groups[find(i)] || []).push(s))
  const items = [], mb = mass && mass.length ? bboxOf([mass]) : null
  for (const g of Object.values(groups)) {
    const n0 = items.length
    classifyOne(g)
    for (const it of items.slice(n0)) { try { it.set = itemSet(g) } catch { it.set = [] } }
  }
  return items
  function classifyOne(g) {
    const pts = g.flatMap(s => s.pts), b = bboxOf([[pts]])
    const c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], ext = Math.max(b[2] - b[0], b[3] - b[1])
    const straight = s => !s.dot && !s.closed && Math.hypot(s.pts[s.pts.length - 1][0] - s.pts[0][0], s.pts[s.pts.length - 1][1] - s.pts[0][1]) > 0.97 * arclen(s.pts)
    // a slash: one long straight stroke
    if (g.length === 1 && straight(g[0]) && arclen(g[0].pts) >= 8) { items.push({ kind: 'rod', a: g[0].pts[0], b: g[0].pts[g[0].pts.length - 1] }); return }
    // a magnifier: a round closed ring and a straight handle that starts on it
    const ring = g.find(s => s.closed && s.pts.length > 6 && roundness(s.pts) > 0.85)
    if (ring) {
      const rb = bboxOf([[ring.pts]]), rc = [(rb[0] + rb[2]) / 2, (rb[1] + rb[3]) / 2], r = Math.sqrt(Math.abs(area(ring.pts)) / Math.PI)
      const h = g.find(s => s !== ring && straight(s))
      if (h && r >= 1.6 && g.length === 2) {
        const d0 = Math.hypot(h.pts[0][0] - rc[0], h.pts[0][1] - rc[1]), e = h.pts[h.pts.length - 1], d1 = Math.hypot(e[0] - rc[0], e[1] - rc[1])
        const [h0, h1] = d0 < d1 ? [h.pts[0], e] : [e, h.pts[0]]
        if (Math.abs(Math.min(d0, d1) - r) < 1.4) { items.push({ kind: 'lens', c: rc, r, h0, h1 }); return }
      }
      // a lone filled dot (bell-dot): a glossy ball
      if (g.length === 1 && r <= 3.2) { items.push({ kind: 'ball', c: rc, r: r + 1.55 }); return }
    }
    if (g.every(s => s.dot)) {
      if (g.length === 1) { items.push({ kind: 'ball', c: g[0].pts[0], r: 1.5 }); return }
    }
    // a simple glyph (+ - x check !): open strokes of a few points
    const simple = g.every(s => s.dot || (!s.closed && simplify(s.pts, 0.05, false).length <= 4))
    if (simple && ext <= 9.5) {
      // inside the body and away from its edges (heart-plus): embossed on it; at a corner (user-plus): a token
      const inside = mass && mass.length ? insideFrac(g.flatMap(s => s.dot ? s.pts : rsmp(s.pts, false)), mass) : 0
      const rx = mb ? (c[0] - mb[0]) / Math.max(1, mb[2] - mb[0]) : 0, ry = mb ? (c[1] - mb[1]) / Math.max(1, mb[3] - mb[1]) : 0
      items.push({ kind: inside > 0.8 && rx > 0.25 && rx < 0.75 && ry > 0.22 && ry < 0.75 ? 'inlay' : 'token', c, ext, g })
      return
    }
    items.push({ kind: 'object', g })
  }
}
const tokR = ext => Math.max(3.2, Math.min(5.2, ext / 2 + 2.3))
const roundness = ring => { const a = Math.abs(area(ring)), p = arclen(ring, true); return p > 0 ? 4 * Math.PI * a / (p * p) : 0 }

// accent colour of a modifier by meaning (fallback hex only; palettes still set the role)
export function modAccent(name, body) {
  const ws = String(name || '').split('-').slice(1)
  const pick = ws.some(w => ['check', 'plus', 'play', 'charging', 'up', 'incoming'].includes(w)) ? '#3FB36A'
    : ws.some(w => ['x', 'minus', 'off', 'crash', 'missed', 'closed'].includes(w)) ? '#EF4B4B'
    : ws.some(w => ['alert', 'warning', 'zap', 'star'].includes(w)) ? '#F5A524'
    : null
  if (!pick) return null
  // on a body of nearly the same colour (an x on a red funnel) the token turns dark graphite
  const rgb = h => { const n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255] }
  try { const a = rgb(pick), b = rgb(body); if (Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 110) return '#3A404C' } catch { /* keep */ }
  return pick
}

// ---------------------------------------------------------------------------
// PAINT the modifier items in screen space, in front of everything. ctx: { P (skeleton x, y, z -> screen), k (scale),
// zs (the depth they float at), col(role), grad(key, make), stop(o, role, op), out (node list), lite, name }
export function paintMods(items, ctx) {
  const { P, k, zs, col, grad, stop, out } = ctx
  const tol = [0.05, 0.08, 0.12, 0.18][ctx.lite || 0]
  const D = set => pathD(cleanSet(set), { tol, pre: tol / 2 })
  const add = (set, a, cls = 'wm-s') => { const d = D(set); if (d && /[lhvcaLHVCA]/.test(d)) out.push(['path', { d, ...a, class: cls }]) }
  const ring = (c, r) => [circle(c[0], c[1], r, 0.12)]
  const sp = p => P(p[0], p[1], zs)
  const sh = (set, dx, dy) => set.map(r => r.map(p => [p[0] + dx * k, p[1] + dy * k]))
  const ball = () => grad('mball', i => ['radialGradient', { id: i, cx: 0.36, cy: 0.3, r: 0.78 }, [stop(0, 'shine', 0.8), stop(0.32, 'shine', 0.12), stop(0.62, 'shadow', 0), stop(1, 'shadow', 0.38)]])
  const coin = () => grad('mcoin', i => ['radialGradient', { id: i, cx: 0.34, cy: 0.26, r: 0.85 }, [stop(0, 'shine', 0.55), stop(0.45, 'shine', 0.06), stop(0.75, 'shadow', 0), stop(1, 'shadow', 0.3)]])
  let ri = 0
  // a cylinder lying across the face: a gradient across its axis (lit edge upper left, dark lower right)
  const cyl = (a, b, w, key) => {
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l
    if (nx + ny > 0) { nx = -nx; ny = -ny } // toward the light (upper left)
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    return grad(key + (ri++), i => ['linearGradient', { id: i, gradientUnits: 'userSpaceOnUse', x1: fmt(m[0] + nx * w / 2), y1: fmt(m[1] + ny * w / 2), x2: fmt(m[0] - nx * w / 2), y2: fmt(m[1] - ny * w / 2) },
      [stop(0, 'shine', 0.2), stop(0.24, 'shine', 0.62), stop(0.48, 'shine', 0), stop(0.78, 'shadow', 0.22), stop(1, 'shadow', 0.45)]])
  }
  const glyph = (it, c0, scale, w, ink = 'shine') => {
    // the glyph's strokes, scaled about the item's centre, as one stroked path (screen space)
    const tr = p => { const q = sp([c0[0] + (p[0] - c0[0]) * scale, c0[1] + (p[1] - c0[1]) * scale]); return q }
    let d = ''
    for (const s of it.g) {
      if (s.dot) { const q = tr(s.pts[0]); d += 'M' + fmt(q[0]) + ' ' + fmt(q[1]) + 'h0'; continue }
      const pts = simplify(s.pts, 0.05, false).map(tr)
      d += 'M' + pts.map(q => fmt(q[0]) + ' ' + fmt(q[1])).join('L')
    }
    const st = { fill: 'none', 'stroke-width': fmt(w * k), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }
    const dd = d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => fmt(+x + 0.14 * k) + ' ' + fmt(+y + 0.3 * k))
    out.push(['path', { d: dd, ...st, stroke: col('shadow'), 'stroke-opacity': 0.32, class: 'wm-s' }])
    out.push(['path', { d, ...st, stroke: col(ink), class: 'wm-s' }])
  }
  for (const it of items) {
    if (it.kind === 'rod') {
      const a = sp(it.a), b = sp(it.b), w = 2.2 * k
      const body = capsule([a, b], w)
      add(sh(capsule([a, b], w + 0.9 * k), 0.45, 0.85), { fill: col('shadow'), 'fill-opacity': 0.13 }, 'wm-shadow')
      add(sh(body, 0.35, 0.6), { fill: col('shadow'), 'fill-opacity': 0.2 }, 'wm-shadow')
      add(body, { fill: col('accent') })
      add(body, { fill: cyl(a, b, w, 'rod') })
    } else if (it.kind === 'ball') {
      const c = sp(it.c), r = it.r * k * 0.92
      add(sh(ring(c, r), 0.35, 0.7), { fill: col('shadow'), 'fill-opacity': 0.22 }, 'wm-shadow')
      add(ring(c, r), { fill: col('accent') })
      add(ring(c, r), { fill: ball() })
    } else if (it.kind === 'token') {
      const R = tokR(it.ext), c = sp(it.c), Rs = R * k
      const scale = Math.min(1, (R - 1.35) / Math.max(0.5, it.ext / 2))
      add(sh(ring(c, Rs), 0.4, 0.95), { fill: col('shadow'), 'fill-opacity': 0.24 }, 'wm-shadow')
      const edge = sh(ring(c, Rs), 0, 0.62)
      add(edge, { fill: col('accent') })
      add(edge, { fill: col('shadow'), 'fill-opacity': 0.3 })
      add(ring(c, Rs), { fill: col('accent') })
      add(ring(c, Rs), { fill: coin() })
      glyph(it, it.c, scale, 1.55 * Math.max(0.8, scale))
    } else if (it.kind === 'inlay') {
      glyph(it, it.c, 1, 1.9, ctx.light ? 'accent' : 'shine') // on a pale body (a cream ticket) the glyph is coloured
    } else if (it.kind === 'lens') {
      const c = sp(it.c), r = it.r * k
      const ux = it.h1[0] - it.h0[0], uy = it.h1[1] - it.h0[1], ul = Math.hypot(ux, uy) || 1
      const hs = sp([it.c[0] + ux / ul * (it.r + 0.5), it.c[1] + uy / ul * (it.r + 0.5)]), he = sp([it.h1[0] + ux / ul * 0.4, it.h1[1] + uy / ul * 0.4])
      const handle = capsule([hs, he], 2.5 * k), outer = ring(c, r + 0.95 * k), glassR = r - 0.55 * k
      add(sh(U([handle, outer]), 0.45, 0.9), { fill: col('shadow'), 'fill-opacity': 0.24 }, 'wm-shadow')
      add(handle, { fill: col('ink') })
      add(handle, { fill: cyl(hs, he, 2.5 * k, 'hd') })
      // the rim, then the glass inside it: tinted, see-through, a soft studio reflection and a crescent highlight
      add(outer, { fill: col('c4') })
      add(outer, { fill: ball() })
      const g = ring(c, glassR)
      add(g, { fill: col('tint'), 'fill-opacity': 0.62 })
      add(g, { fill: grad('mglass', i => ['linearGradient', { id: i, x1: 0.1, y1: 0, x2: 0.7, y2: 1 }, [stop(0, 'shine', 0.75), stop(0.45, 'shine', 0.1), stop(1, 'shadow', 0.18)]]) })
      const a0 = Math.PI * 1.08, a1 = Math.PI * 1.42, rr = glassR * 0.68
      const arc = []
      for (let t = 0; t <= 8; t++) { const a = a0 + (a1 - a0) * t / 8; arc.push([c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)]) }
      out.push(['path', { d: 'M' + arc.map(q => fmt(q[0]) + ' ' + fmt(q[1])).join('L'), fill: 'none', stroke: col('shine'), 'stroke-width': fmt(Math.max(0.5, glassR * 0.2)), 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }])
    }
  }
}
// the screen-space extents of the items (for the fit)
export function modExtents(items) {
  const pts = []
  for (const it of items) {
    if (it.kind === 'rod') pts.push(it.a, it.b)
    else if (it.kind === 'ball') pts.push([it.c[0] - it.r, it.c[1] - it.r], [it.c[0] + it.r, it.c[1] + it.r])
    else if (it.kind === 'token') { const R = tokR(it.ext); pts.push([it.c[0] - R, it.c[1] - R], [it.c[0] + R, it.c[1] + R + 0.8]) }
    else if (it.kind === 'lens') pts.push([it.c[0] - it.r - 1, it.c[1] - it.r - 1], [it.c[0] + it.r + 1, it.c[1] + it.r + 1], it.h1)
  }
  return pts
}
