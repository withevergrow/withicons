// forge/hand/soft3d/potted-plant.mjs — a houseplant: five green leaves with pale midribs growing from an upright terracotta pot; replaces the tilted red box.
const N = 'potted-plant'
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
// map every point of an M/L/C path; tf() turns by deg, scales, then moves
const each = (d, g) => d.replace(/([MLC])([^MLCZ]*)/g, (m, c, s) => { const a = s.trim().split(/[\s,]+/).map(Number), o = []
  for (let i = 0; i < a.length; i += 2) o.push(...g(a[i], a[i + 1]).map(f))
  return c + o.join(' ') })
const tf = (d, deg, x = 0, y = 0, s = 1) => { const t = deg * Math.PI / 180, c = Math.cos(t) * s, k = Math.sin(t) * s; return each(d, (a, b) => [x + a * c - b * k, y + a * k + b * c]) }
// mirror about the vertical axis x = 12
const mir = d => each(d, (a, b) => [24 - a, b])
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
const POT = v('c1', '#D9774A'), C2 = v('c2', '#55B14C'), C3 = v('c3', '#36893A'), RIB = v('c4', '#CDEFB0')
const MID = 'M12 14.4C9.2 11.4 9 5.6 11.6 1.9C11.8 1.6 12.2 1.6 12.4 1.9C15 5.6 14.8 11.4 12 14.4Z'
const L1 = 'M11.8 14.6C7.6 13.8 4.4 9.8 4.7 4.4C4.7 3.9 5.1 3.7 5.5 3.9C9.8 6 12.2 10 11.8 14.6Z'
const L2 = 'M11.6 14.8C7.6 15.6 3.8 13.6 2.1 10C1.9 9.6 2.2 9.2 2.6 9.2C6.8 9 10.4 11.2 11.6 14.8Z'
export default function render() {
  return GR([
    ...ground(12, 22.2, 6.8),
    ...solid(MID, C3, 'wm-a', 0, 0.2, 0.3), S('M12 13.6V5.4', RIB, 0.5, 0.8, 'wm-a'),
    ...[L1, mir(L1)].flatMap(d => solid(d, C2, 'wm-a', 0, 0.2, 0.3)), S('M11 13.4C9.2 11.4 7.6 9 6.6 6.8M13 13.4C14.8 11.4 16.4 9 17.4 6.8', RIB, 0.5, 0.85, 'wm-a'),
    ...[L2, mir(L2)].flatMap(d => solid(d, C2, 'wm-a', 0, 0.2, 0.3)), S('M10.4 14C8.4 12.8 6.4 11.6 4.4 10.8M13.6 14C15.6 12.8 17.6 11.6 19.6 10.8', RIB, 0.5, 0.85, 'wm-a'),
    ...solid(rpoly([[6.8, 15.6], [17.2, 15.6], [15.9, 21.8], [8.1, 21.8]], [0.2, 0.2, 1, 1]), POT, 'wm-k', 1),
    F('M7 16.4H17L16.8 17.6H7.2Z', SH, 0.22),
    ...solid(rr(5.8, 13.8, 12.4, 2.8, 0.9), POT, 'wm-k', 1, 0.25, 0.3),
    shine('M7 14.8H10.4', 0.6, 0.65), shine('M8.5 18.4L8.9 20.2', 0.6, 0.45),
  ])
}
