// Shared composer of hand-drawn brutal icons: painter's-order parts -> paper halo, hard shadow, ink silhouette, flat colours
// (the assembly of forge/styles/brutal.mjs). A part's edge is the centre of its ink outline, as in the generated icons.
import { parsePath } from '../kernel/geom.mjs'
import * as R from './_brutal-field.mjs'
import { loopsD, K } from './_brutal-core.mjs'
import { HEX } from './brutal.mjs'

// extra shades: D deep green, M brown, Z slate, L pale sky, A lime, U navy, Q crimson
const COL = { ...HEX, D: '#1E9E6A', M: '#8F5B32', Z: '#8C94A6', L: '#BFE6FF', A: '#B6F25C', U: '#2F55D4', Q: '#C92F3C' }
const ROLES = ['c1', 'c2', 'c3', 'accent', 'c4', 'tint']
const FAR = 1.6
const INK = 'var(--with-brutal-ink, #16130F)'

// shapes (path data)
const n = v => Math.round(v * 1000) / 1000
export const ci = (x, y, r) => el(x, y, r, r)
export const el = (x, y, a, b) => `M${n(x - a)} ${n(y)} A${a} ${b} 0 1 1 ${n(x + a)} ${n(y)} A${a} ${b} 0 1 1 ${n(x - a)} ${n(y)} Z`
export const rr = (x, y, w, h, r = 1) => `M${n(x + r)} ${n(y)} H${n(x + w - r)} A${r} ${r} 0 0 1 ${n(x + w)} ${n(y + r)} V${n(y + h - r)} A${r} ${r} 0 0 1 ${n(x + w - r)} ${n(y + h)} H${n(x + r)} A${r} ${r} 0 0 1 ${n(x)} ${n(y + h - r)} V${n(y + r)} A${r} ${r} 0 0 1 ${n(x + r)} ${n(y)} Z`
// polygon with corners rounded by quadratic curves of reach r: 'x,y x,y'
export function pg(s, r = 0.6) {
  const P = s.trim().split(/\s+/).map(q => q.split(',').map(Number)), m = P.length
  const to = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.min(r, l * 0.48) / l; return `${n(a[0] + (b[0] - a[0]) * k)} ${n(a[1] + (b[1] - a[1]) * k)}` }
  return P.map((p, i) => `${i ? 'L' : 'M'}${to(p, P[(i + m - 1) % m])} Q${p[0]} ${p[1]} ${to(p, P[(i + 1) % m])}`).join(' ') + ' Z'
}
export const dot = (x, y) => `M${x} ${y} h0.02`
export const heart = (x, y, s) => `M${x} ${n(y + s)} C${n(x - s * 0.7)} ${n(y + s * 0.45)} ${n(x - s)} ${n(y + s * 0.05)} ${n(x - s)} ${n(y - s * 0.35)} A${n(s * 0.52)} ${n(s * 0.52)} 0 0 1 ${x} ${n(y - s * 0.45)} A${n(s * 0.52)} ${n(s * 0.52)} 0 0 1 ${n(x + s)} ${n(y - s * 0.35)} C${n(x + s)} ${n(y + s * 0.05)} ${n(x + s * 0.7)} ${n(y + s * 0.45)} ${x} ${n(y + s)} Z`
export const drop = (x, y, s) => `M${x} ${n(y - s * 1.35)} C${n(x + s * 0.5)} ${n(y - s * 0.6)} ${n(x + s)} ${n(y - s * 0.2)} ${n(x + s)} ${n(y + s * 0.35)} A${s} ${s} 0 0 1 ${n(x - s)} ${n(y + s * 0.35)} C${n(x - s)} ${n(y - s * 0.2)} ${n(x - s * 0.5)} ${n(y - s * 0.6)} ${x} ${n(y - s * 1.35)} Z`
export function gear(x, y, ro, ri, k = 8) {
  const q = []
  for (let i = 0; i < k; i++) for (const [a, r] of [[-0.3, ri], [-0.2, ro], [0.2, ro], [0.3, ri]]) { const t = (i + a) / k * 2 * Math.PI - Math.PI / 2; q.push(n(x + Math.cos(t) * r) + ',' + n(y + Math.sin(t) * r)) }
  return pg(q.join(' '), 0.25)
}

