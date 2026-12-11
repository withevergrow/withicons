// forge/hand/soft3d/cctv.mjs — a wall-mounted bullet security camera: a light rounded body under a sun hood, a big dark
// lens ring at the front (left) with glinting glass, a red status light, and a bracket arm down to a wall plate.
// Roles: body c1, lens c2, light c3, bracket c4. Motion: whole camera wm-k (rocks on the bracket), status light wm-deco.
const N = 'cctv'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, extra = {}) => [P(wall(d), { fill: c, ...extra }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28, ...extra }, cls), P(d, { fill: c, ...extra }, cls), P(d, { fill: u(g), ...extra }, cls)]
const C1 = v('c1', '#E6E9EE'), C2 = v('c2', '#3A3F47'), C3 = v('c3', '#E5484D'), C4 = v('c4', '#A6ADB7'), INK = v('ink', '#14171C')
const BODY = 'M5 5.6H16.4A2.6 2.6 0 0 1 19 8.2V9.4A2.6 2.6 0 0 1 16.4 12H5Z'
const HOOD = 'M3.4 4.2C3.4 3.6 3.9 3.1 4.5 3.1H16.6A2.4 2.4 0 0 1 19 5.5V6.4H3.4Z'
const PLATE = rr(18.6, 12.4, 3.4, 7.6, 1.2)
export default function render() {
  const out = [['defs', {}, [...GR(),
    ['radialGradient', { id: id(2), cx: 0.36, cy: 0.3, r: 0.8 }, [stop(0, SN, 0.85), stop(0.35, SN, 0.08), stop(0.7, SH, 0), stop(1, SH, 0.4)]]]],
    ...ground(12.5, 21.5, 8)]
  // bracket: arm under the body to the wall plate
  out.push(S(mv('M13.2 12V15.6H19.2', 0.3, 0.4), SH, 2.1, { 'stroke-opacity': 0.22 }, 'wm-k'), S('M13.2 12V15.6H19.2', C4, 2.1, {}, 'wm-k'))
  out.push(S('M12.6 12.6V15', SN, 0.45, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  out.push(...solid(PLATE, C4, 'wm-k'))
  out.push(P(ell(20.3, 14.2, 0.45), { fill: SH, 'fill-opacity': 0.45 }, 'wm-k'), P(ell(20.3, 18.2, 0.45), { fill: SH, 'fill-opacity': 0.45 }, 'wm-k'))
  // body and hood
  out.push(...solid(BODY, C1, 'wm-k'))
  out.push(...solid(HOOD, C1, 'wm-k', 1))
  out.push(P('M5 6.4H19V7.1H5Z', { fill: SH, 'fill-opacity': 0.16 }, 'wm-k'))
  out.push(S('M5 4.1H15.5', SN, 0.55, { 'stroke-opacity': 0.85 }, 'wm-shine'))
  // the lens: dark ring, glass, glints
  out.push(P(wall(ell(5.4, 8.8, 3.3)), { fill: INK }, 'wm-k'))
  out.push(P(ell(5.4, 8.8, 3.3), { fill: C2 }, 'wm-k'), P(ell(5.4, 8.8, 3.3), { fill: u(0) }, 'wm-k'))
  out.push(P(ell(5.4, 8.8, 2.1), { fill: INK }, 'wm-k'), P(ell(5.4, 8.8, 2.1), { fill: u(2) }, 'wm-k'))
  out.push(P(ell(4.7, 8, 0.6), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'))
  out.push(S('M2.9 7.4A2.7 2.7 0 0 1 4.3 6', SN, 0.5, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  // status light
  out.push(P(ell(16.4, 8.9, 0.85), { fill: C3 }, 'wm-deco'), P(ell(16.15, 8.65, 0.3), { fill: SN, 'fill-opacity': 0.8 }, 'wm-deco'))
  return out
}
