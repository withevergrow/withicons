// forge/hand/soft3d/turtle.mjs — a toy turtle walking right, seen from the side: a tall domed shell in dark green with
// raised lighter scute plates, a tan rim, a round head with an eye and a smile, four stubby legs and a little tail.
// Replaces the pale flat blob with a faint pattern. Roles (turtle palettes): scutes c1, rim c2, shell ground c3,
// skin c4. Motion: the whole turtle wm-k (rocks on its legs).
const N = 'turtle'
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
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const pol = (cx, cy, r, deg) => { const t = deg * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] }
const C1 = v('c1', '#4E8F6A'), C2 = v('c2', '#C8B27A'), C3 = v('c3', '#2E5A40'), C4 = v('c4', '#9ACFA9'), INK = v('ink', '#0E2418')
export default function render() {
  const out = [['defs', {}, GR()], ...ground(11.6, 21.3, 9.4)]
  // far legs (behind, darker), then tail, head and neck
  const legs = (xs, y0, y1) => xs.map(x => `M${q(x - 1.2, y0)}H${f(x + 1.2)}V${f(y1 - 1)}A1.2 1 0 0 1 ${q(x - 1.2, y1 - 1)}Z`).join('')
  const FAR = legs([7.6, 15.6], 14.5, 19.2)
  out.push(P(FAR, { fill: C4 }, 'wm-k'), P(FAR, { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'))
  out.push(...solid('M3.6 15.2L1.6 16.9C2.6 17.3 3.8 17 4.8 16.4Z', C4, 'wm-k', 1, 0.2, 0.3))
  const HEAD = 'M15.6 13.4C16.4 11.6 17.4 10.2 19.2 10.2C21.2 10.2 22.5 11.6 22.5 13.2C22.5 14.9 21.2 15.9 19.4 15.9C18 15.9 17 15.9 15.6 16.4Z'
  out.push(...solid(HEAD, C4, 'wm-k', 0, 0.35, 0.45))
  out.push(P(ell(20.1, 12.4, 0.62, 0.72), { fill: INK }, 'wm-k'), P(ell(20.3, 12.15, 0.2), { fill: SN }, 'wm-shine'))
  out.push(S('M20.3 14.4C20.9 14.7 21.5 14.6 21.9 14.2', INK, 0.4, { 'stroke-opacity': 0.7 }, 'wm-k'))
  // near legs
  const NEAR = legs([5.4, 13.6], 15, 20.4)
  out.push(...solid(NEAR, C4, 'wm-k', 1, 0.3, 0.3))
  // shell: the rim band, the dark dome, then raised scutes
  const RIM = 'M2.4 15.4C2.4 14.4 3 14 4 14H17.6C18.6 14 19.2 14.4 19.2 15.4C19.2 16.3 18.6 16.8 17.6 16.8H4C3 16.8 2.4 16.3 2.4 15.4Z'
  out.push(...solid(RIM, C2, 'wm-k', 1, 0.3, 0.4))
  const DOME = 'M3.2 14.6C3.2 8.6 6.6 4.6 10.8 4.6C15 4.6 18.4 8.6 18.4 14.6Z'
  out.push(...solid(DOME, C3, 'wm-k', 0, 0.35, 0.3))
  const SC = [
    'M8.4 7.6C9.5 6.4 12.1 6.4 13.2 7.6L13.9 10.4L12.6 12.2H9L7.7 10.4Z',
    'M4.6 13.3C4.6 11.2 5.2 9.4 6.1 8L7 10.8L7.8 13.3Z',
    'M17 13.3C17 11.2 16.4 9.4 15.5 8L14.6 10.8L13.8 13.3Z',
    'M9.2 13.3L9.8 13H11.8L12.4 13.3Z',
  ]
  out.push(P(mv(SC.slice(0, 3).join(''), 0.15, 0.2), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  for (const d of SC.slice(0, 3)) out.push(P(d, { fill: C1 }, 'wm-k'), P(d, { fill: u(0) }, 'wm-k'))
  // studio highlight on the dome
  out.push(S('M5.1 10.4C5.7 8.3 7 6.6 8.8 5.8', SN, 0.7, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  return out
}
