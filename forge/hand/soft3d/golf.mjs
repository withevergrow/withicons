// forge/hand/soft3d/golf.mjs — a red flag waving on a pin in the hole of a green oval putting green, with a white dimpled ball beside it; replaces the purple flag, yellow disc and black ball that merged.
const N = 'golf'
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
const FLAG = v('c1', '#E2272F'), GREEN = v('c2', '#4E9F3D'), BALL = v('c3', '#F7F7F2'), HOLE = v('c4', '#2E2E2E'), PIN = v('ink', '#6A7282')
export default function render() {
  const out = [DEFS(), ...ground(12, 21.6, 9.4)]
  // putting green: a raised oval turf with the hole
  const G = ell(12, 19.1, 9.6, 2.8)
  out.push(P(mv(G, 0, 0.7), { fill: GREEN }, 'wm-k'), P(mv(G, 0, 0.7), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(G, { fill: GREEN }, 'wm-k'), P(G, { fill: u(0) }, 'wm-k'))
  out.push(P(ell(8, 19.3, 1.9, 0.7), { fill: HOLE }, 'wm-k'))
  // pin
  out.push(S('M8 19.3V2.6', PIN, 1, {}, 'wm-k'), S('M7.75 18.6V3.2', SN, 0.35, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  // the flag, waving off the pin
  const F = 'M8.4 2.6C11 2.4 12.6 4 15 3.6C16 3.45 17 3 17.6 2.7V9.3C16.9 9.7 16 10 15 10.1C12.6 10.4 11 8.8 8.4 9.1Z'
  out.push(...solid(F, FLAG, 'wm-k', 1))
  out.push(S('M9.2 3.6C11.2 3.5 12.6 4.8 14.6 4.6', SN, 0.5, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  // the ball beside the hole
  const B = ell(15.6, 17.3, 2.15)
  out.push(...solid(B, BALL, 'wm-a'))
  out.push(P(ell(16.4, 17.6, 0.3) + ell(15.5, 18.4, 0.3) + ell(16.7, 16.6, 0.25), { fill: SH, 'fill-opacity': 0.22 }, 'wm-a'))
  out.push(S('M14.3 16.6A1.5 1.5 0 0 1 15.2 15.8', SN, 0.5, { 'stroke-opacity': 0.95 }, 'wm-shine'))
  return out
}
