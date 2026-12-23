// forge/hand/soft3d/briefcase.mjs — a solid tan leather briefcase, front on with its thickness to the lower right: arched
// handle on brass mounts, a flap with a stitched edge and a raised brass clasp. Closed body, no slit on the side.
// Roles: leather c1, brass c3. Motion: the whole case swings from the handle (12 3.5).
const N = 'briefcase'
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
const C1 = v('c1', '#B26A35'), C3 = v('c3', '#F2BC45'), DK = v('shadow', '#4A220C')
const BODY = [[2.4, 7, 2], [20.6, 7, 2], [20.6, 19, 2], [2.4, 19, 2]]
const FLAP = [[2.4, 7, 2], [20.6, 7, 2], [20.6, 12.6, 1.4], [14.5, 14, 1.5], [8.5, 14, 1.5], [2.4, 12.6, 1.4]]
const HANDLE = 'M8 7.4L8 5.6C8 4.1 8.9 3.2 10.4 3.2L12.6 3.2C14.1 3.2 15 4.1 15 5.6L15 7.4'
const brass = (p, dx = 0.2, dy = 0.4) => { const d = rp(p), w = wall(d, dx, dy, 3); return [F(w, C3), F(w, DK, 0.5), F(d, C3), F(d, u(2))] }
export default function render() {
  const out = [['defs', {}, [
    lin(0, 4, 6, 18, 21, [0, SN, 0.24], [0.45, SN, 0], [0.45, DK, 0], [1, DK, 0.36]),
    lin(1, 0, 7, 0, 21, [0, DK, 0.42], [1, DK, 0.62]),
    ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.6), stop(0.5, SN, 0), stop(0.5, DK, 0), stop(1, DK, 0.22)]], GS(),
  ]], ...ground(12.3, 21.3, 10.8, 1.7)]
  // handle: thick leather loop
  const hw = wall(HANDLE, 0.6, 0.6, 4)
  out.push(S(hw, C1, 2), S(hw, DK, 2, 0.6), S(HANDLE, C1, 2), S(HANDLE, DK, 2, 0.12), S('M8 5.7C8 4.1 8.9 3.1 10.4 3.1L12.4 3.1', SN, 0.6, 0.5, 'wm-shine'))
  // body
  const b = rp(BODY), w = wall(b, 1, 0.9, 6), face = mv(rp(inset(BODY, 0.18)), 0.12, 0.12)
  out.push(F(w, C1), F(w, u(1)), F(b, C1), F(b, SN, 0.4), F(face, C1), F(face, u(0)), F(face, DK, 0.12))
  // flap, laid over the front with its own edge and shadow
  const fl = rp(FLAP), ff = mv(rp(inset(FLAP, 0.18)), 0.1, 0.12)
  out.push(F(wall(fl, 0, 0.9, 4), DK, 0.4), F(fl, C1), F(fl, SN, 0.42), F(ff, C1), F(ff, u(0)))
  const st = rp(inset(FLAP, 0.95))
  out.push(['path', { d: st, fill: 'none', stroke: DK, 'stroke-width': 0.35, 'stroke-opacity': 0.45, 'stroke-dasharray': '0.9 0.6', class: 'wm-k' }])
  // brass: handle mounts, clasp
  for (const x of [8, 15]) out.push(...brass([[x - 1.5, 6.5, 0.5], [x + 1.5, 6.5, 0.5], [x + 1.5, 8.3, 0.5], [x - 1.5, 8.3, 0.5]]))
  out.push(...brass([[9.7, 11.8, 0.8], [13.3, 11.8, 0.8], [13.3, 15.8, 0.9], [9.7, 15.8, 0.9]], 0.3, 0.6))
  out.push(F(ell(11.6, 14, 0.95), DK, 0.55), F(ell(11.5, 13.7, 0.95), C3), F(ell(11.5, 13.7, 0.95), u(2)))
  return out
}
