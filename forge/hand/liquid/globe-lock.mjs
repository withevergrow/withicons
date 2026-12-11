// forge/hand/liquid/globe-lock.mjs: a clear glass globe with grooved meridians and equator, and a pink padlock bead (wm-s) at the lower right with a real shackle arc and keyhole, parted from the globe by the style's moat. The generated lock was a plain block with no shackle.
import { parsePath } from '../../kernel/geom.mjs'
import { build } from '../../styles/_liquid-core.mjs'

// shared liquid hand helpers: each piece is grown into glass by the style's own build(), then the pieces are layered
const r2 = v => Math.round(v * 100) / 100
const tx = x => r2((x - 12) * 0.88 + 11.8)
const ty = y => r2((y - 12) * 0.88 + 11.5)
const HEX = { c1: '#4A9DFF', c2: '#A77BFF', c3: '#1C3F9E', c4: '#FF7EC1', tint: '#EAF6FF', accent: '#FF5F8F', shine: '#FFFFFF', edge: '#B9E6FF' }
const V = r => `var(--with-liquid-${r}, ${HEX[r]})`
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
// one glass piece: { fills, strokes, cuts, plate, cls, deep: [role, op0, op1], shadow, pool, move }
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

export default function render(icon) {
  const name = (icon && icon.name) || 'globe-lock'
  return glass(name, [{
    fills: [oval(10.5, 10.5, 8.3)],
    inner: ['M3.4 10.5H17.6', 'M10.5 3.2C7.4 6 7.4 15 10.5 17.8', 'M10.5 3.2C13.6 6 13.6 15 10.5 17.8'],
    badge: [rrect(13.5, 15.2, 8, 6.3, 1.4), 'M15.2 15.2V13.9A2.3 2.3 0 0 1 19.8 13.9V15.2'],
    cls: 'wm-k',
  }], [
    dot(17.5, 17.8, 0.8, 0.8, 'c3', 'wm-s'), ink('M17.5 18.2V19.6', 1.0, 'c3', 'wm-s'),
  ])
}
