// Shared drawing helper for hand-drawn Brutal icons: a painter's stack of flat parts, each ringed in ink, assembled exactly
// like forge/styles/brutal.mjs (paper halo, one hard shadow, one ink silhouette, flat colours). Geometry is signed distance
// fields (_brutal-field.mjs), so every join, overlap and offset is exact. No defs, no strokes.
//
//   draw('RGW', [ part, part, ... ], { w, at, hex, roles })   letters = colour roles in order (HEX below); w the pen;
//                                                at: [scale, dx, dy] fits the drawing; hex / roles: a letter's own colour or role
//   part  { s: shape, c: 'R' }                   a solid part, ringed in ink, painted over the parts before it
//         { t: shape, w: 3, c: 'R' }             a tube: open lines w wide (ink included); s and t together are one part
//         { s | t, c, in: true }                 a patch on the last solid part, clipped to it (a stripe, a panel)
//         { ..., bare: true }                    colour without an ink ring (a shine, a dot), clipped to the drawing
//         { i: shape, w: 1 }                     an ink line on top; { i, dot: r } ink dots at the points; out: true joins the silhouette
//         g: 'a' | 's'                           a loose part of its own (wm-a / wm-s) with its own halo and shadow; flat: true drops the shadow
// Shapes are arrays of { p: points, z: closed }.
import { parsePath } from '../kernel/geom.mjs'
import * as F from './_brutal-field.mjs'
import { K, loopsD, trace } from './_brutal-core.mjs'

const HEX = {
  Y: '#FFD23F', P: '#FF6BA8', B: '#4D7CFE', G: '#3DDC97', O: '#FF8A3D', R: '#FF4D4D', V: '#9B6BFF', T: '#5CC8FF',
  N: '#C98A52', K: '#C4CAD6', W: '#FFFDF5', C: '#FFE9B8', F: '#FFC79E', D: '#8A5532', E: '#1FA971', S: '#F7D7C0', M: '#5A4E66', H: '#D9A441',
}
const ROLES = ['c1', 'c2', 'c3', 'accent', 'c4', 'tint']
const M = 1.6 // reach of the distance fields

// --- shapes
export const P = d => parsePath(d, 0.15).filter(s => s.pts.length).map(s => ({ p: s.pts, z: !!s.closed }))
const arc = (x, y, rx, ry, n = 72) => Array.from({ length: n }, (_, k) => [x + rx * Math.cos(k / n * 2 * Math.PI), y + ry * Math.sin(k / n * 2 * Math.PI)])
const map = (s, f) => s.map(o => ({ ...o, p: o.p.map(f) }))
export const mv = (s, dx, dy) => map(s, p => [p[0] + dx, p[1] + dy])
export const rot = (s, a, x = 12, y = 12) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return map(s, p => [x + (p[0] - x) * c - (p[1] - y) * n, y + (p[0] - x) * n + (p[1] - y) * c]) }
export const sc = (s, kx, ky = kx, x = 12, y = 12) => map(s, p => [x + (p[0] - x) * kx, y + (p[1] - y) * ky])
export const flip = (s, x = 12) => map(s, p => [2 * x - p[0], p[1]])
export const both = (s, x = 12) => [...s, ...flip(s, x)]
export const spin = (s, n, x = 12, y = 12, a0 = 0) => Array.from({ length: n }, (_, k) => rot(s, a0 + 360 * k / n, x, y)).flat()
export const C = (x, y, r) => [{ p: arc(x, y, r, r), z: true }]
export const E = (x, y, rx, ry, a = 0) => rot([{ p: arc(x, y, rx, ry), z: true }], a, x, y)
export const R = (x, y, w, h, r = 0) => {
  if (!r) return P(`M${x} ${y}H${x + w}V${y + h}H${x}Z`)
  const p = []
  for (const [cx, cy, a] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]])
    for (let k = 0; k <= 12; k++) { const t = (a + k * 7.5) * Math.PI / 180; p.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]) }
  return [{ p, z: true }]
}
// a smooth curve through points (Catmull-Rom); z closes it
export function sm(pts, z = true) {
  const n = pts.length, at = i => z ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))], p = []
  for (let i = 0; i < (z ? n : n - 1); i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    for (let k = 0; k < 14; k++) {
      const t = k / 14, u = t * t, v = u * t
      p.push([0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * v)))
    }
  }
  if (!z) p.push(pts[n - 1])
  return [{ p, z }]
}
export const star = (x, y, ro, ri, n = 5, a = -90) => [{ p: Array.from({ length: 2 * n }, (_, k) => { const t = (a + 180 * k / n) * Math.PI / 180, r = k % 2 ? ri : ro; return [x + r * Math.cos(t), y + r * Math.sin(t)] }), z: true }]
// a scalloped disc: n bumps
export const scallop = (x, y, r, b, n, a = 0) => [{ p: Array.from({ length: 180 }, (_, k) => { const t = k / 90 * Math.PI, q = r + b * (Math.abs(Math.cos((t * n) / 2 + a)) * 2 - 1); return [x + q * Math.cos(t), y + q * Math.sin(t)] }), z: true }]
export const heart = (x, y, w) => { const k = w / 10; return mv(sc(P('M0 8.6C-3 6.4 -5 4.2 -5 1.9C-5 .1 -3.8 -1 -2.5 -1C-1.3 -1 -.4 -.3 0 .7C.4 -.3 1.3 -1 2.5 -1C3.8 -1 5 .1 5 1.9C5 4.2 3 6.4 0 8.6Z'), k, k, 0, 3.8), x, y - 3.8) }
// the union of several shapes, drawn as one part (without join, overlapping rings cut holes in each other)
export const join = (...s) => s.flat().map(o => ({ ...o, u: true }))

