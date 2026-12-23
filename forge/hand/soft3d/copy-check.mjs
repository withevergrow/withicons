// forge/hand/soft3d/copy-check.mjs: the two whole sheets of copy.mjs with the green check badge (wm-s) on the lower-right corner. Roles: badge c1, page c2, back sheet and writing c3.
const N = 'copy-check'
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
// the family badge: a small raised 3D disc on the lower-right corner, with a white glyph
const badge = (c, ring, glyph, cls = 'wm-s') => {
  const x = 17.5, y = 17.5, r = 4.35
  return [F(ell(x + 0.4, y + 0.7, r + 0.15), SH, 0.3, cls), F(ell(x, y, r + 0.55), ring, 1, cls), F(ell(x, y, r + 0.55), SN, 0.55, cls),
    F(ell(x + 0.25, y + 0.55, r), c, 1, cls), F(ell(x + 0.25, y + 0.55, r), SH, 0.4, cls), F(ell(x, y, r), c, 1, cls), F(ell(x, y, r), u(0), 1, cls),
    S('M13.9 16.9A3.75 3.75 0 0 1 18.1 13.9', SN, 0.5, 0.55, cls), S(mv(glyph, 0.12, 0.28), SH, 1.25, 0.35, cls), S(glyph, SN, 1.25, 1, cls)]
}
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const PAPER = v('c2', '#F4F7FD'), BACK = v('c3', '#3F7FEE'), LINE = v('c3', '#3F7FEE'), BADGE = v('c1', '#2EB56B')
export default function render() {
  return fin([GR,
    ...ground(12.4, 21.9, 9.4),
    ...solid(rr(2.6, 1.8, 12.8, 14.6, 2.2), BACK, 'wm-a', { g: 1 }),
    S('M4.8 2.7H13', SN, 0.6, 0.6, 'wm-shine'),
    F(rr(7.4, 4.8, 7.9, 11.6, 2), SH, 0.22),
    ...solid(rr(8.2, 5.6, 12.8, 14.6, 2.2), PAPER, 'wm-k', { g: 1, dark: 0.36, rim: 0.3 }),
    S('M11.2 9.6H18', LINE, 1.3), S('M11.2 12.8H18', LINE, 1.3), S('M11.2 16H13', LINE, 1.3),
    ...badge(BADGE, PAPER, 'M15.3 17.7L16.9 19.3L19.8 15.8'),
  ])
}
