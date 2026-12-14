// forge/hand/soft3d/nutcracker.mjs — a standing nutcracker soldier toy: tall navy shako with a gold band, badge and plume, a round face with eyes, rosy cheeks and a white moustache over a hinged white jaw, a red jacket with gold buttons and a belt, arms with white gloves, navy legs and boots (replaces the tiny cramped head).
// Roles: jacket c1, hat, belt and legs c2, gold c3, face c4, beard and gloves edge, eyes ink. Motion: whole icon wm-k (rock, nod, bounce).
const N = 'nutcracker'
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
const C1 = v('c1', '#D2263A'), C2 = v('c2', '#2E3558'), C3 = v('c3', '#E2B13C'), C4 = v('c4', '#F2D2B6'), ED = v('edge', '#FFFFFF'), INK = v('ink', '#1A0A0A')
export default function render() {
  const out = []
  ground(out, 12.2, 21.4, 5.6, 1)
  // legs and boots
  for (const x of [9.3, 12.4]) {
    blk(out, rr(x, 17.8, 2.3, 2.6, 0.3), C2, { n: 1, dx: 0.3, dy: 0, g: 2, rim: 0.25 })
    blk(out, rr(x - 0.25, 19.6, 2.8, 1.3, [0.5, 0.7, 0.5, 0.5]), C2, { n: 1, dx: 0.25, dy: 0.3, g: 0, rim: 0, ws: 0.5 })
  }
  // arms and gloves
  for (const x of [6.5, 15.6]) {
    blk(out, rr(x, 13.3, 1.9, 4.5, 0.95), C1, { n: 1, dx: 0.3, dy: 0.35, g: 2, rim: 0.3 })
    blk(out, ell(x + 0.95, 18.1, 0.95, 0.85), ED, { n: 1, dx: 0.2, dy: 0.25, g: 1, rim: 0 })
  }
  // jacket, belt, buttons
  blk(out, rr(8.2, 12.9, 7.6, 5.4, [1.6, 1.6, 0.6, 0.6]), C1, { n: 1, dx: 0.4, dy: 0.45, g: 0, rim: 0.3 })
  out.push(P(rr(8.2, 16.2, 7.6, 1.05, 0), { fill: C2 }), P(rr(8.2, 16.2, 7.6, 1.05, 0), { fill: url(2) }))
  blk(out, rr(11.2, 16.05, 1.6, 1.35, 0.3), C3, { n: 1, dx: 0.15, dy: 0.2, g: 1, rim: 0 })
  for (const y of [14, 15.2]) out.push(P(ell(12.1, y + 0.1, 0.48), { fill: SH, 'fill-opacity': 0.3 }), P(ell(12, y, 0.45), { fill: C3 }), P(ell(12, y, 0.45), { fill: url(1) }))
  line(out, 'M9 14.3L9 15.8', SN, 0.5, 0.55, 'wm-shine')
  // face
  blk(out, rr(8.9, 7.4, 6.2, 5.2, [0.4, 0.4, 2, 2]), C4, { n: 1, dx: 0.35, dy: 0.4, g: 0, rim: 0.3 })
  for (const x of [10.7, 13.3]) out.push(P(ell(x, 9.1, 0.55, 0.6), { fill: INK }), P(ell(x - 0.15, 8.9, 0.17), { fill: ED }))
  for (const x of [9.9, 14.1]) out.push(P(ell(x, 10.4, 0.6, 0.45), { fill: C1, 'fill-opacity': 0.35 }))
  // the hinged jaw (beard) under a moustache
  blk(out, rr(9.8, 11.2, 4.4, 2.5, [0.3, 0.3, 1.25, 1.25]), ED, { n: 1, dx: 0.25, dy: 0.3, g: 0, rim: 0.4 })
  line(out, 'M10.1 11.3L13.9 11.3', SH, 0.55, 0.55)
  const MU = 'M12 10.35C11.2 9.85 9.8 9.95 9.5 10.95C10.4 10.75 11.3 11.05 12 10.95C12.7 11.05 13.6 10.75 14.5 10.95C14.2 9.95 12.8 9.85 12 10.35Z'
  out.push(P(mv(MU, 0.1, 0.18), { fill: SH, 'fill-opacity': 0.3 }), P(MU, { fill: ED }), P(MU, { fill: url(1) }))
  // the shako: navy with a gold band, badge and plume
  blk(out, rr(8.4, 2.6, 7.2, 4.9, [1.5, 1.5, 0.2, 0.2]), C2, { n: 1, dx: 0.35, dy: 0.3, g: 2, rim: 0.3 })
  line(out, 'M9.2 6.6L9.2 4.2Q9.2 3.4 10 3.4', SN, 0.55, 0.5, 'wm-shine')
  blk(out, rr(8.1, 6.4, 7.8, 1.35, 0.55), C3, { n: 1, dx: 0.25, dy: 0.3, g: 2, rim: 0.3 })
  blk(out, poly([12, 3.6], [12.9, 4.6], [12, 5.6], [11.1, 4.6]), C3, { n: 1, dx: 0.15, dy: 0.2, g: 1, rim: 0 })
  blk(out, ell(12, 1.9, 0.85, 0.8), C3, { n: 1, dx: 0.15, dy: 0.2, g: 1, rim: 0 })
  return [GR(), ...out]
}
