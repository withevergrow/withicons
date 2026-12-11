// forge/hand/soft3d/sleigh.mjs — Santa's sleigh side-on: a red cabin with a tall back, gold trim and a front scroll, a gold curled runner on struts, and a tied gift sack in the seat; replaces the pieces that read as a chair.
const N = 'sleigh'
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
const RED = v('c1', '#D9362F'), GOLD = v('c2', '#E9B43A'), SACK = v('c3', '#B8763E')
// cabin: tall back on the left, low seat, a front that rolls up into a scroll on the right
const BODY = 'M5.4 6.5H7.4A1.3 1.3 0 0 1 8.7 7.8V11.4H14.3C15.7 11.4 16.4 9.8 17.9 9.4C19.6 9 21.1 10.4 20.6 12C20.3 13 19.4 13.5 19 14.4C18.4 16 17 16.9 15.3 16.9H6.4A2.3 2.3 0 0 1 4.1 14.6V7.8A1.3 1.3 0 0 1 5.4 6.5Z'
const SACKD = 'M9.3 11.8C8.2 9.6 8.9 6.9 10.9 6.2L10.5 4.7C11.3 3.9 12.7 3.9 13.5 4.7L13.1 6.2C15.1 6.9 15.8 9.6 14.7 11.8Z'
export default function render() {
  const out = [DEFS(), ...ground(12.4, 21.7, 8.4)]
  // the gift sack, sitting in the seat
  out.push(...solid(SACKD, SACK, 'wm-k'))
  out.push(S('M10.7 6.2Q12 6.75 13.3 6.2', GOLD, 0.7, {}, 'wm-k'))
  out.push(S('M10.4 8.6Q10.2 9.8 10.6 10.8', SN, 0.45, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // struts and the curled gold runner
  out.push(S('M7.6 16.8V19.4M15.2 16.8V19.4', GOLD, 1, {}, 'wm-k'))
  out.push(S('M2.6 19.6H17.6C20.1 19.6 21.6 18.1 21.3 16.5C21.1 15.4 19.9 15.1 19.4 16', GOLD, 1.2, {}, 'wm-k'))
  out.push(S('M2.6 19.6H17.6C20.1 19.6 21.6 18.1 21.3 16.5', SH, 1.2, { 'stroke-opacity': 0.18 }, 'wm-k'))
  out.push(S('M3.4 19.2H16.4', SN, 0.4, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  // the red cabin with its gold trim and front scroll
  out.push(...solid(BODY, RED, 'wm-k', 1))
  out.push(S('M5.3 15.2H16.4C17.4 15.2 18 14.6 18.4 13.6', GOLD, 0.75, {}, 'wm-k'))
  out.push(S('M18.4 12.2A1.15 1.15 0 1 1 19.3 13.3', GOLD, 0.75, {}, 'wm-k'))
  out.push(S('M5.2 7.9V13.6', SN, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  out.push(S('M9.4 12.4H14.2', SN, 0.5, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  out.push(P('M20.4 2.2L20.8 3.2L21.8 3.6L20.8 4L20.4 5L20 4L19 3.6L20 3.2Z', { fill: GOLD }, 'wm-deco'))
  return out
}
