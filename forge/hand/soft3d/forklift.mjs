// forge/hand/soft3d/forklift.mjs — a toy forklift in side view: a chunky yellow body and counterweight with a cab frame and
// glass, a warning light on the roof, two big black wheels with grey hubs set under the body, a grey vertical mast at
// the front and a dark carriage with two long horizontal forks. Replaces the scattered green blob. Roles (forklift
// palettes): body c1, tyres and carriage c2, mast and hubs c3, glass tint, light accent. Motion: carriage and forks wm-a
// (nudge up).
const N = 'forklift'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a thick rounded tube along a (curved) path: wall, body, light
const tube = (d, c, w, cls, g = 1, dx = 0.35, dy = 0.45, sh = 0.3) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
const C1 = v('c1', '#F5B700'), C2 = v('c2', '#2B2B30'), C3 = v('c3', '#8A8F96'), TI = v('tint', '#CFE6F2'), AC = v('accent', '#E23B3B')
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12.4, 21.4, 10)]
  // mast behind everything at the front
  const MAST = 'M15.6 3.2C15.6 2.8 15.9 2.5 16.3 2.5H16.7C17.1 2.5 17.4 2.8 17.4 3.2V19.4H15.6Z'
  out.push(...solid(MAST, C3, 'wm-k', 1, 0.3, 0.35))
  out.push(S('M16.1 3.4V18.6', SN, 0.4, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // carriage + forks (far fork darker, behind)
  const FAR = 'M18.6 16.6H22.4C22.8 16.6 23 16.9 23 17.2C23 17.5 22.8 17.7 22.4 17.7H18.6Z'
  out.push(P(FAR, { fill: C3 }, 'wm-a'), P(FAR, { fill: SH, 'fill-opacity': 0.35 }, 'wm-a'))
  const CAR = 'M17.2 11.2H18.6V19.4H17.2Z', FORK = 'M17.2 18.2H21.9C22.4 18.2 22.6 18.5 22.6 18.8C22.6 19.2 22.4 19.4 21.9 19.4H17.2Z'
  out.push(...solid(CAR, C2, 'wm-a', 1, 0.25, 0.35, 0.2), ...solid(FORK, C3, 'wm-a', 1, 0.2, 0.3))
  out.push(S('M18.2 18.6H21.6', SN, 0.35, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // cab frame with glass and a seat
  const CAB = 'M5.2 10.4V5.2C5.2 4.5 5.7 4 6.4 4H13.4C14.1 4 14.6 4.5 14.6 5.2V10.4H13.2V5.4H6.6V10.4Z'
  out.push(P('M6.6 5.4H13.2V10.4H6.6Z', { fill: TI, 'fill-opacity': 0.7 }, 'wm-k'))
  out.push(P('M7.4 6.4L8.6 6.4L7.8 9.4L6.6 9.4Z', { fill: SN, 'fill-opacity': 0.5 }, 'wm-shine'))
  out.push(P('M7.4 10.4V8.2C7.4 7.6 7.8 7.2 8.4 7.2H9C9.4 7.2 9.6 7.5 9.6 7.8V10.4Z', { fill: C2 }, 'wm-k'))
  out.push(...solid(CAB, C1, 'wm-k', 1, 0.3, 0.35))
  // warning light
  out.push(P('M8.6 4V3.2C8.6 2.6 9 2.2 9.6 2.2C10.2 2.2 10.6 2.6 10.6 3.2V4Z', { fill: AC }, 'wm-deco'), P('M9.1 3.4C9.1 3 9.3 2.8 9.6 2.7', { fill: 'none', stroke: SN, 'stroke-width': 0.35, 'stroke-linecap': 'round' }, 'wm-shine'))
  // body with the counterweight at the back
  const BODY = 'M4.6 10H15V16.4C15 17.1 14.5 17.6 13.8 17.6H4.4C3.6 17.6 2.8 17 2.8 16.2V11.8C2.8 10.8 3.6 10 4.6 10Z'
  out.push(...solid(BODY, C1, 'wm-k', 0, 0.45, 0.55))
  out.push(S('M3.4 15.4H6.4', C2, 0.7, { 'stroke-opacity': 0.5 }, 'wm-k'))
  out.push(S('M3.4 13.6C3.4 11.6 3.8 10.7 5.2 10.6H11', SN, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  // wheels
  for (const [x, r] of [[6.4, 2.7], [13, 2.4]]) {
    out.push(...solid(ell(x, 18.6, r), C2, 'wm-k', 0, 0.25, 0.3), S(ell(x, 18.6, r - 0.3), C3, 0.35, { 'stroke-opacity': 0.55 }, 'wm-k'))
    out.push(P(ell(x, 18.6, r * 0.45), { fill: C3 }, 'wm-k'), P(ell(x, 18.6, r * 0.45), { fill: u(0) }, 'wm-k'))
    out.push(S(`M${q(x - r * 0.7, 17.9)}A${f(r * 0.75)} ${f(r * 0.75)} 0 0 1 ${q(x - r * 0.1, 16.8)}`, SN, 0.45, { 'stroke-opacity': 0.45 }, 'wm-shine'))
  }
  return out
}
