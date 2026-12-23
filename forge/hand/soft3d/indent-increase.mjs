// forge/hand/soft3d/indent-increase.mjs: four crisp rows, the middle two set in, and one clean amber arrow (wm-a, head style of arrow-right.mjs) pointing right at them. Roles: rows c1, arrow c2.
const N = 'indent-increase'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}) }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the thickness towards the lower right
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness wall (its colour, shaded), the face, its light (gradient g), a faint rim
const solid = (d, c, cls = 'wm-k', { g = 0, dx = 0.35, dy = 0.7, rim = 0.16, dark = 0.34 } = {}) => {
  const w = wall(d, dx, dy)
  return [F(w, c, 1, cls), F(w, SH, dark, cls), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, INK, 0.3, rim, cls)] : [])]
}
// a crisp list row with softly squared ends
const bar = (x0, x1, y, c, h = 3) => [...solid(rr(x0, y - h / 2, x1 - x0, h, 1.1), c, 'wm-k', { dx: 0.3, dy: 0.6 }), S(`M${f(x0 + 1.1)} ${f(y - h / 2 + 0.6)}H${f(x0 + (x1 - x0) * 0.5)}`, SN, 0.5, 0.7, 'wm-shine')]
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const BAR = v('c1', '#4F86F0'), ARR = v('c2', '#F5A93B')
// the arrow in the head style of arrow-right.mjs: round strokes of one even width, shaft and head in one path so no layer shows a seam
const tube = (d, c, w) => {
  const at = (k, x, y) => [S(mv(d, x, y), c, w * k, 1, 'wm-a'), S(mv(d, x, y), SN, w * k, 0.3, 'wm-a')]
  return [...[0.3, 0.6].map(k => S(mv(d, k * 0.6, k * 1.3), c, w, 1, 'wm-a')), ...[0.6].map(k => S(mv(d, k * 0.6, k * 1.3), SH, w, 0.36, 'wm-a')),
    ...at(1, 0, 0), S(mv(d, 0.09, 0.1), c, w * 0.84, 1, 'wm-a'), S(mv(d, -0.1, -0.12), SN, w * 0.44, 0.16, 'wm-a')]
}
export default function render() {
  return fin([GR,
    ...ground(12, 22.2, 9.6),
    ...bar(1.8, 21.6, 3.4, BAR), ...bar(12.4, 21.6, 8.8, BAR), ...bar(12.4, 21.6, 14.2, BAR), ...bar(1.8, 21.6, 19.6, BAR),
    ...tube('M2.9 11.4H9.4M6.6 8.6L9.4 11.4L6.6 14.2', ARR, 2.7),
    S('M3 10.8H6.2', SN, 0.5, 0.75, 'wm-shine'),
  ])
}
