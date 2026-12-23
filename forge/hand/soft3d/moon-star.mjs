// forge/hand/soft3d/moon-star.mjs: a warm yellow crescent with smooth rounded tips holding one solid yellow star.
const N = 'moon-star'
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
// crescent between circle (X, Y, R) and the bite (x, y, r), both tips rounded with radius t
function crescent(X, Y, R, x, y, r, t) {
  const D = Math.hypot(x - X, y - Y), ux = (x - X) / D, uy = (y - Y) / D, a = R - t, b = r + t
  const l = (a * a - b * b + D * D) / (2 * D), h = Math.sqrt(a * a - l * l)
  const c = [1, -1].map(s => [X + ux * l - uy * h * s, Y + uy * l + ux * h * s])
  const out = p => q(X + (p[0] - X) * R / a, Y + (p[1] - Y) * R / a), inn = p => q(x + (p[0] - x) * r / b, y + (p[1] - y) * r / b)
  return `M${out(c[0])}A${R} ${R} 0 1 1 ${out(c[1])}A${t} ${t} 0 0 1 ${inn(c[1])}A${r} ${r} 0 0 0 ${inn(c[0])}A${t} ${t} 0 0 1 ${out(c[0])}Z`
}
// five-pointed star with eased corners
const star = (x, y, R, r, e = 0.3) => { const p = Array.from({ length: 10 }, (_, i) => { const a = (i * 36 - 90) * Math.PI / 180, k = i % 2 ? r : R; return [x + k * Math.cos(a), y + k * Math.sin(a)] })
  const at = (a, b) => q(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e)
  return p.map((c, i) => `${i ? 'L' : 'M'}${at(c, p[(i + 9) % 10])}Q${q(...c)} ${at(c, p[(i + 1) % 10])}`).join('') + 'Z' }
const glint = (d, w = 0.7, op = 0.75) => S(d, SN, w, op, 'wm-shine')
const finish = (defs, ...parts) => [['defs', {}, defs], ...parts.flat()]
const MOON = v('c1', '#FFD04A'), STAR = v('c2', '#FFC21F')
const M = crescent(11.2, 11.9, 8.9, 15.7, 7.8, 7, 0.7)
export default function render() {
  return finish([LIT(0, WS)],
    ground(11.8, 22.9, 7.5),
    solid(M, MOON, 0, { t: 0.75, n: 8, sh: WS }),
    [glint('M4.2 11.6Q4.4 8.6 6.4 6.6', 0.8)],
    solid(star(16.9, 7.4, 4.2, 2.3), STAR, 0, { t: 0.5, cls: 'wm-s', sh: WS }))
}
