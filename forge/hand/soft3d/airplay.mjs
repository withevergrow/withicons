// forge/hand/soft3d/airplay.mjs — AirPlay in the puffy cast/screen-share voice: a chunky rounded screen frame open at the
// bottom middle, with a solid triangle rising from that gap into the screen, contact shadow and upper-left light.
// Roles: frame c1, triangle c2. Motion: frame wm-k, triangle wm-a (it nudges up).
const N = 'airplay'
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
const C1 = v('c1', '#8A66DE'), C2 = v('c2', '#5BB8E8')
const FRAME = 'M8.2 17H4.5A2.5 2.5 0 0 1 2 14.5V5.5A2.5 2.5 0 0 1 4.5 3H19.5A2.5 2.5 0 0 1 22 5.5V14.5A2.5 2.5 0 0 1 19.5 17H15.8V14.2H19.2V5.8H4.8V14.2H8.2Z'
const TRI = 'M12 11.6C12.3 11.6 12.55 11.75 12.7 11.97L17.25 18.85C17.6 19.4 17.2 20.1 16.55 20.1H7.45C6.8 20.1 6.4 19.4 6.75 18.85L11.3 11.97C11.45 11.75 11.7 11.6 12 11.6Z'
export default function render() {
  return [
    ['defs', {}, GR(0)],
    ...ground(12, 21.4, 8.6),
    ...solid(FRAME, C1, 'wm-k'),
    S('M4.6 4.2H16', SN, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'),
    S('M3.2 6V12.5', SN, 0.5, { 'stroke-opacity': 0.45 }, 'wm-shine'),
    P('M4.8 5.8H19.2V7H4.8Z', { fill: SH, 'fill-opacity': 0.14 }, 'wm-k'),
    ...solid(TRI, C2, 'wm-a'),
    S('M11.6 13L8.3 18', SN, 0.5, { 'stroke-opacity': 0.7 }, 'wm-shine'),
  ]
}
