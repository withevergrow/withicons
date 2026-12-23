// forge/hand/soft3d/loader-pinwheel.mjs — a paper pinwheel seen from the front: four curled blades in four colours, each with a folded inner half and a thickness edge, around a pearl centre pin (replaces the swirl that read as a blue globe).
// Roles: blades c1 c2 c3 c4, fold shadow, pin tint. Motion: whole icon wm-k (spin and tick about 12 12); the ground shadow stays.
const N = 'loader-pinwheel'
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
const COL = [v('c1', '#FF5A5F'), v('c3', '#2EA8FF'), v('c2', '#FFC93C'), v('c4', '#3DDC97')]
const TI = v('tint', '#F4F4F6')
// turn a point a quarter turn k times about the centre
const rot = ([x, y], k) => { for (let i = 0; i < k; i++) [x, y] = [24 - y, x]; return [x, y] }
const blade = k => { const p = a => q(...rot(a, k)), C = [12, 12]
  return { face: `M${p(C)}L${p([12, 3.3])}C${p([14.7, 3.3])} ${p([17, 5.6])} ${p([16.8, 8.7])}Z`,
    fold: `M${p(C)}L${p([12, 3.3])}L${p([14.1, 7.6])}Z`, edge: `M${p([12.3, 4.1])}L${p([12.3, 10.6])}` } }
export default function render() {
  const out = []
  ground(out, 12.3, 22, 6.2, 0.95)
  const B = [0, 1, 2, 3].map(blade)
  // thickness under all blades first, so every blade sits above every edge
  B.forEach((b, k) => out.push(P(wall(b.face, 0.4, 0.5), { fill: COL[k] }), P(wall(b.face, 0.4, 0.5), { fill: SH, 'fill-opacity': 0.38 })))
  B.forEach((b, k) => {
    out.push(P(b.face, { fill: COL[k] }), P(b.face, { fill: url(0) }))
    out.push(P(b.fold, { fill: SH, 'fill-opacity': 0.2 }))
    out.push(P(b.face, { fill: 'none', stroke: SH, 'stroke-opacity': 0.25, 'stroke-width': 0.35, 'stroke-linejoin': 'round' }))
    line(out, b.edge, SN, 0.45, 0.55, 'wm-shine')
  })
  // the centre pin
  out.push(P(ell(12.25, 12.3, 1.45), { fill: SH, 'fill-opacity': 0.3 }), P(ell(12, 12, 1.4), { fill: TI }), P(ell(12, 12, 1.4), { fill: url(1) }))
  out.push(P(ell(12, 12, 1.4), { fill: 'none', stroke: SH, 'stroke-opacity': 0.3, 'stroke-width': 0.35 }))
  return [GR(), ...out]
}
