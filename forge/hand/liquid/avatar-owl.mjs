// forge/hand/liquid/avatar-owl.mjs: an owl in liquid glass: a clear egg body with two small feather tufts, violet glass wings folded at the sides, two big tint-glass eyes side by side with dark pupils and a pink beak between them. The generated face disc and eye rings were busy and the tufts vanished.
import { parsePath } from '../../kernel/geom.mjs'
import { build } from '../../styles/_liquid-core.mjs'

// shared liquid hand helpers: each piece is grown into glass by the style's own build(), then the pieces are layered
const r2 = v => Math.round(v * 100) / 100
const tx = x => r2((x - 12) * 0.88 + 11.8)
const ty = y => r2((y - 12) * 0.88 + 11.5)
const HEX = { c1: '#4A9DFF', c2: '#A77BFF', c3: '#1C3F9E', c4: '#FF7EC1', tint: '#EAF6FF', accent: '#FF5F8F', shine: '#FFFFFF', edge: '#B9E6FF' }
const V = r => r === 'ink' ? 'currentColor' : `var(--with-liquid-${r}, ${HEX[r]})`
const oval = (cx, cy, rx, ry = rx) => `M${r2(cx + rx)} ${r2(cy)}A${rx} ${ry} 0 1 1 ${r2(cx - rx)} ${r2(cy)}A${rx} ${ry} 0 1 1 ${r2(cx + rx)} ${r2(cy)}Z`
const rrect = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
// map a skeleton-space path (M/L/C/Q/H/V/A/Z, absolute) onto the glass frame, for overlays
function T(d) {
  const tok = d.match(/[A-Za-z]|-?[\d.]+(?:e-?\d+)?/g); let out = '', c = '', i = 0, k = 0
  while (i < tok.length) {
    if (/[A-Za-z]/.test(tok[i])) { c = tok[i++]; out += c; k = 0; continue }
    const n = +tok[i++]
    if (c === 'A') { const j = k % 7; out += (k ? ' ' : '') + (j < 2 ? r2(n * 0.88) : j < 5 ? n : j === 5 ? tx(n) : ty(n)) }
    else if (c === 'H') out += (k ? ' ' : '') + tx(n)
    else if (c === 'V') out += (k ? ' ' : '') + ty(n)
    else out += (k ? ' ' : '') + (k % 2 ? ty(n) : tx(n))
    k++
  }
  return out
}
const lineOf = (d, plate) => parsePath(d).map(s => ({ pts: s.pts, closed: s.closed, plate }))
// one glass piece: { fills, strokes, inner, badge, cuts, plate, cls, deep: [role, op0, op1] (A tint), clear: [op x3] / milk: [role, op x3] (K tint), tone (S role), shadow, pool, move }
function piece(name, s, off) {
  const plate = s.plate || 'K'
  const lines = (s.strokes || []).flatMap(d => lineOf(d, plate))
  if (!lines.length && plate !== 'K') lines.push({ pts: [[-8, -8], [-7, -8]], closed: false, plate })
  for (const d of s.inner || []) lines.push(...lineOf(d, 'K'))
  for (const d of s.badge || []) lines.push(...lineOf(d, 'S'))
  const nodes = build({ name, paths: [], lines, fills: (s.fills || []).map(d => ({ subs: parsePath(d) })), cutouts: (s.cuts || []).map(d => ({ subs: parsePath(d) })) }) || []
  const re = new RegExp(`wg-liquid-${name}-([0-9]+)`, 'g')
  const ren = v => String(v).replace(re, (_, n) => `wg-liquid-${name}-${+n + off}`)
  const defs = [], body = [], shadows = []
  for (const n of nodes) {
    if (n[0] === 'defs') {
      for (const g of n[2]) {
        const k = +g[1].id.split('-').pop()
        let stops = g[2]
        if (k === 1 && s.deep) stops = stops.map((st, i) => ['stop', { ...st[1], 'stop-color': V(s.deep[0]), 'stop-opacity': s.deep[1 + i] }])
        if (k === 0 && s.clear) stops = stops.map((st, i) => ['stop', { ...st[1], 'stop-opacity': s.clear[i] }])
        if (k === 0 && s.milk) stops = stops.map((st, i) => ['stop', { ...st[1], 'stop-color': V(i < 2 ? s.milk[0] : 'c1'), 'stop-opacity': s.milk[1 + i] }])
        defs.push([g[0], { ...g[1], id: ren(g[1].id) }, stops])
      }
      continue
    }
    const a = { ...n[1] }
    if (a.class === 'wm-shadow' && s.shadow === false) continue
    if (a.fill) a.fill = ren(a.fill)
    if (a.stroke) a.stroke = ren(a.stroke)
    if (s.tone && a.fill === V('accent')) a.fill = V(s.tone)
    if (s.pool !== undefined && a.fill === `url(#wg-liquid-${name}-${4 + off})`) a['fill-opacity'] = s.pool
    if (a.class === 'wm-shadow') { if (s.move) a.class = s.cls; shadows.push([n[0], a]); continue }
    if (a.class !== 'wm-shine' || s.move) a.class = s.cls || 'wm-k'
    body.push([n[0], a])
  }
  return { defs, body, shadows }
}
// layer pieces back to front (all cast shadows first), plus flat overlays on top; keep only used gradients
function glass(name, specs, overlays = []) {
  const ps = specs.map((s, i) => piece(name, s, i * 6))
  const body = [...ps.flatMap(p => p.shadows), ...ps.flatMap(p => p.body), ...overlays]
  const used = new Set(body.flatMap(n => [n[1].fill, n[1].stroke]).map(v => (String(v).match(/#(wg-[^)]+)\)/) || [])[1]).filter(Boolean))
  return [['defs', {}, ps.flatMap(p => p.defs).filter(g => used.has(g[1].id))], ...body.map(fix)]
}
function fix(n) { const b = {}; for (const k in n[1]) b[k] = typeof n[1][k] === 'number' ? r2(n[1][k]) : n[1][k]; return [n[0], b] }
const dot = (cx, cy, rx, ry = rx, role = 'c3', cls = 'wm-a', op) => ['ellipse', { cx: tx(cx), cy: ty(cy), rx: r2(rx * 0.88), ry: r2(ry * 0.88), fill: V(role), ...(op ? { 'fill-opacity': op } : {}), class: cls }]
const ink = (d, w, role = 'c3', cls = 'wm-a', op) => ['path', { d: T(d), fill: 'none', stroke: V(role), 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op ? { 'stroke-opacity': op } : {}), class: cls }]
const blob = (d, role, cls = 'wm-a', op) => ['path', { d: T(d), fill: V(role), stroke: V(role), 'stroke-width': 0.5, 'stroke-linejoin': 'round', ...(op ? { 'fill-opacity': op, 'stroke-opacity': op } : {}), class: cls }]

const BODY = 'M6 9.4L5 4.2C4.9 3.7 5.4 3.4 5.8 3.7L9.4 6C10.2 5.7 11.1 5.6 12 5.6C12.9 5.6 13.8 5.7 14.6 6L18.2 3.7C18.6 3.4 19.1 3.7 19 4.2L18 9.4C18.9 10.8 19.4 12.4 19.4 14.2C19.4 18.6 16.2 21.5 12 21.5C7.8 21.5 4.6 18.6 4.6 14.2C4.6 12.4 5.1 10.8 6 9.4Z'
export default function render(icon) {
  const name = (icon && icon.name) || 'avatar-owl'
  return glass(name, [
    { fills: [BODY] },
    { fills: ['M4.9 12.6C2.9 14.6 2.9 18.2 5.6 20.4C6.6 18.4 6.6 15 4.9 12.6Z', 'M19.1 12.6C21.1 14.6 21.1 18.2 18.4 20.4C17.4 18.4 17.4 15 19.1 12.6Z'], plate: 'A', cls: 'wm-k', shadow: false, pool: 0.4 },
    { fills: [oval(9.05, 11, 2.75), oval(14.95, 11, 2.75)], milk: ['tint', 0.95, 0.85, 0.55], shadow: false, pool: 0.6 },
  ], [
    dot(9.4, 11.3, 1.35), dot(14.6, 11.3, 1.35),
    dot(8.95, 10.8, 0.42, 0.42, 'shine'), dot(14.15, 10.8, 0.42, 0.42, 'shine'),
    blob('M11.1 13.2H12.9L12 15.2Z', 'accent', 'wm-k'),
  ])
}
