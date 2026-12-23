// forge/hand/soft3d/umbrella-off.mjs: the open umbrella of umbrella.mjs, exactly the same canopy, tip and hooked handle, whole, with the
// red off badge resting on its lower-right canopy edge. Roles (umbrella-off palettes): canopy c1, middle panel c3, handle c4,
// badge accent. Motion: umbrella wm-k + wm-a (rock), badge wm-s (draw).
const N = 'umbrella-off'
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
// a complete filled object: thickness to the lower right in its own colour, a darker rim of the same colour, face, light g
const solid = (d, col, g, { t = 0.6, n = 5, cls = 'wm-k', sh = SH, ws = 0.32, rim = 0.4 } = {}) => { const W = wall(d, t, t, n); return [
  P(W, { fill: col, stroke: col, 'stroke-width': rim, 'stroke-linejoin': 'round' }, cls), S(W, sh, rim, ws, cls), P(W, { fill: sh, 'fill-opacity': ws }, cls), P(d, { fill: col }, cls), P(d, { fill: url(g) }, cls)] }
// a complete rounded rod along d, w thick: the same build as solid(), drawn with one stroke so it has no seams
const tube = (d, w, col, g, { t = 0.5, cls = 'wm-k', sh = SH, ws = 0.32, rim = 0.4 } = {}) => { const W = wall(d, t, t); return [
  S(W, col, w + rim, 1, cls), S(W, sh, w + rim, ws, cls), S(d, col, w, 1, cls), ...(g === undefined ? [] : [S(d, url(g), w, 1, cls)])] }
const glint = (d, w = 0.7, op = 0.75) => S(d, SN, w, op, 'wm-shine')
const finish = (defs, ...parts) => [['defs', {}, defs], ...parts.flat()]
const CANOPY = v('c1', '#F2504B'), PALE = v('c3', '#FFD27A'), WOOD = v('c4', '#B9783F')
const SC = 'A3.6 3.6 0 0 0 15.9 12.4A4.6 4.6 0 0 0 8.1 12.4A3.6 3.6 0 0 0 2.3 12.4Z'
const DOME = 'M2.3 12.4A9.7 9.5 0 0 1 21.7 12.4' + SC, MIDDLE = 'M12 2.9Q8.5 6 8.1 12.4A4.6 4.6 0 0 1 15.9 12.4Q15.5 6 12 2.9Z'
// the family's "off" badge (as on camera-off): a glossy red button with a white bar and ring, resting on the whole object
const RED = v('accent', '#E8392E'), BTN = ['radialGradient', { id: id(9), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]]
const badge = (x, y, r = 3.3) => {
  const disc = ell(x, y, r), W = [1, 2, 3].map(i => mv(disc, 0.35 * i / 3, 0.65 * i / 3)).join(''), s = 'wm-s'
  const bar = (d, c, w, o) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round' }, o === 0.55 ? 'wm-shine' : s)
  return [P(ell(x + 0.45, y + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, s), P(ell(x + 0.25, y + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, s),
    P(ell(x, y, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, s), P(W, { fill: RED }, s), P(W, { fill: SH, 'fill-opacity': 0.3 }, s), P(disc, { fill: RED }, s), P(disc, { fill: url(9) }, s),
    bar(`M${q(x - r * 0.5, y + r * 0.5)}L${q(x + r * 0.5, y - r * 0.5)}`, SH, 1.35, 0.25), bar(`M${q(x - r * 0.52, y + r * 0.42)}L${q(x + r * 0.48, y - r * 0.58)}`, SN, 1.3, 1),
    bar(`M${q(x - r * 0.62, y - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${q(x - r * 0.15, y - r * 0.66)}`, SN, 0.45, 0.55)]
}
export default function render() {
  return finish([LIT(0, SH, 0.26, 0.6), LIT(1, SH, 0.2, 0.4), BTN],
    ground(11.5, 22.9, 6.5),
    tube('M12 9L12 18.8A2.2 2.2 0 0 1 7.6 18.8', 1.6, WOOD, 1, { cls: 'wm-a' }),
    tube('M12 1.7L12 3.2', 1.3, WOOD, undefined, { t: 0.35 }),
    solid(DOME, CANOPY, 0, { t: 0.65, n: 10, rim: 0.5 }),
    [P(MIDDLE, { fill: PALE }), P(MIDDLE, { fill: url(0) }), glint('M4.4 9.2Q5.5 6.4 8 4.9', 0.7)],
    badge(18.9, 14))
}
