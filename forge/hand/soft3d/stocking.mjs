// forge/hand/soft3d/stocking.mjs — a red Christmas stocking with a white fluffy cuff, white heel and toe patches, a curved foot pointing right and a gold hanging loop; replaces the boot-like generated lump.
const N = 'stocking'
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
const RED = v('c1', '#E5483F'), WHITE = v('c2', '#F3F5F8'), GOLD = v('c3', '#E9B43A')
const LEG = 'M7.5 6.5H14.75V11.75C14.75 12.45 15.1 13.05 15.7 13.4L18.75 15.2C20.75 16.4 20.6 19.45 18.45 20.35C17.4 20.8 16.25 20.7 15.2 20.2L10.4 17.9C8.6 17.05 7.5 15.35 7.5 13.4Z'
const HEEL = 'M7.5 13.4C7.5 15.35 8.6 17.05 10.4 17.9L11.75 18.55C12.5 16.75 11.7 14.75 10 13.95C9.2 13.6 8.35 13.45 7.5 13.4Z'
const TOE = 'M17.1 14.22L18.75 15.2C20.75 16.4 20.6 19.45 18.45 20.35C17.4 20.8 16.25 20.7 15.2 20.2C16.45 18.6 17.15 16.45 17.1 14.22Z'
const CUFF = 'M7.4 2.5H14.85A2.05 2.05 0 0 1 16.9 4.55V5.95A2.05 2.05 0 0 1 14.85 8H7.4A2.05 2.05 0 0 1 5.35 5.95V4.55A2.05 2.05 0 0 1 7.4 2.5Z'
export default function render() {
  return [
    DEFS(), ...ground(13.2, 21.7, 7),
    // hanging loop
    S('M7.6 2.7C7.1 0.9 9.6 0.6 9.6 2.6', GOLD, 0.85, {}, 'wm-k'),
    ...solid(LEG, RED, 'wm-k'),
    P(HEEL, { fill: WHITE }, 'wm-k'), P(HEEL, { fill: u(1) }, 'wm-k'),
    P(TOE, { fill: WHITE }, 'wm-k'), P(TOE, { fill: u(1) }, 'wm-k'),
    // cuff casts a soft band on the leg
    P('M7.5 8H14.75V9.1H7.5Z', { fill: SH, 'fill-opacity': 0.22 }, 'wm-k'),
    ...solid(CUFF, WHITE, 'wm-k', 1),
    // fluffy cuff edge: soft bumps along the lower rim
    S('M6.6 7.35Q7.6 6.75 8.6 7.35Q9.6 6.75 10.6 7.35Q11.6 6.75 12.6 7.35Q13.6 6.75 14.6 7.35Q15.4 6.85 16.1 7.25', SH, 0.35, { 'stroke-opacity': 0.18 }, 'wm-k'),
    S('M6.8 3.75H13.6', SN, 0.6, { 'stroke-opacity': 0.9 }, 'wm-shine'),
    S('M8.7 10.2V13.2', SN, 0.7, { 'stroke-opacity': 0.5 }, 'wm-shine'),
    // a small gold star on the leg
    P('M11.6 10.1L12.12 11.15L13.27 11.32L12.44 12.13L12.63 13.27L11.6 12.73L10.57 13.27L10.76 12.13L9.93 11.32L11.08 11.15Z', { fill: GOLD }, 'wm-deco'),
  ]
}
