// forge/hand/soft3d/battery-medium.mjs — a pale soft3d battery with a metal cap: two of three big slots filled with glossy amber charge, the third sunk empty (roles: body c1, cells c2, cap c3).
const N = 'battery-medium'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, c, w, o, cls, x = {}) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...x }, cls)
const F = (d, c, o, cls, x = {}) => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}), ...x }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const dot = (x, y, r) => ell(x, y, r, r)
// move an absolute path (M L H V C S Q T A Z) by dx, dy
function off(d, dx = 0, dy = 0) {
  const out = []
  for (const [, c, a] of d.matchAll(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g)) {
    const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
    out.push(c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' '))
  }
  return out.join('')
}
// a rounded rectangle
const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z` }
// the extruded wall: copies of the face stepping back to (vx, vy), one path
const sweep = (d, vx, vy, k = 4) => Array.from({ length: k }, (_, i) => off(d, vx * (i + 1) / k, vy * (i + 1) / k)).join('')
const WALL = (d, vx, vy, col, cls, dark = 0.3) => { const w = sweep(d, vx, vy); return [F(w, col, 1, cls), F(w, SH, dark, cls)] }
// the lit face: colour, the shared light, a thin contact rim so it holds on white and on a dark page
const FACE = (d, col, g, cls, rim = 0.4) => [F(d, col, 1, cls), F(d, url(g), 1, cls), ...(rim ? [S(d, SH, 0.5, rim, cls)] : [])]
// a round tube: contact shade, body, dark lower core, lit ridge
const TUBE = (d, col, w, cls, sh = 'wm-shadow') => [S(off(d, 0.3, 0.45), SH, w + 0.3, 0.2, sh), S(d, col, w, 1, cls), S(off(d, 0.22, 0.32), SH, w * 0.42, 0.2, cls), S(off(d, -0.2, -0.3), SN, w * 0.26, 0.6, 'wm-shine')]
const GROUND = (cx, cy, rx, ry = 1) => [1, 0.78, 0.56].map((k, i) => F(ell(cx, cy, rx * k, ry * k), SH, [0.06, 0.08, 0.11][i], 'wm-shadow'))
// 0 the object face light (corner to corner), 1 the soft dome
const GRADS = () => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.26)]],
]]
// drop the shared gradients this drawing does not use
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const pol = (cx, cy, deg, r) => [f(cx + r * Math.cos(deg * Math.PI / 180)), f(cy + r * Math.sin(deg * Math.PI / 180))]
const pt = p => `${p[0]} ${p[1]}`
// the shared soft3d battery: pale rounded body with a lower-right wall, a metal cap on the right, cell slots
// sunk into the face, and bright glossy charge cells sitting in the filled slots
function battery(slots, filled, BODYC, CELL, CAP) {
  const n = [GRADS(), ...GROUND(12, 21, 10, 1.3)]
  const CAPD = rr(18.6, 9.3, 3.6, 5.4, 1.3)
  n.push(...WALL(CAPD, 0.35, 0.8, CAP, 'wm-k', 0.35), ...FACE(CAPD, CAP, 0, 'wm-k', 0.45))
  n.push(S('M20.4 10.3H21.2', SN, 0.6, 0.7, 'wm-shine'))
  const BODY = rr(1.8, 6.2, 17.6, 11.2, 3)
  n.push(...WALL(BODY, 0.45, 0.95, BODYC, 'wm-k', 0.32), ...FACE(BODY, BODYC, 0, 'wm-k', 0.45))
  n.push(S('M4.6 7.25H16.6', SN, 0.7, 0.75, 'wm-shine'))
  const x0 = 3.5, x1 = 17.7, y0 = 8.2, h = 7.2, gap = slots === 4 ? 0.6 : 0.85
  const w = (x1 - x0 - gap * (slots - 1)) / slots
  for (let i = 0; i < slots; i++) {
    const x = x0 + i * (w + gap), slot = rr(x, y0, w, h, 1.2)
    // sunken slot: dark well, a darker upper inner edge, a lit lower lip
    n.push(F(slot, SH, 0.5, 'wm-k'))
    n.push(S(`M${f(x + 0.9)} ${f(y0 + 0.45)}H${f(x + w - 0.9)}`, SH, 0.55, 0.35, 'wm-k'))
    n.push(S(`M${f(x + 0.9)} ${f(y0 + h + 0.35)}H${f(x + w - 0.9)}`, SN, 0.5, 0.7, 'wm-shine'))
    if (i < filled) {
      const c = rr(x + 0.3, y0 + 0.3, w - 0.6, h - 0.6, 1)
      n.push(...FACE(c, CELL, 1, 'wm-a', 0.3))
      n.push(S(`M${f(x + 1.15)} ${f(y0 + 1.5)}V${f(y0 + h - 2.2)}`, SN, 0.6, 0.75, 'wm-shine'))
    }
  }
  return done(n)
}
export default function render() { return battery(3, 2, v('c1', '#DCE2EA'), v('c2', '#F7B928'), v('c3', '#9AA5B6')) }
