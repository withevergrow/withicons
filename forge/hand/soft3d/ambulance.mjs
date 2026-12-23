// forge/hand/soft3d/ambulance.mjs — a bold white van side-on: tall box with a big raised red panel carrying a white cross, a red stripe the full length, a red siren light on the roof, cab windscreen and two dark wheels; replaces the muddy grey van with a small cross.
const N = 'ambulance'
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
const WHITE = v('c1', '#F3F5F8'), RED = v('c2', '#E0303A'), GLASS = v('c3', '#3A4660'), TINT = v('tint', '#A9D8F2')
const INK = v('ink', '#2B2F3A'), HUB = v('c4', '#C9CED6')
const BODY = 'M3.6 18.2H20.6A1.5 1.5 0 0 0 22.1 16.7V13.6A1.6 1.6 0 0 0 21.7 12.55L18.75 9A1.7 1.7 0 0 0 17.45 8.4H15.4V7A1.8 1.8 0 0 0 13.6 5.2H3.7A1.8 1.8 0 0 0 1.9 7V16.5A1.7 1.7 0 0 0 3.6 18.2Z'
const WIN = 'M16.2 9.6H17.3A0.8 0.8 0 0 1 17.9 9.9L20.05 12.5H16.2Z'
const PANEL = 'M6.7 6.2H11A1.6 1.6 0 0 1 12.6 7.8V11.4A1.6 1.6 0 0 1 11 13H6.7A1.6 1.6 0 0 1 5.1 11.4V7.8A1.6 1.6 0 0 1 6.7 6.2Z', CROSS = 'M8.85 7.7V11.5M6.95 9.6H10.75'
export default function render() {
  const out = [DEFS(), ...ground(12, 21.6, 9)]
  // siren on the roof
  out.push(...solid('M7.3 5.3V4.4A1.3 1.3 0 0 1 8.6 3.1H8.9A1.3 1.3 0 0 1 10.2 4.4V5.3Z', RED, 'wm-s'))
  out.push(S('M5.6 3.2L6.4 3.7M12.6 3.2L11.8 3.7M9.1 1.2V1.9', RED, 0.6, { 'stroke-opacity': 0.8 }, 'wm-deco'))
  // body
  out.push(...solid(BODY, WHITE, 'wm-k', 1))
  out.push(P(BODY, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': 0.2 }, 'wm-k'))
  // red stripe along the side
  out.push(P('M1.9 13.7H22.1V15.2H1.9Z', { fill: RED }, 'wm-k'))
  out.push(P('M1.9 14.75H22.1V15.2H1.9Z', { fill: SH, 'fill-opacity': 0.2 }, 'wm-k'))
  // windscreen and door line
  out.push(P(WIN, { fill: GLASS }, 'wm-k'), P(WIN, { fill: TINT, 'fill-opacity': 0.35 }, 'wm-k'))
  out.push(S('M16.7 10.4H17.4', SN, 0.45, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S('M15.4 8.6V17.6', SH, 0.35, { 'stroke-opacity': 0.25 }, 'wm-k'))
  // the red panel and its white cross
  out.push(P(mv(PANEL, 0.25, 0.4), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'), P(PANEL, { fill: RED }, 'wm-k'), P(PANEL, { fill: u(0) }, 'wm-k'))
  out.push(S(CROSS, SH, 2.3, { 'stroke-opacity': 0.55 }, 'wm-k'), S(CROSS, SN, 1.55, {}, 'wm-k'))
  // lamps
  out.push(P(ell(21.5, 13, 0.55), { fill: v('accent', '#F7C531') }, 'wm-k'))
  out.push(S('M3 6.3H13', SN, 0.6, { 'stroke-opacity': 0.9 }, 'wm-shine'))
  // wheels
  for (const x of [6.6, 17.4]) {
    out.push(P(ell(x, 18.2, 2.85), { fill: SH, 'fill-opacity': 0.45 }, 'wm-k'))
    out.push(P(ell(x, 18.4, 2.2), { fill: INK }, 'wm-k'), P(ell(x, 18.4, 2.2), { fill: u(0) }, 'wm-k'))
    out.push(P(ell(x, 18.4, 0.95), { fill: HUB }, 'wm-k'))
  }
  return out
}
