// forge/hand/soft3d/sliders-horizontal.mjs: three straight slate rails, each with the round blue knob (wm-a) of settings-2.mjs; replaces lumpy rails cut by rings. Roles: knobs c1, knob cores c2, rails c3.
const N = 'sliders-horizontal'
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
// light from the upper left on a face (0), diagonal light on flat slabs (1)
const GR = ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.52), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
]]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0] = ['defs', {}, out[0][2].filter(g => s.includes(`#${g[1].id})`))]; return out }
const KNOB = v('c1', '#3D7BF7'), CORE = v('c2', '#E6EAF0'), RAIL = v('c3', '#7C8696')
const rail = y => [F(mv(rr(2, y - 1.2, 20, 2.4, 1.2), 0.1, 0.4), RAIL), F(mv(rr(2, y - 1.2, 20, 2.4, 1.2), 0.1, 0.4), SH, 0.34), F(rr(2, y - 1.2, 20, 2.4, 1.2), RAIL), F(rr(2, y - 1.2, 20, 2.4, 1.2), SH, 0.12), S(`M3.4 ${f(y - 0.6)}H20.6`, SH, 0.5, 0.3), S(`M3.4 ${f(y + 0.75)}H20.6`, SN, 0.4, 0.45, 'wm-shine')]
const knob = (x, y) => [F(ell(x + 0.45, y + 0.95, 3.05), SH, 0.2, 'wm-a'), ...solid(ell(x, y, 3), KNOB, 'wm-a', { dx: 0.2, dy: 0.45 }), F(ell(x, y, 1.25), CORE, 1, 'wm-a'), F(ell(x, y, 1.25), u(1), 1, 'wm-a'), S(`M${f(x - 2.1)} ${f(y - 0.9)}A2.3 2.3 0 0 1 ${f(x - 0.8)} ${f(y - 2.15)}`, SN, 0.55, 0.65, 'wm-shine')]
export default function render() {
  return fin([GR,
    ...ground(12, 22.4, 9),
    ...rail(4.6), ...rail(11.6), ...rail(18.6),
    ...knob(15.8, 4.6), ...knob(7.4, 11.6), ...knob(14.4, 18.6),
  ])
}
