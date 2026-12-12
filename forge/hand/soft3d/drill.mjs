// forge/hand/soft3d/drill.mjs — a cordless power drill side-on, pointing right: a yellow motor housing with a pistol grip,
// a dark trigger, rubber grip and battery pack, a dark chuck and a steel bit. Replaces the teal lump.
// Roles: body c1, rubber/chuck/battery c2, steel c3. Motion: drill wm-k, chuck + bit wm-a (they nudge forward).
const N = 'drill'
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
const C1 = v('c1', '#FFC21A'), C2 = v('c2', '#2B2B2E'), C3 = v('c3', '#9AA3AD')
const BODY = 'M5.4 3.8H14.4A2.4 2.4 0 0 1 16.8 6.2V8.8A2.4 2.4 0 0 1 14.4 11.2H11.6L10.7 17.2H5.9L6.8 11.2H5.4A3.7 3.7 0 0 1 1.7 7.5A3.7 3.7 0 0 1 5.4 3.8Z'
const BATT = rr(3.6, 16.6, 9.2, 4, 1.3)
const CHUCK = 'M16.4 5.2H18.6A0.8 0.8 0 0 1 19.2 5.5L20.3 6.6V8.4L19.2 9.5A0.8 0.8 0 0 1 18.6 9.8H16.4Z'
const TRIG = 'M11.4 11.4H12.4A0.8 0.8 0 0 1 13.2 12.2V13.3A0.8 0.8 0 0 1 12.4 14.1H11Z'
export default function render() {
  const out = [['defs', {}, GR()], ...ground(11.4, 21.6, 8.6)]
  // the bit, behind the chuck
  out.push(S('M19.8 7.5H22.6', SH, 1.3, { 'stroke-opacity': 0.25 }, 'wm-a'), S('M19.6 7.5H22.4', C3, 1.2, {}, 'wm-a'))
  out.push(S('M20.6 7L21 8M21.6 7L22 8', SH, 0.35, { 'stroke-opacity': 0.5 }, 'wm-a'))
  out.push(...solid(CHUCK, C2, 'wm-a'))
  out.push(S('M17.4 5.6V9.4M18.5 5.6V9.4', SN, 0.35, { 'stroke-opacity': 0.4 }, 'wm-a'))
  out.push(P(TRIG, { fill: C2 }, 'wm-k'))
  out.push(...solid(BODY, C1, 'wm-k'))
  // rubber grip and vents
  out.push(P('M7.6 12.3H9.4L8.7 17.2H6.6Z', { fill: C2 }, 'wm-k'), P('M7.6 12.3H9.4L8.7 17.2H6.6Z', { fill: u(1) }, 'wm-k'))
  out.push(S('M4.4 6.4V8.6M5.9 6.1V8.9', C2, 0.6, { 'stroke-opacity': 0.75 }, 'wm-k'))
  out.push(S('M9 9.4H15.6', SH, 0.5, { 'stroke-opacity': 0.2 }, 'wm-k'))
  out.push(...solid(BATT, C2, 'wm-k'))
  out.push(S('M4.8 17.6H9.5', SN, 0.45, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  out.push(S('M5.4 4.8H13.8', SN, 0.6, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S('M2.8 6.6C2.6 7.4 2.7 8.3 3.1 9', SN, 0.5, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
