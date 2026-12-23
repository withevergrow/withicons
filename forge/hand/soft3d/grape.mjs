// forge/hand/soft3d/grape.mjs — a full bunch of glossy purple grapes, ten round berries in rows tapering to one, with a brown stem and a
// green vine leaf. Replaces the flat cloud with slots. Roles: berries c1, leaf c2, stem c3, light c4. Motion: stem and leaf wm-a.
const N = 'grape'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#7B3FB5'), C2 = v('c2', '#55A23F'), C3 = v('c3', '#7A4E2B'), C4 = v('c4', '#EBD9FA')
const berry = (x, y, r = 2.75) => [P(ell(x + 0.2, y + 0.3, r), { fill: SH, 'fill-opacity': 0.4 }), P(ell(x, y, r), { fill: C1 }), P(ell(x, y, r), { fill: u(2) }),
  S(`M${q(x - r * 0.58, y - r * 0.08)}Q${q(x - r * 0.5, y - r * 0.5)} ${q(x - r * 0.08, y - r * 0.6)}`, C4, 0.55, 0.9, 'wm-shine')]
export default function render() {
  const LEAF = 'M12.6 5.4C12.4 3.8 13 2.8 14.2 2.6C14.6 1.6 15.8 1.2 16.8 1.8C17.8 1.2 19 1.6 19.4 2.6C20.6 2.8 21 4 20.4 5C20.4 6.2 19.4 6.8 18.4 6.6C17.6 7.6 16.2 7.6 15.4 6.8C14.2 7.2 13 6.6 12.6 5.4Z'
  const rows = [[[8.7, 6.7], [12, 6.2], [15.2, 6.9]], [[5.7, 9.6], [18.3, 9.6]], [[9.9, 9.9], [14.1, 9.9]], [[7.8, 13.2], [12, 13.4], [16.2, 13.2]], [[9.9, 16.7], [14.1, 16.7]], [[12, 19.4]]]
  return [['defs', {}, GR(1, 2)], ...ground(12.2, 22, 5.6, 1),
    ...rows.flat().map(([x, y]) => berry(x, y)).flat(),
    S('M12 5.4C12 4.2 11.6 3 10.6 2.2', C3, 1.3, null, 'wm-a'), S('M11.6 4.4C11.4 3.6 11 3 10.5 2.5', SN, 0.4, 0.45, 'wm-shine'),
    ...solid(LEAF, C2, 'wm-a', 1, 0.3, 0.4), S('M13.2 5.3C15 5 17 4.2 18.8 3.4M15.4 4.8L15.4 3.2M16.8 4.3L17.8 5.6', SN, 0.4, 0.55, 'wm-shine')]
}
