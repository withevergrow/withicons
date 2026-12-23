// forge/hand/soft3d/tree-pine.mjs — an upright pine of three stacked tiers on a brown trunk, in the voice of trees; replaces the tilted, faceted tree.
const N = 'tree-pine'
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
const C1 = v('c1', '#2F8F5B'), BARK = v('c3', '#8A5838')
const T1 = rpoly([[12, 1.4], [16.8, 8.6], [7.2, 8.6]], 0.9), T2 = rpoly([[12, 4.6], [18.6, 13.6], [5.4, 13.6]], 1), T3 = rpoly([[12, 8.4], [20.6, 19], [3.4, 19]], 1.1)
export default function render() {
  return GR([
    ...ground(12, 21.9, 7),
    ...solid(rr(10.6, 17.4, 2.8, 4.4, 0.8), BARK, 'wm-a', 1),
    ...solid(T3, C1, 'wm-k', 1), F(mv(T2, 0.2, 0.7), SH, 0.2),
    ...solid(T2, C1, 'wm-k', 1), F(mv(T1, 0.2, 0.7), SH, 0.2),
    ...solid(T1, C1, 'wm-k', 1),
    shine('M11.2 3.8L9.3 6.9', 0.65, 0.65), shine('M9.4 9.6L7.7 12', 0.65, 0.5), shine('M8 15L6 17.6', 0.65, 0.5),
  ])
}
