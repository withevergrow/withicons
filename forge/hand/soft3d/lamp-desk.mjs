// forge/hand/soft3d/lamp-desk.mjs — an articulated desk lamp: a round weighted base, a lower and an upper arm meeting in silver ball joints, and a cone head aimed down to the right with a warm glowing opening and a soft pool of light (replaces the fused yellow lump).
// Roles: base, arms and head c1, joints c4, light c3. Motion: whole icon wm-k (glow, tilt, nod), light pool wm-deco.
const N = 'lamp-desk'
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
const C1 = v('c1', '#E8574A'), C3 = v('c3', '#FFE58A'), C4 = v('c4', '#C9CED6')
export default function render() {
  const out = []
  ground(out, 11.5, 20.9, 8.2, 1.1)
  // the light: a soft beam and a pool on the desk
  out.push(P('M20.45 9.4L14.75 13.8L13.4 20.5L21.6 20.5Z', { fill: url(3) }, 'wm-deco'))
  out.push(P(ell(17.5, 20.5, 4, 0.9), { fill: C3, 'fill-opacity': 0.55 }, 'wm-deco'))
  // base: a short cylinder
  const B = ell(8.2, 19.3, 4.4, 1.35)
  out.push(P(wall(B, 0.1, 0.9), { fill: C1 }), P(wall(B, 0.1, 0.9), { fill: SH, 'fill-opacity': 0.36 }))
  out.push(P(B, { fill: C1 }), P(B, { fill: url(1) }), P(B, { fill: 'none', stroke: SH, 'stroke-opacity': 0.25, 'stroke-width': 0.4 }))
  line(out, 'M4.6 18.8Q6 18.1 8.2 18.05', SN, 0.5, 0.6, 'wm-shine')
  // arms
  tube(out, 'M8.2 18.6L6.3 10.6', C1, 1.35)
  tube(out, 'M6.3 10.6L13.7 6.7', C1, 1.35)
  // head: a cone, narrow end at the joint, opening down to the right
  const H = 'M15.23 6.41L20.45 9.4A3.6 1.3 -37.7 0 1 14.75 13.8L13.17 7.99A1.3 1.3 0 0 1 15.23 6.41Z'
  blk(out, H, C1, { dx: 0.35, dy: 0.45, g: 0, rim: 0.3 })
  out.push(P(H, { fill: url(2) }))
  // the glowing opening and the bulb in it
  const O = rell(17.6, 11.6, 3.6, 1.3, -37.7)
  out.push(P(O, { fill: C3 }), P(O, { fill: 'none', stroke: SH, 'stroke-opacity': 0.3, 'stroke-width': 0.4 }))
  out.push(P(rell(17.9, 11.9, 2.1, 0.75, -37.7), { fill: SN, 'fill-opacity': 0.75 }))
  line(out, 'M14.1 7.6L18.6 9.9', SN, 0.5, 0.55, 'wm-shine')
  // ball joints
  for (const [x, y, r] of [[8.2, 18.5, 0.95], [6.3, 10.6, 1.15], [13.7, 6.8, 1.05]]) {
    out.push(P(ell(x + 0.2, y + 0.25, r), { fill: SH, 'fill-opacity': 0.3 }), P(ell(x, y, r), { fill: C4 }), P(ell(x, y, r), { fill: url(1) }))
  }
  return [GR(['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, C3, 0.6), stop(1, C3, 0.05)]]), ...out]
}
