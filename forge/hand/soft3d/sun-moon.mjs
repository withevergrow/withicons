// forge/hand/soft3d/sun-moon.mjs: a complete rayed sun with a complete crescent moon standing in front of it, day and night in one.
const N = 'sun-moon'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const WS = v('shadow', '#A8480A') // warm shade: yellow turns to amber, never to grey
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a = 1) => ['stop', a === 1 ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute M L Q A Z path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLQA])([^MLQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 4) => Array.from({ length: n + 1 }, (_, i) => mv(d, dx * i / n, dy * i / n)).join('')
const ground = (x, y, rx, ry = 0.7) => [1, 0.8, 0.58].map((a, i) => P(ell(x, y, rx * a, ry * a), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.11][i] }, 'wm-shadow'))
// light on a round form: a glow at the upper left, the shade colour gathering at the lower right
const LIT = (n, shade, a = 0.42, glow = 0.72) => ['radialGradient', { id: id(n), cx: 0.35, cy: 0.3, r: 0.8 }, [stop(0, SN, glow), stop(0.42, SN, 0), stop(0.5, shade, 0), stop(1, shade, a)]]
// a complete filled object: thickness to the lower right in its own colour, a darker rim of the same colour, face, light g
const solid = (d, col, g, { t = 0.6, n = 5, cls = 'wm-k', sh = SH, ws = 0.32, rim = 0.4 } = {}) => { const W = wall(d, t, t, n); return [
  P(W, { fill: col, stroke: col, 'stroke-width': rim, 'stroke-linejoin': 'round' }, cls), S(W, sh, rim, ws, cls), P(W, { fill: sh, 'fill-opacity': ws }, cls), P(d, { fill: col }, cls), P(d, { fill: url(g) }, cls)] }
// rounded bar w thick from (x, y) to (u, z), ends included
const bar = (x, y, u, z, w) => { const l = Math.hypot(u - x, z - y), h = w / 2, c = (u - x) / l * h, s = (z - y) / l * h
  return `M${q(x + c + s, y + s - c)}L${q(u - c + s, z - s - c)}A${h} ${h} 0 0 1 ${q(u - c - s, z - s + c)}L${q(x + c - s, y + s + c)}A${h} ${h} 0 0 1 ${q(x + c + s, y + s - c)}Z` }
// whole rounded rays around (x, y), from r0 to r1: one shared thickness, then every ray's own face
const rays = (x, y, r0, r1, w, deg, col, g, cls = 'wm-k') => {
  const B = deg.map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return bar(x + c * r0, y + s * r0, x + c * r1, y + s * r1, w) })
  return [...solid(B.join(''), col, g, { t: 0.4, n: 2, cls, sh: WS, rim: 0.25 }).slice(0, -1), ...B.map(d => P(d, { fill: url(g) }, cls))] }
const ROD = (n, shade, x2 = 1) => ['linearGradient', { id: id(n), x1: 0, y1: 0, x2, y2: 1 }, [stop(0, SN, 0.45), stop(0.5, SN, 0), stop(1, shade, 0.28)]]
// crescent between circle (X, Y, R) and the bite (x, y, r), both tips rounded with radius t
function crescent(X, Y, R, x, y, r, t) {
  const D = Math.hypot(x - X, y - Y), ux = (x - X) / D, uy = (y - Y) / D, a = R - t, b = r + t
  const l = (a * a - b * b + D * D) / (2 * D), h = Math.sqrt(a * a - l * l)
  const c = [1, -1].map(s => [X + ux * l - uy * h * s, Y + uy * l + ux * h * s])
  const out = p => q(X + (p[0] - X) * R / a, Y + (p[1] - Y) * R / a), inn = p => q(x + (p[0] - x) * r / b, y + (p[1] - y) * r / b)
  return `M${out(c[0])}A${R} ${R} 0 1 1 ${out(c[1])}A${t} ${t} 0 0 1 ${inn(c[1])}A${r} ${r} 0 0 0 ${inn(c[0])}A${t} ${t} 0 0 1 ${out(c[0])}Z`
}
const glint = (d, w = 0.7, op = 0.75) => S(d, SN, w, op, 'wm-shine')
const finish = (defs, ...parts) => [['defs', {}, defs], ...parts.flat()]
const SUN = v('c1', '#FFC938'), RAY = v('c3', '#FF9F1C')
const MOON = v('c4', '#FFE68F')
const M = crescent(15.3, 14.7, 6.7, 18.5, 11.7, 5.2, 0.5)
export default function render() {
  return finish([LIT(0, WS), ROD(1, WS), ],
    ground(14.8, 22.9, 6.5),
    rays(8.9, 8.9, 5.4, 8.1, 1.7, [0, 135, 180, 225, 270, 315], RAY, 1),
    solid(ell(8.9, 8.9, 4.4), SUN, 0, { sh: WS, rim: 0.3 }),
    [glint('M6 7.7Q6.5 6.4 7.8 5.8')],
    solid(M, MOON, 0, { t: 0.65, n: 7, sh: WS }),
    [glint('M9.9 14.6Q10 12.6 11 11.3')])
}
