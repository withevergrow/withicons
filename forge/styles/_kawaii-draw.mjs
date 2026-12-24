// KAWAII drawing of static icons, in distance fields (a 0.2u grid, _kawaii-field.mjs). The icon is a small stack of
// candy parts, nearest first:
//   modifier   a slash is a plump tube, a small + - x check ! arrow is a glyph on a round candy badge, any other S shape
//              (a lock, a cog, a lens) is a little object. It covers the base, which is always drawn WHOLE (the uncut base
//              comes from wholeIcon() / _kawaii-bases.mjs): never a halo gap, never a bitten body.
//   body       the fills, split into cells by the ink lines that cross them; each cell gets its own natural colour
//              (_kawaii-color.mjs). A fill edge that no line holds is outlined, so no colour ever leaks.
//   tubes      lines that hold no body (arrows, checks, type, a cart handle) are candy tubes: pastel core, ink outline.
//   beads      free dots are round candy beads; dots on a body are solid ink.
// Parts never overlap (a lower part is cut along the outline of the one above), so the translucent pastels never
// double up and the same drawing works on white and on dark. Pure geometry: deterministic.
import { simplify, distToPolyline, parsePath } from '../kernel/geom.mjs'
import { parseSegs, fillet, snapEnds, writeSubs } from './_kawaii-path.mjs'
import { N, NN, gx, gi, segsOf, distField, maskOf, sample, contours, components } from './_kawaii-field.mjs'
import { placeFace, drawFace, cheeksD, ellipseD, heartD, sparkleD } from './_kawaii-face.mjs'
import { BLUSH, BLUSH_OPACITY, SHINE, ACCENT, SPARKLE, NO_FACE, TUNE, avatarTune } from './_kawaii-tune.mjs'
import { inkWeight, spacings } from './_kawaii-weight.mjs'
import { coloursOf, paint, WHITE } from './_kawaii-color.mjs'
import { MORE_BASES } from './_kawaii-bases.mjs'
import { BASES } from './_soft3d-bases.mjs'
import { wholeIcon, isModName } from './_soft3d-mods.mjs'
import { fitD as pathD } from './_kawaii-fit.mjs'
import { prepare } from './_prepare.mjs'

const R_INK = 1.75, BAND = 4
const TUBE = 4.3, TUBE_MIN = 2.8, TUBE_INK = 1.25, SLASH = 3.95, BADGE_R = 3.95
const r2 = n => Math.round(n * 100) / 100
const v = ([role, hex]) => `var(--with-kawaii-${role}, ${hex})`
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const lenOf = P => { let s = 0; for (let k = 1; k < P.length; k++) s += D(P[k - 1], P[k]); return s }
const boxOf = P => { let a = 99, b = 99, c = -99, d = -99; for (const [x, y] of P) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y } return [a, b, c, d] }
const ringA = r => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1] } return a / 2 }
const dense = (P, closed, step = 0.2) => {
  const Q = closed ? [...P, P[0]] : P, out = [Q[0]]
  for (let q = 1; q < Q.length; q++) { const a = Q[q - 1], b = Q[q], n = Math.max(1, Math.ceil(D(a, b) / step)); for (let k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]) }
  return out
}
const signed = (rings, band = BAND) => { const d = distField(segsOf(rings.map(pts => ({ pts, closed: true }))), band), m = maskOf(rings); for (let k = 0; k < NN; k++) if (!m[k]) d[k] = -d[k]; return d }
const fMax = (a, b) => { if (!a) return b; if (!b) return a; const o = new Float32Array(NN); for (let k = 0; k < NN; k++) o[k] = Math.max(a[k], b[k]); return o }
// soft union: a joint between two tubes gets a small candy fillet
const tubeField = (lines, R) => { const d = distField(segsOf(lines), BAND); for (let k = 0; k < NN; k++) d[k] = R - d[k]; return d }
const minus = (a, b) => { if (!b) return a; const o = new Float32Array(NN); for (let k = 0; k < NN; k++) o[k] = Math.min(a[k], -b[k]); return o }
export const contourD = (f, tol = 0.04, minA = 0.3) => pathD(contours(f, 0).filter(r => Math.abs(ringA(r)) > minA), { tol, pre: 0.025 })

// ---- which base, drawn whole ------------------------------------------------
const FORCE = { 'bell-plus': 'bell', 'bell-minus': 'bell', 'bell-dot': 'bell', 'camera-plus': 'camera', 'clipboard-pen': 'clipboard', 'cloud-check': 'cloud',
  'cloud-cog': 'cloud', 'cloud-download': 'cloud', 'cloud-upload': 'cloud', 'cloud-lock': 'cloud', 'door-lock': 'door-closed', 'globe-lock': 'globe',
  'image-off': 'image', 'music-off': 'music-note', 'pin-off': 'pin', 'video-off': 'video-camera', 'video-plus': 'video-camera', 'star-off': 'star', 'users-plus': 'users',
  'users-x': 'users', 'banknote-arrow-up': 'banknote', 'smartphone-message': 'smartphone', 'monitor-smartphone': 'monitor-left',
  'monitor-speaker': 'monitor-left' }
