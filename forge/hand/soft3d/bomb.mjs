// forge/hand/soft3d/bomb.mjs — a classic cartoon bomb: a dark glossy sphere with a metal rim cap on its upper right, a
// curved rope fuse and an orange spark, lit from the upper left with a bright specular. Replaces the red bag-like blob.
// Roles (classic-bomb palette): body c1, fuse c2, spark c3 + accent, cap c4. Motion: body wm-k (pulses), spark wm-s.
const N = 'bomb'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// a polygon (points), wound like ell() so overlapping pieces in one d union under nonzero
const poly = pts => { const a = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const q = a > 0 ? [...pts].reverse() : pts; return 'M' + q.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z' }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#4A4F5A'), C2 = v('c2', '#C9A46A'), C3 = v('c3', '#FF8A1F'), C4 = v('c4', '#8C929C'), AC = v('accent', '#FFC94D')
const CX = 10.3, CY = 13.4, R = 7.2
const dir = [Math.cos(-50 * Math.PI / 180), Math.sin(-50 * Math.PI / 180)], per = [-dir[1], dir[0]]
const at = (a, b) => [CX + dir[0] * a + per[0] * b, CY + dir[1] * a + per[1] * b]
const star = (cx, cy, ro, ri, k = 8, rot = -90) => poly(Array.from({ length: 2 * k }, (_, i) => {
  const t = (rot + i * 180 / k) * Math.PI / 180, r = i % 2 ? ri : ro; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] }))
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.33, cy: 0.27, r: 0.85 }, [stop(0, SN, 0.6), stop(0.3, SN, 0.08), stop(0.62, SH, 0), stop(1, SH, 0.45)]],
    ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.45), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
  ]], ...ground(10.9, 21.4, 7.4)]
  // fuse behind the cap: a dark under-stroke, the rope, a light twist
  const FUSE = `M${f(at(R + 1.4, 0)[0])} ${f(at(R + 1.4, 0)[1])}C16.3 5.2 17.3 5.7 18.1 4.95C18.6 4.5 18.9 4.25 19.4 4.15`
  out.push(S(FUSE, SH, 1.7, { 'stroke-opacity': 0.35 }, 'wm-k'), S(FUSE, C2, 1.3, {}, 'wm-k'))
  out.push(S(FUSE, SN, 1.3, { 'stroke-opacity': 0.5, 'stroke-dasharray': '0.35 0.55', 'stroke-linecap': 'butt' }, 'wm-k'))
  // the cap: a short metal collar standing out of the sphere
  const CAP = poly([at(R - 1.2, -2.05), at(R + 1.6, -2.05), at(R + 1.6, 2.05), at(R - 1.2, 2.05)])
  out.push(...solid(CAP, C4, 'wm-k', 1, 0.3, 0.35))
  const lip = [at(R + 1.6, -2.05), at(R + 1.6, 2.05)]
  out.push(S(`M${f(lip[0][0])} ${f(lip[0][1])}L${f(lip[1][0])} ${f(lip[1][1])}`, SN, 0.55, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  const band = [at(R + 0.55, -2.05), at(R + 0.55, 2.05)]
  out.push(S(`M${f(band[0][0])} ${f(band[0][1])}L${f(band[1][0])} ${f(band[1][1])}`, SH, 0.45, { 'stroke-opacity': 0.35 }, 'wm-k'))
  // the sphere
  out.push(P(ell(CX + 0.4, CY + 0.45, R), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'))
  out.push(P(ell(CX, CY, R), { fill: C1 }, 'wm-k'), P(ell(CX, CY, R), { fill: u(0) }, 'wm-k'))
  // studio highlight, specular dot, rim light on the shaded lower right
  out.push(S('M5.15 13.6A5.3 5.3 0 0 1 8.4 8.6', SN, 1.25, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  out.push(P(ell(10.2, 8.05, 0.62), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine'))
  out.push(S('M16.4 16.2A6.6 6.6 0 0 1 12.6 19.9', SN, 0.5, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  // the spark at the fuse tip
  out.push(P(star(19.6, 4.15, 2.45, 0.95, 8, -90), { fill: C3 }, 'wm-s'))
  out.push(P(star(19.6, 4.15, 1.4, 0.55, 8, -67.5), { fill: AC }, 'wm-s'))
  out.push(P(ell(19.6, 4.15, 0.45), { fill: SN, 'fill-opacity': 0.95 }, 'wm-s'))
  return out
}
