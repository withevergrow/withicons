// forge/hand/soft3d/lamp-floor.mjs — a floor lamp: a round drum shade lit from inside with a warm glow under it, a slim pole, a round weighted base and a small pull chain (replaces the chunky lumpy yellow stack).
// Roles: shade c1, pole and base c2, glow c3. Motion: whole icon wm-k (glow, sway), pull chain wm-a (sway at 16 9), glow wm-deco.
const N = 'lamp-floor'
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
const C1 = v('c1', '#F5B342'), C2 = v('c2', '#7A5C3A'), C3 = v('c3', '#FFE58A')
export default function render() {
  const out = []
  ground(out, 12.3, 21, 6.4, 1.1)
  // warm glow spilling below the shade
  out.push(P('M7 9.8L17 9.8L19 16.5L5 16.5Z', { fill: url(3) }, 'wm-deco'))
  // the pole
  const POLE = rr(11.4, 9.6, 1.2, 10.4, 0.3)
  out.push(P(mv(POLE, 0.3, 0.2), { fill: SH, 'fill-opacity': 0.25 }), P(POLE, { fill: C2 }), P(POLE, { fill: url(2) }))
  // base: a short cylinder
  const B = ell(12, 19.7, 4, 1.15)
  out.push(P(wall(B, 0.1, 0.85), { fill: C2 }), P(wall(B, 0.1, 0.85), { fill: SH, 'fill-opacity': 0.36 }))
  out.push(P(B, { fill: C2 }), P(B, { fill: url(1) }), P(B, { fill: 'none', stroke: SH, 'stroke-opacity': 0.25, 'stroke-width': 0.4 }))
  // the pull chain and its bead
  line(out, 'M15.7 10.3L15.7 13.4', C2, 0.4, 1, 'wm-a')
  out.push(P(ell(15.7, 13.85, 0.55), { fill: C2 }, 'wm-a'), P(ell(15.7, 13.85, 0.55), { fill: url(1) }, 'wm-a'))
  // the drum shade: slightly flared, rounded across its width
  const S = 'M8.3 3.1L6.6 9.6A5.4 1.3 0 0 0 17.4 9.6L15.7 3.1A3.7 0.9 0 0 0 8.3 3.1Z'
  out.push(P(wall(S, 0.35, 0.4), { fill: C1 }), P(wall(S, 0.35, 0.4), { fill: SH, 'fill-opacity': 0.34 }))
  out.push(P(S, { fill: C1 }), P(S, { fill: url(2) }), P(S, { fill: 'none', stroke: SH, 'stroke-opacity': 0.25, 'stroke-width': 0.4 }))
  // the open top shows the lit inside
  const T = ell(12, 3.1, 3.7, 0.9)
  out.push(P(T, { fill: C3 }), P(T, { fill: SN, 'fill-opacity': 0.35 }))
  // trims at the rims
  line(out, 'M6.75 9.25A5.25 1.2 0 0 0 17.25 9.25', SH, 0.5, 0.22)
  line(out, 'M8.25 3.6A3.75 0.9 0 0 0 15.75 3.6', SH, 0.4, 0.18)
  line(out, 'M8.6 4.4L7.5 8.4', SN, 0.6, 0.6, 'wm-shine')
  return [GR(['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, C3, 0.75), stop(1, C3, 0)]]), ...out]
}
