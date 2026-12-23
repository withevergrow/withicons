// forge/hand/soft3d/trees.mjs — a small grove: the tiered pine of tree-pine in front of the billowing round tree of tree-deciduous, on brown trunks.
const N = 'trees'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// a polygon with rounded corners (one radius, or one per corner)
const rpoly = (pts, r) => pts.map((p, i) => { const a = pts.at(i - 1), b = pts[(i + 1) % pts.length], R = Array.isArray(r) ? r[i] : r
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), ux = (a[0] - p[0]) / la, uy = (a[1] - p[1]) / la, wx = (b[0] - p[0]) / lb, wy = (b[1] - p[1]) / lb
  const h = Math.acos(Math.max(-1, Math.min(1, ux * wx + uy * wy))) / 2, t = Math.min(R / Math.tan(h), la * 0.5, lb * 0.5), q = f(t * Math.tan(h)), cw = ux * wy - uy * wx < 0 ? 1 : 0
  return `${i ? 'L' : 'M'}${f(p[0] + ux * t)} ${f(p[1] + uy * t)}A${q} ${q} 0 0 ${cw} ${f(p[0] + wx * t)} ${f(p[1] + wy * t)}` }).join('') + 'Z'
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCHVA])([^MLCHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy) => [1, 2, 3].map(i => mv(d, dx * i / 3, dy * i / 3)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.25 * k), SH, o, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = n => { const s = JSON.stringify(n); return [['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter(g => s.includes(`#${g[1].id})`))], ...n] }
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx = 0.35, dy = 0.5, sh = 0.28) => [F(wall(d, dx, dy), c, 1, cls), F(wall(d, dx, dy), SH, sh, cls), F(d, c, 1, cls), F(d, u(g), 1, cls)]
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
const PINE = v('c1', '#2F8F5B'), LEAF = v('c2', '#5DB548'), BARK = v('c3', '#8A5838')
const T1 = rpoly([[7.4, 2.6], [11.2, 8.6], [3.6, 8.6]], 0.8), T2 = rpoly([[7.4, 5.4], [12.3, 13], [2.5, 13]], 0.9), T3 = rpoly([[7.4, 8.8], [13.3, 18.2], [1.5, 18.2]], 1)
const CROWN = ell(13.6, 10.4, 3.5) + ell(19, 10.4, 3.5) + ell(16.3, 6.8, 4) + ell(16.3, 11.2, 3.5)
export default function render() {
  return GR([
    ...ground(12, 21.9, 9.8),
    ...solid('M15 13H17.6C17.6 16 17.9 18.8 18.8 20.8C19 21.4 18.7 21.8 18.2 21.8H14.4C13.9 21.8 13.6 21.4 13.8 20.8C14.7 18.8 15 16 15 13Z', BARK, 'wm-k', 1),
    F('M15 13H17.6V16.4C16.6 16.3 15.7 16 14.9 15.5Z', SH, 0.25),
    ...solid(CROWN, LEAF),
    S('M15.6 13C16.6 13.4 17.8 13.2 18.7 12.4M18.6 8.8C19.4 8.6 20.2 8.9 20.8 9.5', SH, 0.55, 0.2),
    shine('M13.6 6.2C14 4.9 15 4.1 16.3 3.9', 0.75, 0.75),
    ...solid(rr(6.2, 16.8, 2.4, 5, 0.7), BARK, 'wm-k', 1),
    ...solid(T3, PINE, 'wm-k', 1), F(mv(T2, 0.2, 0.6), SH, 0.2),
    ...solid(T2, PINE, 'wm-k', 1), F(mv(T1, 0.2, 0.6), SH, 0.2),
    ...solid(T1, PINE, 'wm-k', 1),
    shine('M6.6 4.8L5.3 7', 0.6, 0.65), shine('M5.3 9.6L4.2 11.4', 0.6, 0.5), shine('M4.6 14.6L3.4 16.6', 0.6, 0.5),
  ])
}
