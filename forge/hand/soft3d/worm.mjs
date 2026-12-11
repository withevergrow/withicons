// forge/hand/soft3d/worm.mjs — a friendly earthworm: a fat glossy S-curve tube with ring segments and a lighter underside,
// rising to a round head with an eye and a smile. Replaces the red ribbon/sausage. Roles (worm palettes): skin c1,
// rings c2, underside c4. Motion: whole worm wm-k.
const N = 'worm'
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
const C1 = v('c1', '#E8807E'), C2 = v('c2', '#C45A5A'), C4 = v('c4', '#F9C6C2'), INK = v('ink', '#2E1212')
// the body centre line: [p0, c1, c2, p1] cubic pieces
const SEG = [[[3, 17.4], [3.4, 12.6], [8.2, 12.2], [10.2, 15.6]], [[10.2, 15.6], [12.2, 19], [17, 19.4], [17.8, 14.2]], [[17.8, 14.2], [18.2, 11.8], [18.2, 10.4], [18.2, 8.6]]]
const bz = ([a, b, c, d], t) => { const s = 1 - t; return [0, 1].map(k => s * s * s * a[k] + 3 * s * s * t * b[k] + 3 * s * t * t * c[k] + t * t * t * d[k]) }
const dbz = ([a, b, c, d], t) => { const s = 1 - t; return [0, 1].map(k => 3 * s * s * (b[k] - a[k]) + 6 * s * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k])) }
const D = 'M' + q(...SEG[0][0]) + SEG.map(([, b, c, d]) => `C${q(...b)} ${q(...c)} ${q(...d)}`).join('')
export default function render() {
  const W = 4.4
  const out = [['defs', {}, GR()], ...ground(11.4, 21.2, 9.2)]
  out.push(...tube(D, C1, W, 'wm-k', 1, 0.4, 0.5, 0.32))
  // lighter underside: a narrower band shifted down
  out.push(S(mv(D, 0, 1.1), C4, 1.6, { 'stroke-opacity': 0.55 }, 'wm-k'))
  out.push(S(D, u(1), W, {}, 'wm-k'))
  // ring segments across the body
  let rings = ''
  for (const [s, t] of [[0, 0.3], [0, 0.55], [0, 0.8], [1, 0.12], [1, 0.36], [1, 0.6], [1, 0.84], [2, 0.3]]) {
    const [x, y] = bz(SEG[s], t), [dx, dy] = dbz(SEG[s], t), l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, h = W / 2 - 0.35
    rings += `M${q(x + nx * h, y + ny * h)}Q${q(x + dx / l * 0.5, y + dy / l * 0.5)} ${q(x - nx * h, y - ny * h)}`
  }
  out.push(S(rings, C2, 0.5, { 'stroke-opacity': 0.6 }, 'wm-k'))
  // head
  const HEAD = ell(18.2, 7.4, 3.2, 3)
  out.push(...solid(HEAD, C1, 'wm-k', 0, 0.4, 0.5))
  out.push(P(ell(19.2, 6.6, 0.75, 0.9), { fill: INK }, 'wm-k'), P(ell(19.4, 6.3, 0.27), { fill: SN }, 'wm-shine'))
  out.push(S('M18.6 8.9C19.4 9.5 20.4 9.3 20.9 8.5', INK, 0.45, { 'stroke-opacity': 0.7 }, 'wm-k'))
  out.push(P(ell(20.5, 8, 0.6, 0.4), { fill: C2, 'fill-opacity': 0.5 }, 'wm-k'))
  // highlights
  out.push(S('M3.8 14.6C4.6 13 6.2 12.4 7.6 12.6', SN, 0.6, { 'stroke-opacity': 0.65 }, 'wm-shine'))
  out.push(S('M15.6 6.4C16 5.4 16.8 4.8 17.8 4.6', SN, 0.6, { 'stroke-opacity': 0.65 }, 'wm-shine'))
  return out
}
