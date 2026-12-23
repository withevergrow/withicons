// forge/hand/soft3d/french-fries.mjs — golden fries standing in a glossy red carton with a scooped front, front view. Replaces the red block with three
// black bars. Roles: carton c1, fries c2, stripe c3, inside c4. Motion: the fries wm-a (rise).
const N = 'french-fries'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// place a local M/L/C/Q path: scale k, turn by deg, move to (x, y)
const turn = (d, x, y, deg = 0, k = 1) => { const a = deg * Math.PI / 180, c = Math.cos(a) * k, s = Math.sin(a) * k
  return d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (m, p, r) => q(x + p * c - r * s, y + p * s + r * c)) }
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#DE2F23'), C2 = v('c2', '#FFC83A'), C3 = v('c3', '#FFFFFF'), C4 = v('c4', '#8C1A12'), AC = v('accent', '#E8951C')
// one fry: a square stick from (x, 16) up h, leaning by deg; a lit front, a darker side, a pale cut end
const fry = (x, h, deg) => { const at = d => turn(d, x, 16, deg), w = 1.05
  return [P(at(`M${w} 0L${w + 0.75} -0.2L${w + 0.75} ${f(-h - 0.35)}L${w} ${-h}Z`), { fill: AC }, 'wm-a'), P(at(`M${-w} 0L${-w} ${-h}L${w} ${-h}L${w} 0Z`), { fill: C2 }, 'wm-a'),
    P(at(`M${-w} ${-h}L${-w + 0.75} ${f(-h - 0.6)}L${w + 0.75} ${f(-h - 0.35)}L${w} ${-h}Z`), { fill: C2 }, 'wm-a'), P(at(`M${-w} ${-h}L${-w + 0.75} ${f(-h - 0.6)}L${w + 0.75} ${f(-h - 0.35)}L${w} ${-h}Z`), { fill: SN, 'fill-opacity': 0.55 }, 'wm-a'),
    S(at(`M-0.6 ${f(-h + 0.8)}L-0.6 ${f(-h + 4.4)}`), SN, 0.45, 0.6, 'wm-shine')] }
export default function render() {
  const BACK = 'M4.4 9.2Q12 7 19.6 9.2L18.4 16H5.6Z'
  const BOX = 'M4.2 9.6Q4 8.9 4.8 9C6.2 12.4 9 13.4 12 13.4C15 13.4 17.8 12.4 19.2 9Q20 8.9 19.8 9.6L17.9 20.2Q17.7 21.4 16.5 21.4H7.5Q6.3 21.4 6.1 20.2Z'
  return [['defs', {}, GR(1)], ...ground(12.3, 21.9, 7.6, 1.1),
    P(BACK, { fill: C4 }),
    ...fry(8, 11.8, -7), ...fry(11.2, 13.4, -2), ...fry(14.4, 12.6, 4), ...fry(6.7, 8.4, -13), ...fry(16.6, 9.4, 11), ...fry(9.7, 9.4, 2), ...fry(12.9, 10.2, -3), ...fry(15.4, 7.4, 6),
    P(mv(BOX, 0, -0.7), { fill: SH, 'fill-opacity': 0.16 }),
    ...solid(BOX, C1, 'wm-k', 1, 0.45, 0.45, 0.34),
    P('M5.4 16.4Q12 18 18.6 16.4L18.25 18.4Q12 20 5.75 18.4Z', { fill: C3 }), P('M5.4 16.4Q12 18 18.6 16.4L18.25 18.4Q12 20 5.75 18.4Z', { fill: u(1) }),
    S('M5.1 10.8C6.6 13.2 9.2 14.2 12 14.2C13.4 14.2 14.6 14 15.8 13.5', SN, 0.5, 0.65, 'wm-shine'), S('M5.6 13.2L6 15.4', SN, 0.6, 0.55, 'wm-shine')]
}
