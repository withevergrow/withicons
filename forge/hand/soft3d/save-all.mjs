// forge/hand/soft3d/save-all.mjs: two whole floppy disks of save.mjs, one behind the other: navy bodies with the cut corner, a silver shutter and a cream label; replaces a wire bracket behind a warped disk. Roles: disks c1, shutters c2, labels c3.
const N = 'save-all'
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
// a polygon with rounded corners (one radius, or one per corner)
const rpoly = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], ri = Array.isArray(r) ? r[i] : r
  const k = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.min(ri, l / 2) / l; return `${f(p[0] + (q[0] - p[0]) * t)} ${f(p[1] + (q[1] - p[1]) * t)}` }
  return `${i ? 'L' : 'M'}${k(a)}Q${f(p[0])} ${f(p[1])} ${k(b)}`
}).join('') + 'Z'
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
const BODY = v('c1', '#2F4170'), METAL = v('c2', '#BFC7D2'), LABEL = v('c3', '#EEF1F5')
// a floppy, its upper-left corner at (x, y), 14.6 wide and tall
const disk = (x, y, c, cls) => {
  const shut = rr(x + 3.4, y + 0.1, 6.2, 4.6, 1), lab = rr(x + 2.6, y + 8, 9.4, 6.5, 1.1)
  return [...solid(rpoly([[x, y], [x + 10.8, y], [x + 14.6, y + 3.8], [x + 14.6, y + 14.6], [x, y + 14.6]], [1.8, 0.7, 0.7, 1.8, 1.8]), c, cls, { dark: 0.42 }),
    F(mv(shut, 0.1, 0.5), SH, 0.4, cls), F(shut, METAL, 1, cls), F(shut, u(1), 1, cls), F(rr(x + 6.7, y + 1.2, 1.7, 2.4, 0.5), INK, 0.8, cls),
    F(lab, LABEL, 1, cls), F(lab, u(1), 1, cls), S(`M${f(x + 4.6)} ${f(y + 10.2)}H${f(x + 10)}M${f(x + 4.6)} ${f(y + 12.3)}H${f(x + 8)}`, INK, 0.8, 0.32, cls),
    S(`M${f(x + 0.9)} ${f(y + 2)}V${f(y + 6)}`, SN, 0.6, 0.5, 'wm-shine')]
}
export default function render() {
  return fin([GR,
    ...ground(12.4, 21.9, 9.4),
    ...disk(2, 1.8, BODY, 'wm-a'),
    F(rr(2, 1.8, 14.6, 14.6, 1.8), SN, 0.22, 'wm-a'),
    F(rpoly([[6, 5], [15.7, 5], [16.5, 5.9], [16.5, 16.2], [6, 16.2]], [1.8, 0.4, 0.4, 1.4, 1.4]), SH, 0.35, 'wm-a'),
    ...disk(7, 6, BODY),
  ])
}
