// Shared assembly for hand-drawn brutal icons: the recipe of forge/styles/brutal.mjs written with crisp strokes.
// Order: paper halo (object + shadow), one hard ink shadow 1u down-right, then the parts bottom to top, each a flat
// colour ringed in ink. Everything moves -0.45 so drawing + shadow sit centred, exactly as the generated icons do.
//   P(letter, d, o)  a solid part      o: w pen, in: [parts drawn between its fill and its outline], cls, inner (no shadow)
//   T(letter, d, o)  a tube (open line) o: t outer width, p pen
//   C(letter, d, o)  a flat colour field without ink, always inside a part
//   I(d, o)          an ink line inside a part (o.w); o.f fills it; o.sil gives it a shadow of its own
// Paths use absolute M L H V C Q A Z only. Letters are the colours of HEX; roles go c1, c2, c3... in order of use.
import { HEX } from './brutal.mjs'
import { parsePath, area } from '../kernel/geom.mjs'

const f = n => String(+(+n).toFixed(2)).replace(/^(-?)0\./, '$1.')
const v = (role, hex) => `var(--with-brutal-${role}, ${hex})`
const INK = v('ink', '#16130F'), PAPER = v('shine', '#FFFDF5')
const ROLES = ['c1', 'c2', 'c3', 'accent', 'c4', 'tint']

// similarity transform of an absolute path: scale k (and mirror), rotate deg about (cx, cy), then move
export function move(d, { x = 0, y = 0, rot = 0, k = 1, flip = false, cx = 12, cy = 12 } = {}) {
  const a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), fx = flip ? -1 : 1
  const pt = (px, py) => { const u = (px - cx) * k * fx, w = (py - cy) * k; return [cx + u * c - w * s + x, cy + u * s + w * c + y] }
  let out = '', X = 0, Y = 0, SX = 0, SY = 0
  const put = q => { const [p, r] = pt(...q); return f(p) + ' ' + f(r) }
  for (const [, cmd, args] of d.matchAll(/([MLHVCQAZ])([^MLHVCQAZ]*)/g)) {
    const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number)
    if (cmd === 'Z') { out += 'Z'; X = SX; Y = SY; continue }
    if (cmd === 'H' || cmd === 'V') { for (const q of n) { if (cmd === 'H') X = q; else Y = q; out += 'L' + put([X, Y]) } continue }
    if (cmd === 'A') {
      for (let i = 0; i < n.length; i += 7) {
        X = n[i + 5]; Y = n[i + 6]
        out += `A${f(n[i] * k)} ${f(n[i + 1] * k)} ${f((flip ? -n[i + 2] : n[i + 2]) + rot)} ${n[i + 3]} ${flip ? 1 - n[i + 4] : n[i + 4]} ${put([X, Y])}`
      }
      continue
    }
    const q = []
    for (let i = 0; i < n.length; i += 2) q.push(put([n[i], n[i + 1]]))
    X = n.at(-2); Y = n.at(-1)
    if (cmd === 'M') { SX = n[0]; SY = n[1] }
    out += cmd + q.join(' ')
  }
  return out.replace(/ -/g, '-').replace(/ \./g, ' .')
}
export const mir = (d, x = 12) => move(d, { flip: true, cx: x })
export const turn = (d, rot, cx = 12, cy = 12) => move(d, { rot, cx, cy })

// shapes
export const ell = (x, y, a, b = a) => `M${f(x - a)} ${f(y)}A${f(a)} ${f(b)} 0 1 1 ${f(x + a)} ${f(y)}A${f(a)} ${f(b)} 0 1 1 ${f(x - a)} ${f(y)}Z`
export const poly = (pts, r = 0) => {
  if (!r) return 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z'
  let out = ''
  pts.forEach((p, i) => {
    const a = pts.at(i - 1), b = pts[(i + 1) % pts.length], R = p[2] ?? r
    const at = q => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(R, L / 2) / L; return f(p[0] + (q[0] - p[0]) * t) + ' ' + f(p[1] + (q[1] - p[1]) * t) }
    out += (i ? 'L' : 'M') + at(a) + 'Q' + f(p[0]) + ' ' + f(p[1]) + ' ' + at(b)
  })
  return out + 'Z'
}
export const box = (x, y, w, h, r = 1) => {
  const X = x + w, Y = y + h, a = `A${f(r)} ${f(r)} 0 0 1 `
  return r ? `M${f(x + r)} ${f(y)}H${f(X - r)}${a}${f(X)} ${f(y + r)}V${f(Y - r)}${a}${f(X - r)} ${f(Y)}H${f(x + r)}${a}${f(x)} ${f(Y - r)}V${f(y + r)}${a}${f(x + r)} ${f(y)}Z` : `M${f(x)} ${f(y)}H${f(X)}V${f(Y)}H${f(x)}Z`
}
export const polar = (x, y, r, deg) => [x + r * Math.cos(deg * Math.PI / 180), y + r * Math.sin(deg * Math.PI / 180)]
export const star = (x, y, R, q = 0.5, n = 5, r = 0.4, rot = -90) => poly(Array.from({ length: 2 * n }, (_, i) => polar(x, y, i % 2 ? R * q : R, rot + i * 180 / n)), r)
// four-point sparkle with concave sides
export const spark = (x, y, R, q = 0.24) => { const g = R * q; return `M${f(x)} ${f(y - R)}Q${f(x + g)} ${f(y - g)} ${f(x + R)} ${f(y)}Q${f(x + g)} ${f(y + g)} ${f(x)} ${f(y + R)}Q${f(x - g)} ${f(y + g)} ${f(x - R)} ${f(y)}Q${f(x - g)} ${f(y - g)} ${f(x)} ${f(y - R)}Z` }
export const cog = (x, y, R, n = 8, q = 0.76) => {
  const p = [], s = 360 / n
  for (let i = 0; i < n; i++) p.push(polar(x, y, R * q, i * s - s * 0.36), polar(x, y, R, i * s - s * 0.2), polar(x, y, R, i * s + s * 0.2), polar(x, y, R * q, i * s + s * 0.36))
  return poly(p, 0.35)
}
export const cloud = (x, y, k = 1) => move('M6.4 19A4.6 4.6 0 0 1 5.7 9.9A6.6 6.6 0 0 1 18.3 9.6A4.75 4.75 0 0 1 17.7 19Z', { x: x - 12, y: y - 12, k })