// --- fields
let AT = [1, 0, 0] // the current drawing's opt.at, set at the start of every draw
const sh = s => s.map(o => ({ ...o, p: o.p.map(q => [12 + (q[0] - 12) * AT[0] + AT[1] + K.SHIFT, 12 + (q[1] - 12) * AT[0] + AT[2] + K.SHIFT]) }))
function solid(s) {
  const all = sh(s), whole = all.filter(o => !o.u)
  let f = whole.length ? F.region(whole.map(o => o.p), M) : null
  for (const o of all) if (o.u) { const g = F.region([o.p], M); f = f ? F.union(f, g) : g }
  return f
}
const tube = (s, w) => F.strokes(sh(s).map(o => ({ pts: o.p, closed: o.z })), w, M)
const grow = (f, d) => F.offset(F.copy(f), -d)
function halo(sil, off) {
  const s = Math.round(off / F.H), H = F.union(F.copy(sil), F.shift(sil, s, s))
  return F.offset(F.redistance(H, F.trace(H, 0.03, 0.1), 1.2), -0.5)
}

export function draw(letters, parts, opt = {}) {
  const W = opt.w || 1.35, order = new Map()
  AT = opt.at || [1, 0, 0]
  const extra = opt.hex || {}
  for (const l of letters) if (!order.has(l)) order.set(l, l === 'W' && order.size ? 'shine' : ROLES[[...order.values()].filter(r => r !== 'shine').length] || 'shadow')
  for (const l in opt.roles || {}) order.set(l, opt.roles[l])
  const INK = 'var(--with-brutal-ink, #16130F)', PAPER = 'var(--with-brutal-shine, #FFFDF5)'
  const col = l => l === 'ink' ? INK : l === 'W' && !order.has(l) ? PAPER : `var(--with-brutal-${order.get(l) || 'shine'}, ${extra[l] || HEX[l]})`
  const nodes = []
  const put = (Fd, fill, tol, min, cls, off = 0) => { const d = Fd && loopsD(trace(Fd, tol, min), 2, off, off); if (d) nodes.push(['path', { d, fill, 'fill-rule': 'evenodd', ...(cls ? { class: cls } : {}) }]) }
  const groups = ['', 'a', 's'].map(g => {
    const mine = parts.filter(q => (q.g || '') === g)
    if (!mine.length) return null
    let sil = null, body = null
    const vis = []
    const cut = f => { for (const v of vis) F.subtract(v.f, f) }
    for (const q of mine) {
      const w = q.o ?? W
      if (q.i) {
        const f = q.dot ? F.strokes(sh(q.i).flatMap(o => o.p.map(p => ({ pts: [p], closed: false }))), 2 * q.dot, M) : q.fill ? solid(q.i) : tube(q.i, q.w || W * 0.85)
        cut(f)
        if (q.out) sil = sil ? F.union(sil, f) : F.copy(f)
        continue
      }
      let f = q.t ? F.offset(tube(q.t, q.w || 3), q.bare ? 0 : w / 2) : null
      if (q.s) f = f ? F.union(f, solid(q.s)) : solid(q.s)
      if (q.bare) { if (sil && !q.free) F.intersect(f, grow(sil, -0.3)); if (q.in && body) F.intersect(f, grow(body, -w / 2)); cut(f); vis.push({ c: q.c, f }); continue }
      if (q.in) {
        const g2 = grow(f, w / 2)
        F.intersect(g2, body); cut(g2)
        const v = grow(f, -w / 2); F.intersect(v, grow(body, -(q.edge ?? w / 2))); vis.push({ c: q.c, f: v })
        continue
      }
      const o = grow(f, w / 2)
      cut(o); sil = sil ? F.union(sil, o) : F.copy(o); body = f
      vis.push({ c: q.c, f: grow(f, -w / 2) })
    }
    return { g, sil, vis, off: mine.some(q => q.flat) ? 0 : g ? K.BOFF : K.OFF }
  }).filter(Boolean)
  let all = null
  for (const G of groups) { const h = halo(G.sil, G.off); all = all ? F.union(all, h) : h }
  put(all, PAPER, 0.09, 0.3, 'wm-shadow')
  for (const G of groups) {
    const cls = G.g ? 'wm-' + G.g : ''
    if (G.off) put(F.sweep(G.sil, G.off), INK, K.TOL, 0.15, cls || 'wm-shadow')
    put(G.sil, INK, K.TOL, 0.15, cls)
    // same colour, one path: overlapping parts were cut from each other already
    const by = new Map()
    for (const v of G.vis) by.has(v.c) ? F.union(by.get(v.c), v.f) : by.set(v.c, v.f)
    for (const [c, f] of by) put(f, col(c), K.TOL, 0.06, cls)
  }
  return nodes
}
