// forge/hand/soft3d/bee.mjs — a honeybee side-on: a yellow body with dark stripes and a stinger, a round dark head with antennae, and two translucent white wings; replaces the blue and red toy-like bee.
const N = 'bee'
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
const BODY = v('c1', '#F5B921'), DARK = v('c2', '#2E2418'), WING = v('c3', '#EAF4FB')
// side view, facing right: striped abdomen, round head, two wings up top
const CX = 10.6, CY = 14, RX = 6.6, RY = 4.9
const yt = x => CY - RY * Math.sqrt(Math.max(0, 1 - ((x - CX) / RX) ** 2)), yb = x => 2 * CY - yt(x)
// a dark band across the body between x0 and x1, edges bowed slightly
const band = (x0, x1) => `M${f(x0)} ${f(yt(x0))}A${RX} ${RY} 0 0 1 ${f(x1)} ${f(yt(x1))}Q${f(x1 + 0.7)} ${CY} ${f(x1)} ${f(yb(x1))}A${RX} ${RY} 0 0 1 ${f(x0)} ${f(yb(x0))}Q${f(x0 + 0.7)} ${CY} ${f(x0)} ${f(yt(x0))}Z`
const wing = (cx, cy, rx, ry, rot) => {
  const a = rot * Math.PI / 180, x0 = cx - rx * Math.cos(a), y0 = cy - rx * Math.sin(a), x1 = cx + rx * Math.cos(a), y1 = cy + rx * Math.sin(a)
  return `M${f(x0)} ${f(y0)}A${rx} ${ry} ${rot} 1 1 ${f(x1)} ${f(y1)}A${rx} ${ry} ${rot} 1 1 ${f(x0)} ${f(y0)}Z`
}
export default function render() {
  const out = [DEFS(0), ...ground(11.6, 21.6, 7.4)]
  const W1 = wing(8.6, 6.9, 3.9, 2.4, -60), W2 = wing(12.6, 6.6, 3.5, 2.1, -100 + 180)
  // back wing
  out.push(P(W1, { fill: WING, 'fill-opacity': 0.75 }, 'wm-k'), P(W1, { fill: 'none', stroke: SH, 'stroke-width': 0.4, 'stroke-opacity': 0.22 }, 'wm-k'))
  // stinger
  out.push(P('M4.3 13.3L1.9 14.6L4.4 15.3Z', { fill: DARK }, 'wm-k'))
  // abdomen with stripes
  const B = ell(CX, CY, RX, RY)
  out.push(P(wall(B), { fill: BODY }, 'wm-k'), P(wall(B), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(B, { fill: BODY }, 'wm-k'))
  out.push(P(band(6.4, 8.3) + band(10.3, 12.2), { fill: DARK }, 'wm-k'))
  out.push(P(band(4.3, 4.9), { fill: DARK }, 'wm-k'))
  out.push(P(B, { fill: u(0) }, 'wm-k'))
  // head
  const H = ell(18.2, 12.6, 2.9)
  out.push(S('M18 9.9C17.9 8.1 18.6 6.6 19.6 5.9M19.4 10.1C20 8.6 21 7.6 22.2 7.3', DARK, 0.7, {}, 'wm-k'))
  out.push(P(ell(19.6, 5.9, 0.6), { fill: DARK }, 'wm-k'), P(ell(22.2, 7.3, 0.6), { fill: DARK }, 'wm-k'))
  out.push(P(wall(H), { fill: DARK }, 'wm-k'), P(H, { fill: DARK }, 'wm-k'), P(H, { fill: u(0) }, 'wm-k'))
  // a faint lit rim so the dark head still reads on a dark page
  out.push(S('M15.6 11.4A2.9 2.9 0 0 1 20.6 10.9', SN, 0.35, { 'stroke-opacity': 0.35 }, 'wm-shine'))
  out.push(P(ell(19.3, 12, 0.75), { fill: SN, 'fill-opacity': 0.9 }, 'wm-k'))
  // front wing over the body
  out.push(P(W2, { fill: WING, 'fill-opacity': 0.82 }, 'wm-k'), P(W2, { fill: 'none', stroke: SH, 'stroke-width': 0.4, 'stroke-opacity': 0.25 }, 'wm-k'))
  out.push(S('M11.7 4.6Q12.3 6.2 12.3 8.2', SN, 0.5, { 'stroke-opacity': 0.9 }, 'wm-shine'))
  out.push(S('M5.6 11.4Q7 9.8 9.2 9.3', SN, 0.6, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  return out
}
