// Shared assembly for hand-drawn brutal icons: paper keyline -> one hard ink shadow -> inked colour parts, the order and
// weights of forge/styles/brutal.mjs, drawn with strokes so edges stay perfectly clean. Parts are painted back to front:
//   p(d, col, w)       closed shape, flat colour, ink pen w          t(d, col, core, w)  tube: ink round a colour core
//   l(d, w, col)       detail line on top (ink), no silhouette       c(d, col)           flat detail, no ink
//   a(...parts)        same layer, tagged wm-a (the part the motion spec moves)
//   s(...parts)        badge / slash: own shadow, class wm-s
// Colours are the HEX letters of brutal.mjs; `order` names them main body first, so c1 is always the body.
import { parsePath, pointInRing } from '../kernel/geom.mjs'

const HEX = {
  Y: '#FFD23F', P: '#FF6BA8', B: '#4D7CFE', G: '#3DDC97', O: '#FF8A3D', R: '#FF4D4D', V: '#9B6BFF', T: '#5CC8FF',
  N: '#C98A52', K: '#C4CAD6', W: '#FFFDF5', C: '#FFE9B8', F: '#FFC79E', L: '#BFE6FF',
}
const ROLES = ['c1', 'c2', 'c3', 'accent', 'c4', 'tint']
export const INK = 'var(--with-brutal-ink, #16130F)'
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const f = n => String(+n.toFixed(2))
const N = { M: 2, L: 2, C: 6, Q: 4, A: 7, H: 1, V: 1, Z: 0 }
// map every point of an absolute path; r = degrees added to arc axes, g = scale of arc radii
export function map(d, fn, r = 0, g = 1) {
  let out = '', x = 0, y = 0
  for (const [, cmd, rest] of d.matchAll(/([MLCQAHVZ])([^MLCQAHVZ]*)/g)) {
    const a = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number), k = N[cmd]
    if (!k) { out += 'Z'; continue }
    for (let i = 0; i < a.length; i += k) {
      const v = a.slice(i, i + k)
      if (cmd === 'H') { x = v[0]; out += 'L' + fn(x, y).map(f).join(' '); continue }
      if (cmd === 'V') { y = v[0]; out += 'L' + fn(x, y).map(f).join(' '); continue }
      const q = cmd === 'A' ? [v[0] * g, v[1] * g, v[0] === v[1] ? 0 : v[2] + r, v[3], v[4], ...fn(v[5], v[6])]
        : Array.from({ length: k / 2 }, (_, j) => fn(v[2 * j], v[2 * j + 1])).flat()
      x = v[k - 2]; y = v[k - 1]
      out += cmd + q.map(f).join(' ')
    }
  }
  return out
}
export const mv = (d, dx, dy) => map(d, (x, y) => [x + dx, y + dy])
export const rot = (d, deg, cx = 12, cy = 12) => {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
  return map(d, (x, y) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c], deg)
}
export const sc = (d, k, cx = 12, cy = 12) => map(d, (x, y) => [cx + (x - cx) * k, cy + (y - cy) * k], 0, k)
export const ci = (x, y, r, q = r) => `M${f(x - r)} ${f(y)}A${r} ${q} 0 1 1 ${f(x + r)} ${f(y)}A${r} ${q} 0 1 1 ${f(x - r)} ${f(y)}Z`
// polygon "x y x y ..." with rounded corners; r a number or one per corner
export function po(str, r = 0, open = false) {
  const n = str.trim().split(/[\s,]+/).map(Number), P = [], m = n.length / 2
  for (let i = 0; i < m; i++) P.push([n[2 * i], n[2 * i + 1]])
  let d = ''
  P.forEach((p, i) => {
    const R = Array.isArray(r) ? r[i] || 0 : r, a = P[(i + m - 1) % m], b = P[(i + 1) % m]
    if (!R || (open && (!i || i === m - 1))) { d += `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`; return }
    const to = q => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(R, L / 2) / L; return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k] }
    const u = to(a), v = to(b)
    d += `${i ? 'L' : 'M'}${u.map(f).join(' ')}Q${p.map(f).join(' ')} ${v.map(f).join(' ')}`
  })
  return d + (open ? '' : 'Z')
}
export const rr = (x, y, w, h, r = 1) => po(`${x} ${y} ${x + w} ${y} ${x + w} ${y + h} ${x} ${y + h}`, r)

export const p = (d, col, w) => ({ k: 'p', d, col, w })
export const t = (d, col, core = 2.4, w = 1.25) => ({ k: 't', d, col, core, w })
export const l = (d, w = 1.25, col) => ({ k: 'l', d, w, col })
export const c = (d, col) => ({ k: 'c', d, col })
export const a = (...parts) => parts.map(q => ({ ...q, cls: 'wm-a' }))
export const s = (...parts) => ({ k: 's', parts })

