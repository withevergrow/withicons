// forge/hand/soft3d/drone.mjs — a quadcopter seen from above at a slight tilt: a compact rounded body with a camera eye,
// four short arms and four chunky rotor discs with hubs and blades. Replaces the scattered parts with wheels.
// Roles: body c1, arms/hubs c2, status light c3, rotor discs c4. Motion: body wm-k, rotors wm-a (they pulse).
const N = 'drone'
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
const C1 = v('c1', '#E5483F'), C2 = v('c2', '#3A3F47'), C3 = v('c3', '#F2B63C'), C4 = v('c4', '#A9D8F2')
const ROT = [[5.4, 5.6], [18.6, 5.6], [5.4, 16.2], [18.6, 16.2]]
const BODY = rr(8.3, 7.4, 7.4, 7, 2.6)
export default function render() {
  const out = [['defs', {}, [...GR(0),
    ['radialGradient', { id: id(2), cx: 0.36, cy: 0.3, r: 0.8 }, [stop(0, SN, 0.85), stop(0.4, SN, 0.08), stop(0.75, SH, 0), stop(1, SH, 0.4)]]]],
    ...ground(12, 21.4, 8.4)]
  // arms
  for (const [x, y] of ROT) {
    out.push(S(`M12 10.9L${x} ${y}`, SH, 2.1, { 'stroke-opacity': 0.22 }, 'wm-k'))
    out.push(S(`M12 10.9L${x} ${y}`, C2, 1.8, {}, 'wm-k'))
  }
  // rotor discs: a thick translucent disc, its rim, blades and a hub
  for (const [x, y] of ROT) {
    const d = ell(x, y, 3.9, 2.5)
    out.push(P(mv(d, 0, 0.55), { fill: C2 }, 'wm-a'), P(d, { fill: C4 }, 'wm-a'), P(d, { fill: u(0) }, 'wm-a'))
    out.push(S(`M${f(x - 2.6)} ${f(y + 0.9)}L${f(x + 2.6)} ${f(y - 0.9)}`, C2, 0.7, { 'stroke-opacity': 0.55 }, 'wm-a'))
    out.push(P(ell(x, y, 0.85, 0.65), { fill: C2 }, 'wm-a'))
    out.push(S(`M${f(x - 2.9)} ${f(y - 0.6)}A3.9 2.5 0 0 1 ${f(x - 0.6)} ${f(y - 2.3)}`, SN, 0.5, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  }
  // body
  out.push(...solid(BODY, C1, 'wm-k'))
  out.push(S('M9.8 8.4H13.4', SN, 0.6, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  // camera eye and status light
  out.push(P(ell(12, 11.6, 1.7), { fill: C2 }, 'wm-k'), P(ell(12, 11.6, 1.7), { fill: u(2) }, 'wm-k'))
  out.push(P(ell(11.5, 11.1, 0.4), { fill: SN, 'fill-opacity': 0.9 }, 'wm-shine'))
  out.push(P(ell(12, 8.9, 0.45), { fill: C3 }, 'wm-deco'))
  return out
}