// parts. d = path data, or a list of path data and [path, tube width] that are merged into one shape
export const P = (c, d, o = {}) => ({ k: 'P', c, d, ...o })        // outlined body (in: 1 clips it to the body before)
export const T = (c, d, t = 3, o = {}) => ({ k: 'P', c, d: [[d, t]], ...o }) // outlined tube, t = width between ink centres
export const L = (d, w = 1.1, o = {}) => ({ k: 'L', d: [[d, w]], ...o })     // ink line
export const I = (d, o = {}) => ({ k: 'L', d, ...o })              // ink area
export const F = (c, d, o = {}) => ({ k: 'F', c, d, ...o })        // flat colour inside the last body
export const S = (...parts) => ({ k: 'S', parts })                 // a moving part or modifier stuck on top with its own shadow
const GLYPH = {
  check: s => `M${-s} ${0.05 * s} L${-0.25 * s} ${0.75 * s} L${s} ${-0.7 * s}`, plus: s => `M0 ${-s} V${s} M${-s} 0 H${s}`,
  x: s => `M${-0.75 * s} ${-0.75 * s} L${0.75 * s} ${0.75 * s} M${0.75 * s} ${-0.75 * s} L${-0.75 * s} ${0.75 * s}`,
  up: s => `M0 ${s} V${-s} M${-0.85 * s} ${-0.15 * s} L0 ${-s} L${0.85 * s} ${-0.15 * s}`,
}
export const badge = (g, x, y, r = 4, c = 'G') => S(P(c, ci(x, y, r)), L(GLYPH[g](r * 0.48), 1.25, { mv: [x, y] }))
export const slash = () => S(T('R', 'M3.2 3.2 L20.8 20.8', 2.65))

function pts(d, o, fit) {
  let S0 = parsePath(d)
  const map = f => { S0 = S0.map(s => ({ ...s, pts: s.pts.map(f) })) }
  if (o.mv) map(p => [p[0] + o.mv[0], p[1] + o.mv[1]])
  if (o.mx !== undefined) map(p => [2 * o.mx - p[0], p[1]])
  if (o.r) { const [a, x, y] = o.r, c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); map(p => [x + (p[0] - x) * c - (p[1] - y) * s, y + (p[0] - x) * s + (p[1] - y) * c]) }
  map(p => [p[0] * fit[0] + fit[1], p[1] * fit[0] + fit[2]])
  return S0
}
function shape(p, fit) {
  let G = null
  for (const e of Array.isArray(p.d) ? p.d : [p.d]) {
    const Q = Array.isArray(e) ? R.strokes(pts(e[0], p, fit), e[1], FAR) : R.region(pts(e, p, fit).map(s => s.pts), FAR)
    G = G ? R.union(G, Q) : Q
  }
  return G
}
// the drawing, its shadow and the paper edge stay inside the 24 grid: a drawing that would leave it is moved or scaled in
function fitting(parts, w) {
  const id = [1, 0, 0], X = [99, -99], Y = [99, -99]
  for (const p of parts.flatMap(q => q.k === 'S' ? q.parts : [q])) {
    if (p.in || p.k === 'F') continue
    for (const e of Array.isArray(p.d) ? p.d : [p.d]) {
      const tube = Array.isArray(e), m = (tube ? e[1] / 2 : 0) + (p.k === 'P' ? (p.w || w) / 2 : 0)
      for (const s of pts(tube ? e[0] : e, p, id)) for (const [x, y] of s.pts) { X[0] = Math.min(X[0], x - m); X[1] = Math.max(X[1], x + m); Y[0] = Math.min(Y[0], y - m); Y[1] = Math.max(Y[1], y + m) }
    }
  }
  const lo = 0.6, hi = 24 - K.OFF - 0.6, k = Math.min(1, (hi - lo) / (X[1] - X[0]), (hi - lo) / (Y[1] - Y[0]))
  const t = A => { const v = 12 * (1 - k) + K.SHIFT; return A[0] * k + v < lo ? lo - A[0] * k : A[1] * k + v > hi ? hi - A[1] * k : v }
  return [k, t(X), t(Y)]
}
function layer(parts, w, fit) {
  let sil = R.field(FAR), body = null, fields = []
  for (const p of parts) {
    const G = shape(p, fit), h = (p.w || w) / 2
    if (p.in && body) R.intersect(G, body)
    if (p.k === 'P') {
      const outer = R.offset(R.copy(G), -h)
      R.union(sil, outer)
      for (const f of fields) R.subtract(f.f, outer)
      if (!p.in) body = R.copy(G)
      fields.push({ c: p.c, f: R.offset(G, h), top: 1 })
    } else if (p.k === 'L') { R.union(sil, G); for (const f of fields) R.subtract(f.f, G) } else {
      const last = fields.filter(f => f.top).at(-1)
      if (!p.free && last) R.intersect(G, last.f)
      fields.push({ c: p.c, f: G })
    }
  }
  return { sil, fields }
}
function halo(sil, off) {
  const s = Math.round(off / R.H), Hh = R.union(R.copy(sil), R.shift(sil, s, s))
  return R.offset(R.redistance(Hh, R.trace(Hh, 0.03, 0.1), 1.2), -0.5)
}