export function brutal(order, parts, { w = 1.5, off = 1, shift = -0.45 } = {}) {
  const role = new Map()
  for (const x of order) if (!role.has(x)) role.set(x, x === 'W' && role.size ? 'shine' : ROLES[Math.min([...role.values()].filter(r => r !== 'shine').length, 5)])
  const col = x => x === 'I' ? INK : `var(--with-brutal-${role.get(x) || (x === 'W' ? 'shine' : 'tint')}, ${HEX[x]})`
  const st = (color, width) => ({ stroke: color, 'stroke-width': f(width), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  const back = [], out = []
  parts = parts.flat()
  const W = q => q.k === 't' ? q.core + 2 * q.w : q.w ?? w
  const solid = list => list.filter(q => q.k === 'p' || q.k === 't')
  // keep keyline + shadow on the canvas: nudge, and squeeze the geometry a hair when it is too wide (pens stay)
  const ext = [0, 1].map(i => {
    let lo = 99, hi = -99, m = 0
    for (const q of solid(parts.flatMap(g => g.k === 's' ? g.parts : g))) {
      const e = W(q) / 2 + 0.5
      for (const u of parsePath(q.d)) for (const v of u.pts) { if (v[i] - e < lo) lo = v[i] - e; if (v[i] + e > hi) hi = v[i] + e; m = Math.max(m, e) }
    }
    return { lo, hi: hi + off, m }
  })
  const k = Math.min(1, ...ext.map(e => (24 - 2 * e.m - off) / Math.max(0.01, e.hi - e.lo - 2 * e.m - off)))
  const move = ext.map(e => {
    const lo = 12 + (e.lo + e.m - 12) * k - e.m, hi = 12 + (e.hi - e.m - off - 12) * k + e.m + off
    return Math.min(Math.max(shift, -lo), 24 - hi)
  })
  const at = (d, o = 0) => map(d, (x, y) => [12 + (x - 12) * k + move[0] + o, 12 + (y - 12) * k + move[1] + o], 0, k)
  const layer = (list, cls, o) => {
    const low = d => at(d, o), sh = cls || 'wm-shadow', all = solid(list)
    // parts lying wholly on another closed part need no keyline or shadow of their own
    const pts = new Map(all.map(q => [q, parsePath(q.d).map(u => u.pts)]))
    const sil = all.filter(q => !all.some(h => h !== q && h.k === 'p' && W(h) >= W(q) && pts.get(h).length === 1 && pts.get(q).every(r => r.every(v => pointInRing(v, pts.get(h)[0])))))
    for (const q of sil) for (const g of [d => at(d), low]) back.push(['path', { d: g(q.d), fill: q.k === 't' ? 'none' : PAPER, ...st(PAPER, W(q) + 1), class: 'wm-shadow' }])
    for (const q of sil) out.push(['path', { d: at(q.d, o / 3) + at(q.d, o / 1.5) + low(q.d), fill: q.k === 't' ? 'none' : INK, ...st(INK, W(q)), class: q.cls || sh }])
    for (const q of list) {
      const tag = q.cls || cls, put = o => out.push(['path', tag ? { ...o, class: tag } : o])
      const d = at(q.d)
      if (q.k === 'p') put({ d, fill: col(q.col), ...st(INK, W(q)) })
      else if (q.k === 't') { put({ d, fill: 'none', ...st(INK, W(q)) }); put({ d, fill: 'none', ...st(col(q.col), q.core) }) }
      else if (q.k === 'l') put({ d, fill: 'none', ...st(q.col ? col(q.col) : INK, q.w) })
      else put({ d, fill: col(q.col) })
    }
  }
  layer(parts.filter(q => q.k !== 's'), null, off)
  for (const g of parts) if (g.k === 's') layer(g.parts, 'wm-s', off * 0.8)
  return [...back, ...out]
}

// ---- family parts -------------------------------------------------------------------------------------------------------
// round badge with a glyph, bottom-right by default
export function badge(kind, x = 17.8, y = 17.8, r = 4.1) {
  const g = { plus: `M${x - 1.9} ${y}H${x + 1.9}M${x} ${y - 1.9}V${y + 1.9}`, minus: `M${x - 1.9} ${y}H${x + 1.9}`, x: `M${x - 1.5} ${y - 1.5}L${x + 1.5} ${y + 1.5}M${x + 1.5} ${y - 1.5}L${x - 1.5} ${y + 1.5}`,
    check: `M${x - 1.9} ${y + 0.1}L${x - 0.5} ${y + 1.5}L${x + 2} ${y - 1.3}`, down: `M${x} ${y - 2}V${y + 1.9}M${x - 1.7} ${y + 0.3}L${x} ${y + 2}L${x + 1.7} ${y + 0.3}`, up: `M${x} ${y + 2}V${y - 1.9}M${x - 1.7} ${y - 0.3}L${x} ${y - 2}L${x + 1.7} ${y - 0.3}` }[kind]
  return s(p(ci(x, y, r), { plus: 'G', check: 'G', down: 'G', up: 'G' }[kind] || 'R', 1.3), l(g, 1.35))
}
export const slash = (d = 'M3 3L21 21') => s(t(d, 'R', 1.7, 1.15))
// head and shoulders; x = centre line, k = scale about the baseline y
export const person = (x, y, k = 1, shirt = 'B', skin = 'F', w) => {
  const m = d => map(d, (a, b) => [x + a * k, y + b * k], 0, k)
  return [p(m('M-7.6 -1C-7.6 -5.4 -4.6 -8.4 0 -8.4C4.6 -8.4 7.6 -5.4 7.6 -1Q7.6 0 6.6 0L-6.6 0Q-7.6 0 -7.6 -1Z'), shirt, w), p(m(ci(0, -13.6, 4.1)), skin, w)]
}
