// forge/hand/soft3d/thandai.mjs — a tall glass of milky pink thandai with a green straw, almond slivers and rose petals floating on top; replaces the tilted pink tumbler that read as a bag.
const N = 'thandai'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a top-down tone (1)
const DEFS = (...k) => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 0.3, y2: 1 }, [stop(0, SN, 0.4), stop(0.35, SN, 0.04), stop(0.65, SH, 0), stop(1, SH, 0.3)]],
].filter((_, i) => !k.length || k.includes(i))]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, extra = {}) => [P(wall(d), { fill: c, ...extra }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28, ...extra }, cls), P(d, { fill: c, ...extra }, cls), P(d, { fill: u(g), ...extra }, cls)]
const MILK = v('c1', '#F6A9C4'), STRAW = v('c2', '#4FB463'), PETAL = v('c3', '#E2407A'), NUT = v('c4', '#C98A4B')
const GLASS = v('tint', '#DCE6F0')
const CUP = 'M5.75 4H18.25L16.75 19.75A1.75 1.75 0 0 1 15 21.25H9A1.75 1.75 0 0 1 7.25 19.75Z'
const DRINK = 'M6.75 8.5H17.25L15.95 19.5A1.1 1.1 0 0 1 14.85 20.5H9.15A1.1 1.1 0 0 1 8.05 19.5Z'
// an almond: a little pointed oval lying from (x0, y0) to (x1, y1)
const almond = (x0, y0, x1, y1, w) => {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l * w, ny = dx / l * w
  return `M${f(x0)} ${f(y0)}Q${f(mx + nx)} ${f(my + ny)} ${f(x1)} ${f(y1)}Q${f(mx - nx)} ${f(my - ny)} ${f(x0)} ${f(y0)}Z`
}
export default function render() {
  return [
    DEFS(), ...ground(12.3, 21.9, 6.4),
    // glass back wall
    P(CUP, { fill: GLASS, 'fill-opacity': 0.55 }, 'wm-k'),
    // straw, standing in the drink
    S('M13.4 15L16.6 1.6', STRAW, 1.35, {}, 'wm-k'),
    S('M14.95 5.6L16.25 1.9', SN, 0.4, { 'stroke-opacity': 0.6 }, 'wm-shine'),
    // the milky pink drink and its lit surface
    P(DRINK, { fill: MILK }, 'wm-k'), P(DRINK, { fill: u(1) }, 'wm-k'),
    P(ell(12, 8.5, 5.25, 1.05), { fill: MILK }, 'wm-k'), P(ell(12, 8.5, 5.25, 1.05), { fill: SN, 'fill-opacity': 0.35 }, 'wm-k'),
    // garnish: almond slivers and rose petals floating on top
    P(almond(7.9, 8.2, 10.4, 7.5, 0.7), { fill: NUT }, 'wm-a'),
    P(almond(15.9, 8.5, 13.7, 7.6, 0.65), { fill: NUT }, 'wm-a'),
    P('M10.9 8.6C10.6 7.2 11.6 6.4 12.6 6.6C12.7 7.6 12.1 8.5 10.9 8.6Z', { fill: PETAL }, 'wm-a'),
    P('M11.8 8.9C12.7 7.9 14 8 14.6 8.6C13.9 9.3 12.8 9.4 11.8 8.9Z', { fill: PETAL }, 'wm-a'),
    P('M9 8.9C9.3 8.3 10.2 8.2 10.6 8.6C10.2 9.1 9.5 9.2 9 8.9Z', { fill: PETAL, 'fill-opacity': 0.85 }, 'wm-a'),
    // glass front: rim, rounded edge, gloss
    P(CUP, { fill: u(0), 'fill-opacity': 0.8 }, 'wm-k'),
    P(CUP, { fill: 'none', stroke: SH, 'stroke-width': 0.45, 'stroke-opacity': 0.28, 'stroke-linejoin': 'round' }, 'wm-k'),
    P(ell(12, 4, 6.25, 0.9), { fill: 'none', stroke: SH, 'stroke-width': 0.45, 'stroke-opacity': 0.3 }, 'wm-k'),
    S('M6.6 4.2A6.25 0.9 0 0 0 17.4 4.2', SN, 0.5, { 'stroke-opacity': 0.9 }, 'wm-shine'),
    S('M7.6 6.2L8.85 18.6', SN, 0.85, { 'stroke-opacity': 0.75 }, 'wm-shine'),
    S('M16.3 9.5L15.6 17.2', SN, 0.4, { 'stroke-opacity': 0.4 }, 'wm-shine'),
  ]
}