// w = ink weight, parts in painter's order, order = colour letters in role order (c1 first; default: as drawn)
export function art(w, parts, order = '') {
  const fit = fitting(parts, w), main = layer(parts.filter(p => p.k !== 'S'), w, fit)
  const subs = parts.filter(p => p.k === 'S').map(p => ({ ...layer(p.parts, Math.min(w, 1.35), fit), flat: !p.parts.some(q => q.k === 'P') })) // a bare glyph has no shadow
  const map = new Map()
  const role = c => {
    if (!map.has(c)) map.set(c, c === 'W' && map.size ? 'shine' : ROLES[Math.min([...map.values()].filter(r => r !== 'shine').length, 5)])
    return `var(--with-brutal-${map.get(c)}, ${COL[c]})`
  }
  for (const c of order) role(c)
  const nodes = [], add = (loops, fill, cls, o = 0) => { const d = loopsD(loops, 2, o, o); if (d) nodes.push(['path', { d, fill, 'fill-rule': 'evenodd', ...(cls ? { class: cls } : {}) }]) }
  const off = w < 1.3 ? 0.9 : K.OFF, all = halo(main.sil, off)
  for (const s of subs) if (!s.flat) R.union(all, halo(s.sil, K.BOFF))
  add(R.trace(all, 0.09, 0.3), 'var(--with-brutal-shine, #FFFDF5)', 'wm-shadow')
  const paint = (l, o, cls, sh) => {
    const loops = R.trace(l.sil, K.TOL, 0.12)
    if (!l.flat) add(R.trace(R.sweep(l.sil, o), K.TOL, 0.12), INK, sh)
    add(loops, INK, cls)
    const by = new Map() // like colours that never cover each other share one path
    for (const f of l.fields) {
      const t = R.trace(f.f, K.TOL, 0.06)
      if (!t.length) continue
      const key = f.c + (f.top ? '' : 'f')
      by.has(key) ? by.get(key).t.push(...t) : by.set(key, { c: f.c, t, top: f.top })
    }
    for (const v of [...by.values()].filter(v => v.top)) add(v.t, role(v.c), cls)
    for (const v of [...by.values()].filter(v => !v.top)) add(v.t, role(v.c), cls)
  }
  paint(main, off, '', 'wm-shadow')
  for (const s of subs) paint(s, K.BOFF, 'wm-s', 'wm-s')
  return nodes
}
