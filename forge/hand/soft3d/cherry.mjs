// forge/hand/soft3d/cherry.mjs — two glossy red cherries hanging from joined stems with one green leaf. Replaces the green tube frame with
// slotted discs. Roles: fruit c1, leaf c2, stem c3, light c4. Motion: stems and leaf wm-a, fruit wm-k, hung from (13, 3.5).
const N = 'cherry'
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
// a small leaf with a midrib
const leaf = (d, rib, c, cls = 'wm-a') => [...solid(d, c, cls, 1, 0.25, 0.35, 0.3), S(rib, SN, 0.4, 0.55, 'wm-shine')]
const C1 = v('c1', '#D9203A'), C2 = v('c2', '#4FA341'), C3 = v('c3', '#7C6A2C'), C4 = v('c4', '#FFDCDC')
// a cherry: a round body with a shallow dip where the stem goes in
const fruit = (x, y, r) => { const d = `M${q(x, y - r * 0.8)}C${q(x + r * 0.35, y - r * 1.08)} ${q(x + r, y - r * 0.9)} ${q(x + r, y + r * 0.02)}C${q(x + r, y + r * 0.62)} ${q(x + r * 0.55, y + r)} ${q(x, y + r)}C${q(x - r * 0.55, y + r)} ${q(x - r, y + r * 0.62)} ${q(x - r, y + r * 0.02)}C${q(x - r, y - r * 0.9)} ${q(x - r * 0.35, y - r * 1.08)} ${q(x, y - r * 0.8)}Z`
  return [...solid(d, C1, 'wm-k', 2, 0.35, 0.45, 0.35), P(ell(x, y - r * 0.68, r * 0.42, r * 0.16), { fill: SH, 'fill-opacity': 0.35 }),
    S(`M${q(x - r * 0.62, y + r * 0.08)}Q${q(x - r * 0.6, y - r * 0.42)} ${q(x - r * 0.24, y - r * 0.58)}`, C4, 0.95, 0.9, 'wm-shine'), S(`M${q(x + r * 0.72, y + r * 0.3)}Q${q(x + r * 0.56, y + r * 0.64)} ${q(x + r * 0.26, y + r * 0.78)}`, C4, 0.4, 0.45, 'wm-shine')] }
export default function render() {
  const LEAF = 'M13.2 3.6C14.6 1.4 17.8 1 21 3C19.4 6 15.8 6.6 13.2 3.6Z'
  const ST = 'M7.2 13C7.6 9.4 9.6 5.8 13 3.4M16.8 13.8C16.6 10 15.4 6.4 13 3.4'
  return [['defs', {}, GR(1, 2)], ...ground(12.2, 21.4, 8.8, 1.2),
    ...fruit(7.2, 16, 4.6), ...fruit(16.8, 16.6, 4.4),
    S(mv(ST, 0.3, 0.2), SH, 1, 0.3, 'wm-a'), S(ST, C3, 1.05, null, 'wm-a'), S('M7.6 11C8.2 8.6 9.6 6.4 11.6 4.6', SN, 0.35, 0.5, 'wm-shine'),
    S('M12.4 3.4L13.6 3.2', C3, 1.7, null, 'wm-a'), ...leaf(LEAF, 'M14.4 3.6C16.2 3.8 18 3.6 19.8 3.1', C2)]
}
