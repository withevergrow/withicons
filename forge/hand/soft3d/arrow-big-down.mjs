// forge/hand/soft3d/arrow-big-down.mjs — a thick block arrow pointing down, softly bevelled.
// One of the soft3d arrow family: a solid of even thickness, extruded down and right: wall, lit rim, face, two soft crown
// steps, one shine. Every step is opaque and spans all parts, so shaft and head meet without a seam. Roles: c1.
const N = 'arrow-big-down'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SN = v('shine', '#FFFFFF'), SH = v('shadow', '#1D2130'), C1 = v('c1', '#F2683F'), DK = v('shadow', '#8C2410')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, ...s) => ['linearGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', x1, y1, x2, y2 }, s.map(a => stop(...a))]
// the light falls from the upper left; k lifts the crown steps
const light = (n, k, dk) => lin(n, 5.42, 1.8, 18.58, 19.8, [0, SN, 0.24 + k], [0.5, SN, 0.03 + k * 0.8], [0.5, SN, 0.03 + k * 0.8], [1, dk, 0.2 - k])
const mv = (d, dx, dy) => d.replace(/([MLCA])([^MLCAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
// close copies in one path: the thickness, without gaps
const wall = (d, dx, dy, n = 5) => Array.from({ length: n + 1 }, (_, i) => mv(d, dx * i / n, dy * i / n)).join('')
const S = (d, stroke, w, o, cls) => ['path', { d, stroke, 'stroke-width': f(w), ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const F = (d, fill, o, cls) => ['path', { d, fill, ...(o < 1 ? { 'fill-opacity': o } : {}), class: cls }]
// the outline: [x, y, corner radius], clockwise
const P = [[12,19.8,1.1],[2.6,10.4,1.1],[7.7,10.4,0.3],[7.7,1.8,1.4],[16.3,1.8,1.4],[16.3,10.4,0.3],[21.4,10.4,1.1]]
const rp = p => p.map(([x, y, r], i) => {
  const [ax, ay] = p.at(i - 1), [bx, by] = p[(i + 1) % p.length], la = Math.hypot(ax - x, ay - y), lb = Math.hypot(bx - x, by - y)
  const px = (ax - x) / la, py = (ay - y) / la, qx = (bx - x) / lb, qy = (by - y) / lb
  const t = r / Math.tan(Math.acos(px * qx + py * qy) / 2)
  return `${i ? 'L' : 'M'}${f(x + px * t)} ${f(y + py * t)}A${f(r)} ${f(r)} 0 0 ${px * qy - py * qx < 0 ? 1 : 0} ${f(x + qx * t)} ${f(y + qy * t)}`
}).join('') + 'Z'
// every edge moved in by d, along its own normal
const inset = d => P.map(([x, y, r], i) => {
  const [ax, ay] = P.at(i - 1), [bx, by] = P[(i + 1) % P.length], la = Math.hypot(x - ax, y - ay), lb = Math.hypot(bx - x, by - y)
  const n1 = [-(y - ay) / la, (x - ax) / la], n2 = [-(by - y) / lb, (bx - x) / lb], c = 1 + n1[0] * n2[0] + n1[1] * n2[1]
  return [x + d * (n1[0] + n2[0]) / c, y + d * (n1[1] + n2[1]) / c, r < 0.5 ? r + d * 0.8 : Math.max(0.35, r - d * 0.45)]
})
export default function render() {
  const K = 'wm-k', o = rp(P), w = wall(o, 0.45, 1.35)
  const step = (d, dx, dy, g) => { const p = mv(rp(inset(d)), dx, dy); return [F(p, C1, 1, K), F(p, u(g), 1, K)] }
  return [['defs', {}, [
    lin(0, 0, 1.8, 0, 21.1, [0, DK, 0.42], [1, DK, 0.72]), light(1, 0, DK), light(2, 0.08, DK), light(3, 0.16, DK),
    ['radialGradient', { id: id(9), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SH, 0.34), stop(0.45, SH, 0.2), stop(1, SH, 0)]],
  ]], ['ellipse', { cx: 12.2, cy: 21.35, rx: 7.71, ry: 1.5, fill: u(9), class: 'wm-shadow' }],
    F(w, C1, 1, K), F(w, u(0), 1, K),
    F(o, C1, 1, K), F(o, SN, 0.5, K),
    ...step(0.28, 0.12, 0.14, 1), ...step(1.05, -0.1, -0.12, 2), ...step(2, -0.22, -0.28, 3),
    S('M9.3 3.4L9.3 9.6', SN, 0.75, 0.72, 'wm-shine')]
}
