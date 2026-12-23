// forge/hand/soft3d/syringe.mjs — a syringe on the diagonal, one connected object: thumb plate, rod and stopper inside a
// clear barrel half full of coloured liquid, finger grip, hub, and a long bevelled metal needle.
// Roles: grip / plunger / hub c1, glass c2, liquid accent, stopper c3, needle metal c4. Motion: plunger wm-a.
const N = 'syringe'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, ...s) => ['linearGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2) }, s.map(a => stop(...a))]
const rad = (n, cx, cy, r, ...s) => ['radialGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', cx, cy, r }, s.map(a => stop(...a))]
const F = (d, fill, o = 1, cls = 'wm-k') => ['path', { d, fill, ...(o < 1 ? { 'fill-opacity': o } : {}), class: cls }]
const S = (d, stroke, w, o = 1, cls = 'wm-k') => ['path', { d, fill: 'none', stroke, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
// a soft contact shadow: gradient 9
const GS = () => ['radialGradient', { id: id(9), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SH, 0.34), stop(0.45, SH, 0.2), stop(1, SH, 0)]]
const ground = (cx, cy, rx, ry = 1.7) => [F(ell(cx, cy, rx, ry), u(9), 1, 'wm-shadow')]
// move an absolute path; wall() stacks close copies into one path: the solid's even thickness, no gaps
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 5) => Array.from({ length: n + 1 }, (_, i) => mv(d, dx * i / n, dy * i / n)).join('')
// a polygon [[x, y, r]...] with true round corners; inset(p, d) moves every edge in by d (clockwise on screen)
const rp = p => p.map(([x, y, r], i) => {
  const [ax, ay] = p.at(i - 1), [bx, by] = p[(i + 1) % p.length], la = Math.hypot(ax - x, ay - y), lb = Math.hypot(bx - x, by - y)
  const px = (ax - x) / la, py = (ay - y) / la, qx = (bx - x) / lb, qy = (by - y) / lb
  const t = r / Math.tan(Math.acos(px * qx + py * qy) / 2)
  return `${i ? 'L' : 'M'}${f(x + px * t)} ${f(y + py * t)}A${f(r)} ${f(r)} 0 0 ${px * qy - py * qx < 0 ? 1 : 0} ${f(x + qx * t)} ${f(y + qy * t)}`
}).join('') + 'Z'
const inset = (p, d, k = 0.7) => p.map(([x, y, r], i) => {
  const [ax, ay] = p.at(i - 1), [bx, by] = p[(i + 1) % p.length], la = Math.hypot(x - ax, y - ay), lb = Math.hypot(bx - x, by - y)
  const n1 = [-(y - ay) / la, (x - ax) / la], n2 = [-(by - y) / lb, (bx - x) / lb], c = 1 + n1[0] * n2[0] + n1[1] * n2[1]
  return [x + d * (n1[0] + n2[0]) / c, y + d * (n1[1] + n2[1]) / c, Math.max(0.1, r - d * k)]
})
const C1 = v('c1', '#3E9BEA'), C2 = v('c2', '#E3F1FC'), C3 = v('c3', '#23477A'), C4 = v('c4', '#B9C5D3'), AC = v('accent', '#FF5C7F'), DK = v('shadow', '#17325C')
// along the axis (t, from the thumb plate at the upper right down to the needle) and across it (s, + = lower right)
const K = Math.SQRT1_2, L = (t, s) => [21 - t * K + s * K, 2.4 + t * K + s * K]
const box = (t0, t1, h, r = 0.3, h1 = h, r1 = r) => rp([[...L(t0, -h), r], [...L(t0, h), r], [...L(t1, h1), r1], [...L(t1, -h1), r1]])
// a round part: its thickness, then colour, then the light that runs across every part of the axis
const part = (d, c, cls = 'wm-k', g = 0, sh = 0.5) => { const w = wall(d, 0.3, 0.55, 3); return [F(w, c, 1, cls), F(w, DK, sh, cls), F(d, c, 1, cls), F(d, u(g), 1, cls)] }
const across = (n, h) => { const a = L(0, -h), b = L(0, h); return lin(n, ...a, ...b, [0, SN, 0.15], [0.25, SN, 0.6], [0.5, SN, 0], [0.5, DK, 0], [1, DK, 0.34]) }
export default function render() {
  const out = [['defs', {}, [across(0, 3), across(1, 1.1), across(2, 0.5), GS()]], ...ground(12, 21.6, 7.6, 1.4)]
  // needle and hub
  out.push(...part(rp([[...L(18, -0.42), 0.1], [...L(18, 0.42), 0.1], [...L(24, 0.42), 0.1], [...L(25.2, -0.38), 0.1]]), C4, 'wm-k', 2, 0.4))
  out.push(...part(box(16, 19, 1.7, 0.4, 0.95, 0.4), C1, 'wm-k', 1))
  // barrel: glass, liquid, plunger inside
  const glass = box(6.4, 16.8, 2.65, 0.9), gw = wall(glass, 0.4, 0.7, 4)
  out.push(F(gw, C2), F(gw, DK, 0.42), F(glass, C2), F(glass, DK, 0.1))
  out.push(F(box(11, 16.2, 2.05, 0.5), AC))
  out.push(F(box(2, 10.6, 0.75, 0.1), C1, 1, 'wm-a'), F(box(2, 10.6, 0.75, 0.1), u(1), 1, 'wm-a'))
  out.push(F(box(9.8, 11.6, 2.05, 0.4), C3, 1, 'wm-a'))
  out.push(F(glass, u(0), 0.8))
  // scale marks
  out.push(S([12.6, 13.9, 15.2].map(t => `M${L(t, 2).map(f).join(' ')}L${L(t, 0.7).map(f).join(' ')}`).join(''), SN, 0.45, 0.95))
  out.push(S(`M${L(8, -1.55).map(f).join(' ')}L${L(15.4, -1.55).map(f).join(' ')}`, SN, 0.6, 0.85, 'wm-shine'))
  // finger grip, rod, thumb plate
  const rod = box(0.8, 6, 0.95, 0.1)
  out.push(...part(rod, C1, 'wm-a', 1), ...part(box(5.4, 7, 4, 0.7), C1), ...part(box(-0.6, 1.1, 2.9, 0.75), C1, 'wm-a'))
  return out
}