for (const k of ['cog', 'search', 'pen', 'lock', 'clock', 'star', 'heart', 'key']) FORCE['user-' + k] = 'user-left'
const PLAIN_S = new Set(['volume-off', 'plug-zap', 'spell-check', 'text-sparkles', 'house-plus', 'screen-share-off', 'shopping-cart-x', 'list-minus', 'list-plus', 'list-x', 'git-branch-plus', 'git-pull-request-closed', 'phone-call', 'phone-forwarded', 'phone-incoming', 'phone-missed', 'phone-outgoing', 'server-crash', 'heart-plus'])
function baseOf(icon) {
  const name = String(icon.name || ''), f = FORCE[name], raw = f && (MORE_BASES[f] || BASES[f])
  if (!raw) return wholeIcon(icon).icon
  const b = prepare({ name: f, paths: raw.paths.map(([d, plate]) => ({ d, plate })), fills: raw.fills, cutouts: raw.cutouts })
  const S = icon.paths.filter(p => p.plate === 'S'), sb = boxOf(S.flatMap(p => p.subs.flatMap(s => s.pts)))
  // a padlock's shackle belongs to the badge, not to the base
  const extra = /lock$/.test(name) ? icon.paths.filter(p => p.plate === 'A' && p.subs[0] && (([a, , c, d]) => a > sb[0] - 0.5 && c < sb[2] + 0.5 && d < sb[1] + 1)(boxOf(p.subs[0].pts))) : []
  return { ...icon, __as: f, paths: [...b.paths.filter(p => p.plate !== 'S'), ...extra.map(p => ({ ...p, plate: 'S' })), ...S], fills: b.fills, cutouts: b.cutouts }
}

const rule = d => d.lastIndexOf('M') > 0 ? 'evenodd' : undefined // a shape with a hole
const cap = (x, lo, hi) => Math.max(lo, Math.min(hi, x))
// cut a centreline where field U (an upper part) covers it
function clip(line, U) {
  if (!U) return [line]
  const P = dense(line.pts, line.closed, 0.1), runs = []
  let cur = []
  let cutAny = false
  for (const p of P) { if (sample(U, p[0], p[1]) > 0) { cutAny = true; if (cur.length > 1) runs.push(cur); cur = [] } else cur.push(p) }
  if (!cutAny) return [line]
  if (cur.length > 1) runs.push(cur)
  // a closed ring that started mid-run: join last and first
  if (line.closed && runs.length > 1 && D(runs[0][0], P[0]) < 1e-6 && D(runs.at(-1).at(-1), P.at(-1)) < 1e-6) runs[0] = [...runs.pop(), ...runs[0].slice(1)]
  return runs.filter(r => lenOf(r) > 0.7).map(r => ({ ...line, pts: r, closed: false, cut: true }))
}

