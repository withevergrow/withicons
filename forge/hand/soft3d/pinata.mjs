// forge/hand/soft3d/pinata.mjs — a donkey piñata hanging from a rope: a chunky side-view pink donkey (box body, neck, long
// head with a snout, two tall ears, four stubby legs, a tasselled tail) wrapped in yellow, teal and purple paper fringe
// bands, with confetti around. Replaces the unreadable teal blocks. Roles (pinata palettes): body c1, bands c2 c3 c4,
// confetti accent. Motion: the hanging donkey and rope wm-a (sways from the rope top, 9 2.5).
const N = 'pinata'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a thick rounded tube along a (curved) path: wall, body, light
const tube = (d, c, w, cls, g = 1, dx = 0.35, dy = 0.45, sh = 0.3) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
const C1 = v('c1', '#FF4F9A'), C2 = v('c2', '#FFD23F'), C3 = v('c3', '#3BCEAC'), C4 = v('c4', '#8C52FF'), AC = v('accent', '#FF7A00'), INK = v('ink', '#2A0E1A'), RP = v('tint', '#E8C9A0')
// a band with a zig-zag fringe bottom
const band = (x0, x1, y0, y1, n) => { let d = `M${q(x0, y0)}H${f(x1)}V${f(y1)}`; const w = (x1 - x0) / n
  for (let i = 0; i < n; i++) d += `L${q(x1 - w * (i + 0.5), y1 + 0.6)}L${q(x1 - w * (i + 1), y1)}`; return d + 'Z' }
export default function render() {
  const A = 'wm-a'
  const out = [['defs', {}, GR()], ...ground(11, 22.4, 7.6)]
  // rope
  out.push(S('M9 1.4V10.2', RP, 0.9, {}, A), S('M9 1.4V10.2', SH, 0.9, { 'stroke-opacity': 0.25 }, A))
  out.push(P(ell(9, 1.6, 0.9, 0.7), { fill: RP }, A))
  // far legs
  const leg = x => `M${q(x - 1, 15)}H${f(x + 1)}V${f(19.4)}A1 0.9 0 0 1 ${q(x - 1, 19.4)}Z`
  const FAR = leg(7.4) + leg(14.6)
  out.push(P(FAR, { fill: C1 }, A), P(FAR, { fill: SH, 'fill-opacity': 0.38 }, A))
  // tail tassel
  out.push(S('M3.6 11.6C2.4 12.2 2 13.4 2.2 15', C1, 1.1, {}, A), P(ell(2.2, 15.6, 0.9, 1.1), { fill: C4 }, A))
  // ears
  const EARS = 'M15.6 5.6L15 1.9C14.95 1.5 15.5 1.4 15.7 1.75L17.2 5.2ZM17.6 5.4L18 1.7C18.05 1.3 18.6 1.3 18.7 1.7L19.2 5.6Z'
  out.push(...solid(EARS, C1, A, 1, 0.25, 0.3))
  // body + neck + head as one chunky solid
  const BODY = 'M5 10.2H13.4V7.6C13.4 6 14.4 5 16 5H19.6C21 5 22 6 22 7.4V8.4C22 9.6 21.2 10.4 20 10.4H16.6V15.2C16.6 16.1 15.9 16.8 15 16.8H5C4.1 16.8 3.4 16.1 3.4 15.2V11.8C3.4 10.9 4.1 10.2 5 10.2Z'
  out.push(...solid(BODY, C1, A, 0, 0.45, 0.55))
  // fringe bands
  const B2 = band(3.4, 16.6, 11.4, 12.4, 7), B3 = band(3.4, 16.6, 13.4, 14.4, 7), B4 = band(13.4, 16.6, 7.6, 8.6, 2)
  for (const [d, c] of [[B2, C2], [B3, C3], [B4, C4]]) out.push(P(d, { fill: c }, A), P(d, { fill: u(1) }, A))
  // near legs with hooves
  const NEAR = leg(5.6) + leg(12.8)
  out.push(...solid(NEAR, C1, A, 1, 0.3, 0.3))
  out.push(P(`M${q(4.6, 18.6)}H6.6V19.4A1 0.9 0 0 1 4.6 19.4ZM11.8 18.6H13.8V19.4A1 0.9 0 0 1 11.8 19.4Z`, { fill: C4 }, A))
  // face: eye, nostril, a mane tuft
  out.push(P(ell(18.4, 7.2, 0.7, 0.8), { fill: INK }, A), P(ell(18.6, 6.95, 0.22), { fill: SN }, 'wm-shine'))
  out.push(P(ell(21.1, 8.6, 0.35, 0.4), { fill: INK, 'fill-opacity': 0.6 }, A))
  out.push(S('M14.2 5.6L13.6 4.6M15.2 5.2L14.8 4', C2, 0.7, {}, A))
  // highlight
  out.push(S('M4.2 13C4.2 11.8 4.6 11 5.6 10.9M14.2 7.4C14.3 6.4 14.9 5.8 15.8 5.7', SN, 0.55, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  // confetti
  out.push(P(ell(2.6, 5, 0.6), { fill: C2 }, 'wm-deco'), P(ell(5.4, 2.8, 0.5), { fill: C3 }, 'wm-deco'),
    P('M3.6 7.6L4.6 7.2L4.8 7.8L3.8 8.2Z', { fill: C4 }, 'wm-deco'), P(ell(21.4, 14.4, 0.55), { fill: AC }, 'wm-deco'),
    P('M19.6 18.2L20.5 17.6L20.8 18.2L19.9 18.8Z', { fill: C3 }, 'wm-deco'), P(ell(12, 2.6, 0.5), { fill: AC }, 'wm-deco'))
  return out
}
