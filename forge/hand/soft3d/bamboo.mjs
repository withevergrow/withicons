// forge/hand/soft3d/bamboo.mjs — three clean bamboo culms of different heights, each a rounded green tube cut into
// segments by raised node rings, with three slender leaves. Replaces the dense green clump.
// Roles: culm c1, nodes/leaves c2, highlight c3. Motion: whole plant wm-k (sways from the base).
const N = 'bamboo'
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
const C1 = v('c1', '#6DBE45'), C2 = v('c2', '#2E8B3E'), C3 = v('c3', '#C8E6A0')
// culm: x, top, bottom, width, node ys
const CULMS = [[7.4, 2.6, 21, 3, [8, 14]], [13.4, 6, 21, 3, [11, 16.2]], [18.6, 10.4, 21, 2.6, [15.6]]]
const LEAVES = [
  'M6 7.6C4.6 7.4 2.9 6.4 2 4.6C3.9 4.6 5.4 5.9 6 7.6Z',
  'M14.8 10.6C15.6 8.9 17.4 7.6 19.8 7.4C19.1 9.3 17.2 10.6 14.8 10.6Z',
  'M19.8 15.2C20.4 13.8 21.4 12.8 22.6 12.4C22.4 13.9 21.4 15 19.8 15.2Z',
]
export default function render() {
  const out = [['defs', {}, GR(1)], ...ground(12.8, 21.5, 9)]
  for (const [x, t, b, w, nodes] of CULMS) {
    const d = rr(x - w / 2, t, w, b - t, w / 2 - 0.2)
    out.push(...solid(d, C1, 'wm-k', 1))
    out.push(S(`M${f(x - w / 2 + 0.75)} ${f(t + 1.2)}V${f(b - 1)}`, C3, 0.55, { 'stroke-opacity': 0.8 }, 'wm-shine'))
    for (const y of nodes) {
      const ring = rr(x - w / 2 - 0.45, y - 0.65, w + 0.9, 1.3, 0.65)
      out.push(P(mv(ring, 0.2, 0.3), { fill: SH, 'fill-opacity': 0.25 }, 'wm-k'), P(ring, { fill: C2 }, 'wm-k'))
      out.push(S(`M${f(x - w / 2 + 0.1)} ${f(y - 0.2)}H${f(x)}`, SN, 0.3, { 'stroke-opacity': 0.5 }, 'wm-shine'))
    }
  }
  for (const d of LEAVES) out.push(P(mv(d, 0.25, 0.35), { fill: SH, 'fill-opacity': 0.2 }, 'wm-k'), P(d, { fill: C2 }, 'wm-k'), P(d, { fill: u(1) }, 'wm-k'))
  return out
}