// variants of these carry their meaning in a glyph: a face beside it is clutter
const NO_FACE_FAMILY = /^(file|folder|phone|shield|message|user|users|monitor|bot|copy|mail|screen|chart|map-pin|git|list|text|smartphone|tablet|book|clipboard)-/
export let debug = null
export function draw(icon0) {
  const name = String(icon0.name || '')
  const tune = TUNE[name] || avatarTune(icon0) || {}
  const loader = icon0.category === 'loader'
  let icon = icon0
  if (tune.redraw) icon = prepare({ ...icon0, fills: [], cutouts: [], ...tune.redraw })
  else if (!PLAIN_S.has(name)) icon = baseOf(icon0)
  const colours = coloursOf(name, icon0.category)

  // ---- centrelines, chubby-filleted ------------------------------------------
  const subs = [], hide = new Set(tune.hide || [])
  for (const [pi, p] of icon.paths.entries()) {
    if (hide.has(pi)) continue
    let ss = []
    try { ss = parseSegs(p.d) } catch { ss = [] }
    // the body's own open outline (a bust, a page): closed like its fill, so its last side is drawn and rounded too
    if (ss.length === 1 && !ss[0].closed && ss[0].segs.length > 1 && (icon.fills || []).some(f => (f.d || f) === p.d + ' Z')) {
      const s = ss[0], a = s.segs.at(-1).b, b = s.segs[0].a
      if (D(a, b) > 0.05) s.segs.push({ t: 'L', a, b })
      s.closed = true
    }
    for (const s of ss) { s.plate = p.plate || 'K'; s.pi = pi; subs.push(s) }
  }
  // a slash drawn on another plate (zap-off) is still the modifier
  if (/-off$/.test(name) && !subs.some(s => s.plate === 'S')) for (const s of subs) if (!s.closed && s.segs.length === 1 && s.segs[0].t === 'L' && D(s.segs[0].a, s.segs[0].b) > 20) s.plate = 'S'
  const corners = fillet(subs, tune.round ?? R_INK, 0.85)
  snapEnds(subs, corners)
  const lines = subs.map(s => {
    if (s.dot) return { sub: s, plate: s.plate, pts: [s.dot], closed: false, len: 0 }
    const q = parsePath(writeSubs([s]))[0]
    if (!q) return null
    const l = { sub: s, plate: s.plate, pts: simplify(q.pts, 0.015, q.closed), closed: q.closed }
    if (l.pts.length < 2) return { sub: s, plate: s.plate, pts: [s.segs[0].a], closed: false, len: 0 }
    l.len = lenOf(l.closed ? [...l.pts, l.pts[0]] : l.pts)
    return l
  }).filter(Boolean)

  // ---- fills -----------------------------------------------------------------
  const fillRings = []
  const dAll = distField(segsOf(lines), BAND)
  if (tune.fills !== false) for (const f of icon.fills || []) {
    let ss = []
    try { ss = parseSegs(f.d || f) } catch { ss = [] }
    ss = ss.filter(s => s.closed || s.segs.length > 1)
    for (const s of ss) s.closed = true
    fillet(ss, tune.round ?? R_INK)
    const rings = parsePath(writeSubs(ss)).filter(s => s.pts.length > 2).map(s => simplify(s.pts, 0.02, true)).filter(r => r.length > 2)
    if (!rings.length || rings.every(r => { const b = boxOf(r); return Math.max(b[2] - b[0], b[3] - b[1]) < 3.3 })) continue
    let near = 0, all = 0
    for (const r of rings) for (const p of dense(r, true, 0.4)) { all++; if (sample(dAll, p[0], p[1]) < 1) near++ }
    if (tune.fills !== true && near / all < 0.42) continue   // a solid-style slab no outline holds
    fillRings.push(rings)
  }

  // ---- the modifier ----------------------------------------------------------
  const mod = !loader && !tune.noMod && (tune.redraw || ((icon.__as || isModName(name)) && !PLAIN_S.has(name)))
  const tops = []   // { field, tok, cls, node attrs, glyph lines }
  let U = null
  const modLines = mod ? lines.filter(l => l.plate === 'S') : []
  const baseLines = lines.filter(l => !modLines.includes(l))
  const bodyRingsAll = fillRings.filter(R => !R.every(r => modLines.length && r.every(p => modLines.some(l => l.pts.length > 1 && distToPolyline(p, l.pts, l.closed) < 0.5))))
  const topGlyph = [], topFace = []
  if (modLines.length) {
    const pts = modLines.flatMap(l => l.pts), bb = boxOf(pts), w = bb[2] - bb[0], h = bb[3] - bb[1]
    const c = [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2]
    const sdBody = bodyRingsAll.length ? bodyRingsAll.map(R => signed(R)).reduce(fMax) : null
    const inside = sdBody && dense(modLines[0].pts, modLines[0].closed).concat(...modLines.slice(1).map(l => dense(l.pts, l.closed))).every(p => sample(sdBody, p[0], p[1]) > 1.1)
    if (tune.redraw) {
      // drawn for kawaii: closed front shapes are objects of their own colour, open lines a tube (topTube) or their ink
      let k = 0
      for (const l of modLines.filter(l => l.closed && l.len > 3)) { const f = signed([l.pts]); tops.push({ field: f, tok: (tune.topTok || [])[k++] || 'sky', line: l }); U = fMax(U, f) }
      const open = modLines.filter(l => !l.closed || l.len <= 3)
      if (tune.topTube) { const f = tubeField(open, SLASH / 2 - TUBE_INK / 2); tops.push({ field: f, tok: tune.topTube }); U = fMax(U, f) } else topGlyph.push(...open)
    } else if (/(^|-)off$/.test(name) && modLines.length === 1 && modLines[0].len > 14) {
      const f = tubeField(modLines, SLASH / 2 - TUBE_INK / 2)
      tops.push({ field: f, tok: 'red' }); U = f
    } else if (/charging$/.test(name)) {
      const f = tubeField(modLines, SLASH / 2 - TUBE_INK / 2)
      tops.push({ field: f, tok: 'lemon' }); U = f
    } else if (inside && !icon.__as) {
      baseLines.push(...modLines)
    } else {
      const closed = modLines.filter(l => l.closed && l.len > 6)
      const lens = /search$/.test(name) && closed.length
      if (!closed.length || (closed.length === 1 && modLines.length > 1 && !lens && w < 9.5 && /plus|minus|check|x$/.test(name)) || /clock$/.test(name)) {
        const glyph = modLines.filter(l => !(l.closed && l.len > 6)), gb = boxOf(glyph.flatMap(l => l.pts))
        const only = glyph.length === 1 && glyph[0].len < 1.5
        const R = tune.badgeR || (name.startsWith('user') ? 3.7 : BADGE_R)
        const lim = R + TUBE_INK / 2 + 0.35
        const C = tune.badge || [cap(c[0], lim, 24 - lim), cap(c[1], lim, 24 - lim)]
        const f = new Float32Array(NN)
        for (let k = 0; k < NN; k++) f[k] = R - Math.hypot(gx(k % N) - C[0], gx((k - k % N) / N) - C[1])
        const say = /check/.test(name) ? 'mint' : /(-x|minus|missed)$/.test(name) ? 'pink' : /alert|warning/.test(name) ? 'lemon' : /plus/.test(name) ? 'sky' : /clock/.test(name) ? 'lemon' : 'lemon'
        tops.push({ field: f, tok: tune.badgeTok || (say === colours.list[0] ? 'lemon' : say), circle: [...C, R] }); U = f
        if (!only) {
          const ext = Math.max(gb[2] - gb[0], gb[3] - gb[1]) / 2 || 1, s = Math.min(1.15, (R - 2.05) / ext), g = [(gb[0] + gb[2]) / 2, (gb[1] + gb[3]) / 2]
          for (const l of glyph) topGlyph.push({ ...l, pts: l.pts.map(p => [C[0] + (p[0] - g[0]) * s, C[1] + (p[1] - g[1]) * s]) })
        }
      } else {
        // a small object: its closed shapes are its body, a lens gets a tube handle
        const f = signed(closed.map(l => l.pts))
        if (lens) {
          const hd = modLines.filter(l => !l.closed)
          if (hd.length) { const t = minus(tubeField(hd, 1.15), f); tops.push({ field: f, tok: 'sky' }, { field: t, tok: 'lemon' }); U = fMax(f, t) }
          else { tops.push({ field: f, tok: 'sky' }); U = f }
        } else {
          // even-odd holes stay open; the cover is the outer shape
          tops.push({ field: f, tok: tune.badgeTok || (/lock|key|star/.test(name) ? 'lemon' : /heart/.test(name) ? 'pink' : /pen/.test(name) ? 'peach' : 'lemon') })
          U = signed(closed.map(l => l.pts).filter(r => !closed.some(o => o.pts !== r && Math.abs(ringA(o.pts)) > Math.abs(ringA(r)) && sample(signed([o.pts]), r[0][0], r[0][1]) > 0)))
          for (const l of modLines) if (!closed.includes(l)) topGlyph.push(l)
        }
      }
    }
  }

  // ---- body cells ------------------------------------------------------------
  const painted = new Uint8Array(NN)
  let sd = null
  for (const R of bodyRingsAll) sd = fMax(sd, signed(R))
  if (sd) for (let k = 0; k < NN; k++) painted[k] = sd[k] > 0 ? 1 : 0
  // closed rings the fills leave out can be asked for: they are bodies too (tune.paint, or '+' in the colour list)
  if (colours.all || tune.paint) {
    for (const l of baseLines) if (l.closed && l.len > 8) { const s = signed([l.pts]); sd = fMax(sd, s); for (let k = 0; k < NN; k++) if (s[k] > 0) painted[k] = 1 }
  }
  // an enclosed area no fill claims (a page, a window pane) is pale paper, not a hole
  const paper = new Uint8Array(NN)
  if (sd && tune.hollow !== true) {
    const w = distField(segsOf(baseLines.filter(l => { const b = boxOf(l.pts); return l.len > 0 && !(l.closed && Math.max(b[2] - b[0], b[3] - b[1]) < 3.3) })), 2), open = new Uint8Array(NN)
    for (let k = 0; k < NN; k++) open[k] = w[k] > 0.25 && !painted[k] ? 1 : 0
    for (const c of components(open).comps) {
      if (c.cells.length * 0.04 < 3 || c.cells.some(k => k % N === 0 || k < N)) continue
      for (const k of c.cells) paper[k] = 1
    }
    let grow = []
    for (let k = 0; k < NN; k++) if (paper[k]) grow.push(k)
    for (let it = 0; it < 2; it++) { const nx = []; for (const k of grow) for (const q of [k - 1, k + 1, k - N, k + N]) if (!paper[q] && !painted[q] && w[q] < 0.6) { paper[q] = 1; nx.push(q) } grow = nx }
    for (let k = 0; k < NN; k++) if (paper[k]) painted[k] = 1
  }
  let bodyA = 0
  for (let k = 0; k < NN; k++) bodyA += painted[k]
  bodyA *= 0.04
  const hasBody = bodyA > 3

  // attach: which lines hold (or lie on) a body
  const dEdge = new Float32Array(NN).fill(9)
  if (sd) for (let k = 0; k < NN; k++) dEdge[k] = paper[k] ? -1 : -sd[k]   // > 0 outside
  const freeOf = l => { const P = dense(l.pts, l.closed); let c = 0; for (const p of P) if (sample(dEdge, p[0], p[1]) > 0.35) c++; return c / P.length }
  const beads = [], tubes = [], ink = [], solids = []
  for (const l of baseLines) {
    const [a, b, c, d] = boxOf(l.pts), size = Math.max(c - a, d - b)
    const free = freeOf(l)
    if (l.len < 0.8 || (l.closed && size < 3.3)) {
      const C = [(a + c) / 2, (b + d) / 2]
      const to = free > 0.5 && !tune.solidDots ? beads : solids, twin = to.find(o => D(o.c, C) < 0.3)
      if (twin) { twin.r = Math.max(twin.r, size / 2); continue }   // a ring and its centre are one bead
      to.push({ ...l, c: C, r: size / 2 })
      continue
    }
    if (free > (hasBody ? 0.82 : 0.6) && tune.tubes !== false && (!l.closed || !hasBody)) { tubes.push(l); continue }
    ink.push(l)
  }
  // tube width: as plump as the spacing between the strokes allows
  const canTube = tubes.length > 0
  let T = 0
  if (canTube) {
    const S = [...tubes, ...beads.map(b => ({ pts: [b.c], closed: false }))].map(l => ({ pts: l.pts, closed: l.closed }))
    const sp = spacings(S).sort((p, q) => p - q), g = sp.length > 10 ? sp[Math.max(10, Math.floor(sp.length * 0.1))] : 9
    T = tune.tube || Math.min(hasBody ? 3.7 : TUBE, g - 0.7)
    if (T < TUBE_MIN || (hasBody && tubes.every(l => l.len < 4.2))) T = 0
  }
  if (!T) { ink.push(...tubes.splice(0)) }

  // ---- outline weight ----------------------------------------------------------
  const W = tune.ink || (ink.length + solids.length || hasBody ? inkWeight([...ink, ...solids.map(s => ({ pts: [s.c], closed: false }))], hasBody ? { mask: painted } : null, distField(segsOf(ink.length ? ink : baseLines), BAND)).w : 1.6)
  const wI = hasBody ? W : (!T ? Math.max(W, 1.9) : TUBE_INK)
  const wT = cap((T - 1.25) / 2, 0.95, TUBE_INK)
  const half = wI / 2

  // the drawing never leaves the canvas: a tube is wider than the skeleton stroke
  // (tubes are pulled in towards the centre)
  if (T && !hasBody) {
    let m = 0
    for (const l of tubes) for (const p of l.pts) m = Math.max(m, Math.abs(p[0] - 12), Math.abs(p[1] - 12))
    const s = Math.min(1, (11.65 - T / 2) / m)
    if (s < 1) for (const l of [...tubes, ...beads]) { l.pts = l.pts.map(p => [12 + (p[0] - 12) * s, 12 + (p[1] - 12) * s]); if (l.c) l.c = [12 + (l.c[0] - 12) * s, 12 + (l.c[1] - 12) * s] }
  }

  const out = []
  const split = new Set(lines.map(l => l.plate)).size > 1
  const cls = P => split ? { class: 'wm-' + P.toLowerCase() } : {}
  const inkAttr = w => ({ 'stroke-width': r2(w) })

  // cells: painted area cut by ink, cut by the parts above
  const inkCut = []
  for (const l of ink) inkCut.push(...clip(l, U))
  const wall = distField(segsOf([...ink]), 2)
  const cellMask = new Uint8Array(NN)
  for (let k = 0; k < NN; k++) cellMask[k] = painted[k] && !(U && U[k] > 0) && wall[k] > 0.22 ? 1 : 0
  const group = new Int8Array(NN).fill(-1)
  let cellsInfo = []
  const cutNodes = []
  if (hasBody) {
    const { lab, comps } = components(cellMask)
    // rank by the whole cell (before a badge covers it): colours do not depend on the modifier
    const info = comps.map((c, i) => {
      let vis = 0, sx = 0, sy = 0, pp = 0
      for (const k of c.cells) { pp += paper[k]; if (wall[k] > half + 0.05) vis++; sx += gx(k % N); sy += gx((k - k % N) / N) }
      return { i, paper: pp > c.cells.length * 0.6, a: c.cells.length * 0.04, vis: vis * 0.04, x: sx / c.cells.length, y: sy / c.cells.length }
    }).filter(c => c.vis > 0.12)
    info.sort((p, q) => q.a - p.a || p.y - q.y || p.x - q.x)
    let rank = -1, last = 1e9
    for (const c of info) { if (c.paper && !colours.all) { c.rank = -1; continue } if (!(c.a > last * 0.93 && c.a <= last * 1.001) || rank < 0) rank++; last = c.a; c.rank = rank }
    // two halves cut by a slash are one cell again
    if (icon.__as && tops.length && /off$/.test(name)) { const A = info.filter(c => c.a > info[0].a * 0.3 && c.rank >= 0); for (const c of A) c.rank = 0; let q = 0; for (const c of info) if (!A.includes(c) && c.rank >= 0) c.rank = ++q }
    cellsInfo = info
    const rankOf = new Map(info.map(c => [c.i, c.rank < 0 ? WHITE : colours.pick(c.rank)]))
    const front = []
    for (let k = 0; k < NN; k++) if (lab[k] >= 0 && rankOf.has(lab[k])) { group[k] = rankOf.get(lab[k]); front.push(k) }
    // grow the cells over the walls, inside the painted area
    let cur = front
    for (let it = 0; it < 6 && cur.length; it++) {
      const nx = []
      for (const k of cur) for (const q of [k - 1, k + 1, k - N, k + N]) if (q >= 0 && q < NN && group[q] < 0 && painted[q] && !(U && U[q] > 0)) { group[q] = group[k]; nx.push(q) }
      cur = nx
    }
    // cut-out panels (a screen, a label) take the panel colour
    const hideCuts = new Set(tune.hideCuts || [])
    let panel = null
    if (tune.panels !== false && !tune.redraw) for (const [ci, c] of (icon.cutouts || []).entries()) {
      if (hideCuts.has(ci)) continue
      const rings = c.subs.filter(s => s.closed && s.pts.length > 2).map(s => simplify(s.pts, 0.02, true)).filter(r => { const b = boxOf(r); return r.length > 2 && Math.max(b[2] - b[0], b[3] - b[1]) > 3.7 })
      if (!rings.length) continue
      const f = signed(rings)
      let vis = 0
      for (let k = 0; k < NN; k++) if (f[k] > 0 && painted[k] && wall[k] > half + 0.12) vis++
      if (vis * 0.04 < 2.6) continue
      panel = fMax(panel, f)
    }
    const G = new Map()
    for (let k = 0; k < NN; k++) if (group[k] >= 0) G.set(group[k], (G.get(group[k]) || 0) + 1)
    for (const g of [...G.keys()].sort((a, b) => a - b)) {
      // the cell as a soft field: a box blur of its mask; its edge runs under the ink line
      const f = new Float32Array(NN)
      for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
        const k = j * N + i
        let s = 0
        for (const q of [k - N - 1, k - N, k - N + 1, k - 1, k, k + 1, k + N - 1, k + N, k + N + 1]) s += group[q] === g ? 1 : 0
        f[k] = s / 9 - 0.5
      }
      const F = panel ? minus(f, panel) : f
      const d = pathD(contours(F, 0).filter(r => Math.abs(ringA(r)) > 0.4), { tol: panel ? 0.05 : 0.14, pre: panel ? 0.03 : 0.1 })
      if (d) out.push(['path', { d, ...paint(g), 'fill-rule': rule(d), stroke: 'none' }])
    }
    if (panel) {
      const p = U ? minus(panel, U) : panel, q = new Float32Array(NN)
      for (let k = 0; k < NN; k++) q[k] = Math.min(p[k], sd[k] + 0.05)
      const d = contourD(q)
      if (d) out.push(['path', { d, ...paint(colours.pick(1)), 'fill-rule': rule(d), stroke: 'none' }])
    }
    // an edge no line holds gets one: closed, never leaking
    const dInk = distField(segsOf([...ink, ...tubes]), 2)
    const isBoundary = (x, y) => Math.abs(sample(sd, x, y)) < 0.3
    for (const R of bodyRingsAll) for (const r of R) {
      const P = dense(r, true, 0.1), open = P.map(p => sample(dInk, p[0], p[1]) > 0.42 && isBoundary(p[0], p[1]))
      if (!open.includes(true)) continue
      const n = P.length - 1, st = open.indexOf(false), S = st < 0 ? 0 : st
      let run = []
      const flush = () => { if (lenOf(run) > 0.9) cutNodes.push(...clip({ pts: run, closed: false, plate: 'K', cut: true }, U).map(l => ({ ...l, cut: true }))); run = [] }
      for (let q = 0; q <= n; q++) { const k = (S + q) % n; if (open[k]) { if (!run.length && q) run.push(P[(k - 1 + n) % n]); run.push(P[k]) } else if (run.length) { run.push(P[k]); flush() } }
      flush()
    }
  }

  // ---- tubes and beads: behind the body, never over it --------------------------
  const cover = hasBody ? fMax(sd, U) : U
  const tubeTok = colours.tubeTok ?? colours.pick(hasBody ? 1 : 0)
  const outline = w => ({ stroke: 'currentColor', 'stroke-width': r2(w) })
  let tubeF = null
  if (T) {
    const R = (T - wT) / 2
    // plates that touch are one piece of candy; a plate that stands apart keeps its own node (motion)
    const by = new Map()
    for (const l of tubes) { if (!by.has(l.plate)) by.set(l.plate, []); by.get(l.plate).push(l) }
    let groups = [...by].map(([P, ls]) => ({ P, ls }))
    const touch = (A, B) => { const f = distField(segsOf(A), 3); return B.some(l => dense(l.pts, l.closed, 0.4).some(p => sample(f, p[0], p[1]) < T - 0.1)) }
    for (let a = 0; a < groups.length; a++) for (let b = groups.length - 1; b > a; b--) if (touch(groups[a].ls, groups[b].ls)) { groups[a].ls.push(...groups[b].ls); groups.splice(b, 1); b = groups.length }
    groups.forEach((g, gi_) => {
      const f0 = tubeField(g.ls, R)
      tubeF = fMax(tubeF, f0)
      const f = minus(f0, cover), d = contourD(f, 0.045)
      const tok = hasBody ? tubeTok : colours.pick(gi_)
      if (d) out.push(['path', { d, ...paint(tok), 'fill-rule': rule(d), ...inkAttr(wT), ...cls(g.P) }])
      // the shine rides along the lit side of the longest stroke
      if (gi_ < 3) { const s = tubeShine(g.ls, R - wT / 2, f, wT / 2); if (s) out.push(s) }
    })
  }
  if (beads.length) {
    let dMin = 9
    for (let a = 0; a < beads.length; a++) for (let b = a + 1; b < beads.length; b++) dMin = Math.min(dMin, D(beads[a].c, beads[b].c))
    const dOther = distField(segsOf([...tubes, ...ink]), BAND)
    const tubeH = T ? T / 2 : half
    const d = { K: '', A: '', S: '' }, sol = { K: '', A: '', S: '' }
    let sh = ''
    for (const b of beads) {
      const room = Math.min(dMin / 2 - 0.15, sample(dOther, b.c[0], b.c[1]) - ((ink.length || T) ? tubeH + 0.45 : 0), hasBody ? sample(dEdge, b.c[0], b.c[1]) - half - 0.45 : 9, b.c[0] - 0.35, 23.65 - b.c[0], b.c[1] - 0.35, 23.65 - b.c[1])
      const R = Math.min(room, hasBody ? Math.max(1.75, b.r + half) : 2.55)
      if (U && sample(U, b.c[0], b.c[1]) > -0.5) continue
      if (R >= 1.4) {
        const w = Math.min(wI, 1.25, R - 0.6), r = R - w / 2
        d[b.plate] += ellipseD(b.c[0], b.c[1], r2(r), r2(r)); beads.w = w
        if (r > 1.4) sh += 'M' + r2(b.c[0] - r * 0.38) + ' ' + r2(b.c[1] - r * 0.38) + 'h0'
      } else { const r = r2(cap(Math.max(R, b.r + 0.3), 0.75, 1.5)); sol[b.plate] += ellipseD(b.c[0], b.c[1], r, r) }
    }
    const tok = hasBody ? tubeTok : colours.pick(T ? 1 : 0)
    for (const P of ['K', 'A', 'S']) {
      if (d[P]) out.push(['path', { d: d[P], ...paint(tok), ...inkAttr(beads.w), ...cls(P) }])
      if (sol[P]) out.push(['path', { d: sol[P], fill: 'currentColor', stroke: 'none', ...cls(P) }])
    }
    if (sh) out.push(['path', { d: sh, stroke: v(SHINE), 'stroke-width': 0.7, 'stroke-opacity': 0.9, class: 'wm-shine' }])
  }

  // ---- clearance inside the visible body: face and shine ------------------------
  let C = null, faceInfo = null
  if (hasBody) {
    const all = [...inkCut, ...cutNodes, ...solids.map(s => ({ pts: [s.c], closed: false }))]
    const dI = distField(segsOf(all), BAND)
    C = new Float32Array(NN)
    for (let k = 0; k < NN; k++) C[k] = painted[k] && !(U && U[k] > 0) ? Math.min(dI[k] - half, paper[k] ? (tune.face ? 9 : 0.9) : sd[k] - half + 0.4, U ? -U[k] : 9) : -0.5
    const want = tune.face !== false && !loader && (tune.face || (!NO_FACE.test(name) && !NO_FACE_FAMILY.test(name) && !mod && colours.face))
    if (want) {
      const tf = typeof tune.face === 'object' ? tune.face : {}
      if (tf.x !== undefined && tf.y !== undefined) faceInfo = { x: tf.x, y: tf.y, s: tf.s || 0.85, blush: tf.blush !== false }
      else {
        faceInfo = placeFace(C, { sMax: Math.min(1.15, tf.s || 9), sMin: tf.sMin || 0.84, near: tf.near })
        if (faceInfo && !faceInfo.blush && !tune.face) faceInfo = null
        if (faceInfo) { faceInfo.x += tf.dx || 0; faceInfo.y += tf.dy || 0 }
        // a face squeezed against a detail inside the body is clutter
        if (faceInfo && !tune.face) {
          const m = faceInfo
          const inner = all.some(l => dense(l.pts, l.closed, 0.4).some(p => sample(sd, p[0], p[1]) > 1.2 && Math.abs(p[0] - m.x) < 5 * m.s && Math.abs(p[1] - m.y) < 2.5 * m.s + 0.6))
          if (inner) faceInfo = null
        }
      }
    }
  }
  if (faceInfo && faceInfo.blush && tune.blush !== false) out.push(['path', { d: cheeksD(faceInfo), fill: v(BLUSH), 'fill-opacity': BLUSH_OPACITY, stroke: 'none' }])
  else if (tune.cheeks) out.push(['path', { d: tune.cheeks.map(([x, y]) => ellipseD(x, y, 1.15, 0.7)).join(''), fill: v(BLUSH), 'fill-opacity': BLUSH_OPACITY, stroke: 'none' }])
  if (C && tune.shine !== false) { try { const d = shineOf(C, faceInfo); if (d) out.push(['path', { d, stroke: v(SHINE), 'stroke-width': 0.75, 'stroke-opacity': 0.9, class: 'wm-shine' }]) } catch { /* optional */ } }

  // ---- ink -------------------------------------------------------------------
  const byPlate = { K: '', A: '', S: '' }
  for (const l of inkCut) byPlate[l.plate] += l.cut ? pathD([l.pts], { closed: false, tol: 0.03, pre: 0.02 }) : writeSubs([l.sub])
  for (const l of cutNodes) byPlate.K += pathD([l.pts], { closed: false, tol: 0.04, pre: 0.02 })
  for (const P of ['K', 'A', 'S']) if (byPlate[P]) out.push(['path', { d: byPlate[P], ...inkAttr(wI), ...cls(P) }])
  const dots = { K: '', A: '', S: '' }
  for (const s of solids) { if (U && sample(U, s.c[0], s.c[1]) > -0.6) continue; const r = r2(Math.max(0.85, s.r > 1.2 ? s.r + 0.2 : s.r + half * 0.75)); dots[s.plate] += ellipseD(s.c[0], s.c[1], r, r) }
  for (const P of ['K', 'A', 'S']) if (dots[P]) out.push(['path', { d: dots[P], fill: 'currentColor', stroke: 'none', ...cls(P) }])

  // ---- the modifier on top -----------------------------------------------------
  const wM = Math.min(TUBE_INK, wI)
  for (const t of tops) {
    const d = t.circle ? ellipseD(t.circle[0], t.circle[1], t.circle[2], t.circle[2]) : t.line ? writeSubs([t.line.sub]) : contourD(t.field, 0.045)
    if (d) out.push(['path', { d, ...paint(t.tok), 'fill-rule': rule(d), ...inkAttr(tune.redraw ? wI : wM), class: 'wm-s' }])
  }
  if (topGlyph.length) {
    const d = topGlyph.filter(l => l.pts.length > 1 && l.len > 0.8).map(l => pathD([l.pts], { closed: l.closed, tol: 0.03 })).join('')
      + topGlyph.filter(l => l.pts.length < 2 || l.len <= 0.8).map(l => `M${r2(l.pts[0][0])} ${r2(l.pts[0][1])}h0`).join('')
    out.push(['path', { d, 'stroke-width': tops[0] && tops[0].circle ? 1.4 : r2(wM), class: 'wm-s' }])
  }

  if (faceInfo) {
    const f = drawFace(faceInfo, tune.expr || colours.expr), fi = 'var(--with-kawaii-face, currentColor)'
    if (f.fill) out.push(['path', { d: f.fill, fill: fi, stroke: 'none' }])
    if (f.stroke) out.push(['path', { d: f.stroke, stroke: fi, 'stroke-width': r2(f.lw) }])
    if (f.shine) out.push(['path', { d: f.shine, fill: v(SHINE), stroke: 'none', class: 'wm-shine' }])
  }
  // a heart or a sparkle only where it is part of the idea: tune.deco [[kind, x, y, size], ...]
  for (const [kind, x, y, z] of tune.deco || []) out.push(['path', { d: kind === 'heart' ? heartD(x, y, z) : sparkleD(x, y, z), fill: v(kind === 'heart' ? ACCENT : SPARKLE), stroke: 'none', class: 'wm-deco' }])
  debug = { name, W, T, hasBody, cells: cellsInfo.map(c => [r2(c.a), c.rank, r2(c.x), r2(c.y)]), face: faceInfo, tubes: tubes.length, beads: beads.length }
  return out
}

