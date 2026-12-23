// forge/hand/soft3d/paper-fan.mjs — an open folding paper fan: pleats that alternate lit and shaded so each fold reads, a gold border along the top, wooden sticks gathered to a gold rivet and a short handle end below it (replaces the flat semicircle that read as a sunrise or an umbrella).
// Roles: paper c1, sticks c2, border and rivet c3. Motion: whole icon wm-k (rock, wiggle about the pivot 12 18.5).
const N = 'paper-fan'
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
const C1 = v('c1', '#D7261E'), C2 = v('c2', '#8A5A2B'), C3 = v('c3', '#F4C542')
const O = [12, 18.5], A0 = 205, A1 = 335, NP = 10, R = 10.5, R0 = 4.4
const pt = (r, a) => [O[0] + r * Math.cos(a * Math.PI / 180), O[1] + r * Math.sin(a * Math.PI / 180)]
const ang = i => A0 + (A1 - A0) * i / NP
export default function render() {
  const out = []
  ground(out, 12.3, 21.2, 8.6, 1)
  // the paper's thickness to the lower right
  const LEAF = poly(...Array.from({ length: NP + 1 }, (_, i) => pt(R, ang(i))), ...Array.from({ length: NP + 1 }, (_, i) => pt(R0, ang(NP - i))))
  out.push(P(wall(LEAF, 0.4, 0.55), { fill: C1 }), P(wall(LEAF, 0.4, 0.55), { fill: SH, 'fill-opacity': 0.42 }))
  // the pleats, alternately lit and shaded, with the gold border band
  for (let i = 0; i < NP; i++) {
    const a = ang(i), b = ang(i + 1), lit = i % 2 === 0
    const pl = poly(pt(R0, a), pt(R, a), pt(R, b), pt(R0, b))
    const bd = poly(pt(R - 1.6, a), pt(R - 0.55, a), pt(R - 0.55, b), pt(R - 1.6, b))
    out.push(P(pl, { fill: C1 }), P(bd, { fill: C3 }))
    out.push(P(pl, lit ? { fill: SN, 'fill-opacity': 0.14 } : { fill: SH, 'fill-opacity': 0.24 }))
  }
  out.push(P(LEAF, { fill: url(0) }), P(LEAF, { fill: 'none', stroke: SH, 'stroke-opacity': 0.3, 'stroke-width': 0.4, 'stroke-linejoin': 'round' }))
  // fold creases
  for (let i = 1; i < NP; i++) line(out, `M${q(...pt(R0, ang(i)))}L${q(...pt(R, ang(i)))}`, i % 2 ? SN : SH, 0.3, i % 2 ? 0.45 : 0.3)
  // the sticks below the paper, gathered to the pivot, with a short handle end
  const H = rr(10.9, 17.6, 2.2, 3.1, 1.1)
  blk(out, H, C2, { dx: 0.25, dy: 0.3, g: 2, rim: 0.3 })
  for (let i = 1; i < NP; i++) line(out, `M${q(...O)}L${q(...pt(R0 + 0.3, ang(i)))}`, C2, 0.5, 1)
  // the two guard sticks run over the paper to the edge
  for (const a of [A0, A1]) tube(out, `M${q(...O)}L${q(...pt(R - 0.2, a))}`, C2, 0.95, { dx: 0.2, dy: 0.25, ridge: 0.5 })
  // the rivet
  out.push(P(ell(12.2, 18.75, 0.95), { fill: SH, 'fill-opacity': 0.3 }), P(ell(12, 18.5, 0.95), { fill: C3 }), P(ell(12, 18.5, 0.95), { fill: url(1) }))
  return [GR(), ...out]
}
