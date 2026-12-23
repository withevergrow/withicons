// forge/hand/soft3d/paisley.mjs — a raised paisley (boteh): a plump teardrop whose tip curls over to the upper right, a gold inner border, a cream inner teardrop holding a green spiral and gold dots, and three gold dots trailing outside (replaces the plain teardrop that read as an avocado).
// Roles: body c1, border and dots c2, spiral c3, inner field c4. Motion: whole icon wm-k (sway), inner motif wm-a (breathe), outer dots wm-deco.
const N = 'paisley'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked as an arc rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// rounded rect (one radius or [tl, tr, br, bl]), clockwise
const rr = (x, y, w, h, r) => { const [a, b, c, e] = Array.isArray(r) ? r : [r, r, r, r]
  let d = `M${q(x + a, y)}L${q(x + w - b, y)}`
  if (b) d += `A${f(b)} ${f(b)} 0 0 1 ${q(x + w, y + b)}`
  d += `L${q(x + w, y + h - c)}`
  if (c) d += `A${f(c)} ${f(c)} 0 0 1 ${q(x + w - c, y + h)}`
  d += `L${q(x + e, y + h)}`
  if (e) d += `A${f(e)} ${f(e)} 0 0 1 ${q(x, y + h - e)}`
  d += `L${q(x, y + a)}`
  if (a) d += `A${f(a)} ${f(a)} 0 0 1 ${q(x + a, y)}`
  return d + 'Z' }
const poly = (...p) => 'M' + p.map(([x, y]) => q(x, y)).join('L') + 'Z'
// move an absolute M L C Q A path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
// face light from the upper left (0), a rounded body (1), a cylinder across its width (2)
const GR = (...more) => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.8 }, [stop(0, SN, 0.6), stop(0.45, SN, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.36), stop(0.32, SN, 0.05), stop(0.62, SH, 0), stop(1, SH, 0.34)]],
  ...more]]
const ground = (out, cx, cy, rx, ry = 1.2) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => out.push(P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow')))
const line = (out, d, c, w, op = 1, cls = 'wm-k', extra = {}) => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls))
// an extruded block: shaded wall to the lower right, face, light, thin rim
const blk = (out, d, col, { dx = 0.6, dy = 0.7, g = 0, rim = 0.25, ws = 0.34, cls = 'wm-k', n = 2 } = {}) => {
  if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col }, cls), P(W, { fill: SH, 'fill-opacity': ws }, cls)) }
  out.push(P(d, { fill: col }, cls), P(d, { fill: url(g) }, cls))
  if (rim) out.push(P(d, { fill: 'none', stroke: SH, 'stroke-opacity': rim, 'stroke-width': 0.4 }, cls))
}
// a round tube along a path: shaded underside, body, light across the path, a lit ridge up-left
const tube = (out, d, col, w, { dx = 0.3, dy = 0.4, cls = 'wm-k', ridge = 0.6 } = {}) => {
  line(out, mv(d, dx, dy), col, w, 1, cls); line(out, mv(d, dx, dy), SH, w, 0.4, cls)
  line(out, d, col, w, 1, cls); line(out, d, url(0), w, 1, cls)
  if (ridge) line(out, mv(d, -w * 0.18, -w * 0.22), SN, w * 0.28, ridge, cls)
}
const C1 = v('c1', '#C62A3A'), C2 = v('c2', '#F2B33D'), C3 = v('c3', '#1B7A4A'), C4 = v('c4', '#FFF1D6')
const OUT = 'M17.6 2.6C13.2 3.2 10.1 5.2 7.8 8C5.4 10.8 4.4 13.5 4.8 16.2C5.3 19.5 8.2 21.2 11.3 21C15.2 20.7 17.7 17.6 17.5 14.1C17.3 11.6 15.7 10.3 14.7 8.8C13.9 7.5 14.7 4.6 17.6 2.6Z'
// scale an absolute M C path about (cx, cy)
const sc = (d, s, cx, cy) => d.replace(/([MC])([^MCZ]*)/g, (m, c, t) => c + t.trim().split(/[\s,]+/).map(Number).map((x, i) => i % 2 ? cy + (x - cy) * s : cx + (x - cx) * s).map(f).join(' '))
// a spiral of growing half-turns from (cx, cy)
const spiral = (cx, cy, n, g) => { let d = `M${q(cx, cy)}`, x = cx
  for (let i = 1; i <= n; i++) { const r = g * i / 2, nx = i % 2 ? x + 2 * r : x - 2 * r; d += `A${f(r)} ${f(r)} 0 0 1 ${q(nx, cy)}`; x = nx }
  return d }
export default function render() {
  const out = []
  ground(out, 11.4, 21.9, 6.6, 0.9)
  blk(out, OUT, C1, { dx: 0.55, dy: 0.65, g: 1, rim: 0.3 })
  // gold inner border
  line(out, sc(OUT, 0.84, 11.2, 14.6), C2, 0.75, 1, 'wm-a')
  // the cream inner field, sunk a little
  const IN = sc(OUT, 0.66, 11.2, 15)
  out.push(P(mv(IN, -0.15, -0.2), { fill: SH, 'fill-opacity': 0.3 }, 'wm-a'), P(IN, { fill: C4 }, 'wm-a'), P(IN, { fill: url(0) }, 'wm-a'))
  // a spiral in the bulb, dots up the neck
  line(out, spiral(10.6, 16.2, 4, 0.95), C3, 0.6, 1, 'wm-a')
  for (const [x, y, r] of [[12.3, 11.4, 0.55], [13.6, 9.6, 0.45], [14.7, 8.1, 0.36]]) out.push(P(ell(x, y, r), { fill: C2 }, 'wm-a'))
  line(out, 'M6.4 14.4C6.6 12.2 7.6 10.4 9 8.8', SN, 0.6, 0.6, 'wm-shine')
  // dots trailing outside
  for (const [x, y, r] of [[19.4, 7.4, 0.7], [20.1, 10.3, 0.6], [19.9, 13, 0.5]]) {
    out.push(P(ell(x + 0.15, y + 0.2, r), { fill: SH, 'fill-opacity': 0.25 }, 'wm-deco'), P(ell(x, y, r), { fill: C2 }, 'wm-deco'), P(ell(x, y, r), { fill: url(1) }, 'wm-deco'))
  }
  return [GR(), ...out]
}