// parts
export const P = (c, d, o = {}) => ({ t: 'P', c, d, ...o })
export const T = (c, d, o = {}) => ({ k: 'T', c, d, tw: o.t ?? 3.1, p: o.p, cls: o.cls, inner: o.inner, t: 'T' })
export const C = (c, d, o = {}) => ({ t: 'C', c, d, ...o, inner: true })
export const I = (d, o = {}) => ({ t: 'I', d, ...o, inner: !o.sil })

export function draw(parts, { w = 1.4, off = 1, order = '', x = 0, y = 0 } = {}) {
  parts = parts.flat(3).filter(Boolean)
  const S = -0.45, map = new Map(), out = []
  const col = l => {
    if (!map.has(l)) map.set(l, l === 'W' && map.size ? 'shine' : ROLES[Math.min([...map.values()].filter(r => r !== 'shine').length, 5)])
    return v(map.get(l), HEX[l])
  }
  for (const l of order) col(l)
  const at = (d, o = 0) => move(d, { x: S + o + x, y: S + o + y })
  const round = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
  const add = (d, a, cls) => out.push(['path', { d, ...a, ...(cls ? { class: cls } : {}) }])
  // silhouettes: same pen + same winding share one path (nonzero fills then never cancel)
  const sil = parts.filter(p => !p.inner)
  const pen = p => p.t === 'T' ? p.tw : p.w ?? (p.t === 'I' ? w * 0.85 : w)
  const layer = (grow, paint, offs, only) => {
    const bins = new Map()
    for (const p of sil) {
      const cls = p.cls || 'wm-shadow'
      if (only && !only(p)) continue
      const line = p.t === 'T' || (p.t === 'I' && !p.f)
      const subs = line ? [] : parsePath(p.d), hole = subs.length > 1
      const key = [cls, f(pen(p) + grow), line, hole ? p.d : line ? 0 : area(subs[0].pts) > 0].join('|')
      if (!bins.has(key)) bins.set(key, { cls, sw: pen(p) + grow, line, hole, d: '' })
      for (const o of offs) bins.get(key).d += (paint === INK && !hole ? at(p.d, o / 3) + at(p.d, o / 1.5) : '') + at(p.d, o) // the steps between round the shadow into one clean edge
    }
    for (const b of bins.values()) add(b.d, { fill: b.line ? 'none' : paint, ...(b.hole && offs.length < 2 ? { 'fill-rule': 'evenodd' } : {}), stroke: paint, 'stroke-width': f(b.sw), ...round }, b.cls)
  }
  const isS = p => p.cls === 'wm-s'
  layer(1, PAPER, [0, off])
  layer(0, INK, [off], p => !isS(p))
  const one = p => {
    const cls = p.cls
    if (p.t === 'C') return add(at(p.d), { fill: col(p.c), ...(p.rule ? { 'fill-rule': 'evenodd' } : {}) }, cls)
    if (p.t === 'I') return add(at(p.d), p.f ? { fill: INK } : { fill: 'none', stroke: INK, 'stroke-width': f(p.w ?? w * 0.85), ...round }, cls)
    if (p.t === 'T') {
      add(at(p.d), { fill: 'none', stroke: INK, 'stroke-width': f(p.tw), ...round }, cls)
      return add(at(p.d), { fill: 'none', stroke: col(p.c), 'stroke-width': f(p.tw - 2 * (p.p ?? Math.min(1.05, w * 0.72))), ...round }, cls)
    }
    const edge = { stroke: INK, 'stroke-width': f(p.w ?? w), ...round }, d = at(p.d)
    const paint = { fill: col(p.c), ...(p.rule ? { 'fill-rule': 'evenodd' } : {}) }
    if (!p.in) return add(d, { ...paint, ...edge }, cls)
    add(d, paint, cls)
    for (const q of p.in.flat(2)) one({ ...q, cls: q.cls || cls })
    add(d, { fill: 'none', ...edge }, cls)
  }
  let badge = false
  for (const p of parts) {
    if (isS(p) && !badge) { badge = true; layer(0, INK, [Math.min(off, 0.8)], isS) } // a sticker on top drops its own shadow
    one(p)
  }
  return out
}

// shared pieces, same geometry as the generated siblings
export const person = () => [P('B', 'M2 21V19.5A4.5 4.5 0 0 1 6.5 15H10.5A4.5 4.5 0 0 1 15 19.5V21Z', { w: 1.55 }), P('F', ell(8.5, 7.5, 3.95), { w: 1.55 })]
export const slash = (a = [3, 3], b = [21, 21]) => T('R', `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, { t: 3.5, p: 0.95, cls: 'wm-s' })
