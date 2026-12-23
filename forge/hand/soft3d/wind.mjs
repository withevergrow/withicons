// forge/hand/soft3d/wind.mjs: three solid pale blue streams of air with rounded ends and full curls.
const N = 'wind'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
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
// a complete rounded rod along d, w thick: the same build as solid(), drawn with one stroke so it has no seams
const tube = (d, w, col, g, { t = 0.5, cls = 'wm-k', sh = SH, ws = 0.32, rim = 0.4 } = {}) => { const W = wall(d, t, t); return [
  S(W, col, w + rim, 1, cls), S(W, sh, w + rim, ws, cls), S(d, col, w, 1, cls), ...(g === undefined ? [] : [S(d, url(g), w, 1, cls)])] }
const glint = (d, w = 0.7, op = 0.75) => S(d, SN, w, op, 'wm-shine')
const finish = (defs, ...parts) => [['defs', {}, defs], ...parts.flat()]
const AIR = v('c1', '#8FD0F8'), LIGHT = v('c2', '#B9E2FB')
const TOP = 'M3 8L9 8A2.75 2.75 0 1 0 6.62 3.87', MID = 'M3 12.2L18 12.2A3.1 3.1 0 1 0 15.32 7.55', LOW = 'M3 16.4L13.5 16.4A2.75 2.75 0 1 1 11.12 20.53'
export default function render() {
  return finish([LIT(0, SH, 0.14, 0.45)],
    ground(12, 23.2, 7, 0.5),
    tube(TOP, 2.1, LIGHT, 0, { cls: 'wm-a', ws: 0.28 }), tube(LOW, 2.1, LIGHT, 0, { cls: 'wm-a', ws: 0.28 }),
    tube(MID, 2.3, AIR, 0, { ws: 0.28 }),
    [glint('M3.2 7.5L8.6 7.5', 0.5), glint('M3.2 11.7L14 11.7', 0.5), glint('M3.2 15.9L11 15.9', 0.5)])
}
