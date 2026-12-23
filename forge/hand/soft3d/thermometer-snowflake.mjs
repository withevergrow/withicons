// forge/hand/soft3d/thermometer-snowflake.mjs: an icy blue snowflake beside a glass thermometer whose blue column stands low.
const N = 'thermometer-snowflake'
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
// six arms r long, each with two branches len long that leave it at b
const flake = (x, y, r, b, len) => [30, 90, 150, 210, 270, 330].map(a => {
  const p = (d, e) => q(x + d * Math.cos(a * Math.PI / 180) - e * Math.sin(a * Math.PI / 180), y + d * Math.sin(a * Math.PI / 180) + e * Math.cos(a * Math.PI / 180))
  return `M${q(x, y)}L${p(r, 0)}M${p(b + len / 2, len * 0.87)}L${p(b, 0)}L${p(b + len / 2, -len * 0.87)}` }).join('')
const glint = (d, w = 0.7, op = 0.75) => S(d, SN, w, op, 'wm-shine')
// glass thermometer on the axis x: tube, bulb and a liquid column rising to y = top
const THERMO = (x, top, C, LQ, EDGE, g, gl) => {
  const B = `M${q(x - 2.6, 13.6)}L${q(x - 2.6, 4.9)}A2.6 2.6 0 0 1 ${q(x + 2.6, 4.9)}L${q(x + 2.6, 13.6)}A4.3 4.3 0 1 1 ${q(x - 2.6, 13.6)}Z`
  const W = wall(B, 0.6, 0.6)
  return [S(W, EDGE, 0.6, 0.9), P(W, { fill: C }), P(W, { fill: SH, 'fill-opacity': 0.26 }), P(B, { fill: C }), P(B, { fill: url(g) }), S(B, EDGE, 0.35, 0.75),
    S(`M${q(x, 5.2)}L${q(x, 16)}`, SH, 2.3, 0.13),
    S(`M${q(x, top)}L${q(x, 16)}`, LQ, 2.3, 1, LC), P(ell(x, 17.03, 3), { fill: LQ }, LC), P(ell(x, 17.03, 3), { fill: url(gl) }, LC),
    glint(`M${q(x - 0.45, top + 0.2)}L${q(x - 0.45, 13.2)}`, 0.45, 0.45), glint(`M${q(x - 1.75, 5)}L${q(x - 1.75, 11.5)}`, 0.55, 0.95), P(ell(x - 1.1, 15.9, 0.65, 0.5), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine')]
}
const finish = (defs, ...parts) => [['defs', {}, defs], ...parts.flat()]
const LC = 'wm-k'
const GLASS = v('c1', '#EAF3FB'), COLD = v('c2', '#2F86EA'), ICE = v('c3', '#7CC8F6'), EDGE = v('shadow', '#6F87A3')
export default function render() {
  return finish([LIT(0, SH, 0.1, 0.8), LIT(1, SH, 0.3, 0.5), LIT(2, SH, 0.18, 0.6)],
    ground(15.5, 22.8, 6.6),
    tube(flake(7, 9.6, 5.9, 3.9, 1.25), 1.3, ICE, 2, { cls: 'wm-a', t: 0.32, rim: 0.3 }),
    THERMO(17, 11.2, GLASS, COLD, EDGE, 0, 1))
}