// a short white stroke along the lit side of the tube's longest straight-ish stretch
function tubeShine(ls, core, field, half) {
  let best = null
  for (const l of ls) {
    if (l.pts.length < 2) continue
    const P = dense(l.pts, l.closed, 0.2), n = P.length, want = cap(Math.round(l.len * 0.32 / 0.2), 5, 16)
    if (n < want + 6) continue
    for (let i = 3; i + want < n - 2; i += 2) {
      const pts = []
      let score = 0, ok = true
      for (let k = 0; k <= want && ok; k++) {
        const a = P[Math.max(0, i + k - 2)], b = P[Math.min(n - 1, i + k + 2)], q = P[i + k]
        const L = D(a, b) || 1, tx = (b[0] - a[0]) / L, ty = (b[1] - a[1]) / L
        let nx = -ty, ny = tx
        if (nx * -0.6 + ny * -0.8 < 0) { nx = -nx; ny = -ny }
        const o = core * 0.42, p = [q[0] + nx * o, q[1] + ny * o]
        const clear = sample(field, p[0], p[1]) - half
        if (clear < 0.22 || clear > core * 0.9) ok = false
        score += nx * -0.6 + ny * -0.8
        pts.push(p)
      }
      if (!ok) continue
      const s = score / want + want * 0.03 - (P[i][0] + P[i][1]) * 0.004
      if (!best || s > best.s) best = { s, pts }
    }
  }
  if (!best) return null
  return ['path', { d: pathD([simplify(best.pts, 0.04)], { closed: false, tol: 0.05 }), stroke: v(SHINE), 'stroke-width': r2(cap(core * 0.62, 0.4, 0.65)), 'stroke-opacity': 0.9, class: 'wm-shine' }]
}
export { tubeShine }

import { shine as shineOf } from './_kawaii-core.mjs'
