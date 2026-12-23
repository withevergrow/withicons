// forge/hand/soft3d/mosque.mjs — a mosque: a big onion dome with a gold crescent finial over a cream prayer hall with a pointed door arch and two arched windows, flanked by two minarets with balconies and pointed caps (replaces the tiny washed-out drawing).
// Roles: walls c1, dome, caps and balconies c3, crescent accent, openings c3 under shadow. Motion: whole icon wm-k (breathe), crescent wm-s (twinkle).
const N = 'mosque'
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
const C1 = v('c1', '#F3E7CF'), C3 = v('c3', '#1E9E86'), AC = v('accent', '#F2B93B')
const arch = (cx, w, y0, y1) => { const h = w / 2
  return `M${q(cx - h, y1)}L${q(cx - h, y0 + h * 0.9)}C${q(cx - h, y0 + h * 0.2)} ${q(cx - h * 0.45, y0 + h * 0.15)} ${q(cx, y0 - h * 0.15)}C${q(cx + h * 0.45, y0 + h * 0.15)} ${q(cx + h, y0 + h * 0.2)} ${q(cx + h, y0 + h * 0.9)}L${q(cx + h, y1)}Z` }
export default function render() {
  const out = []
  ground(out, 12.3, 21.2, 10.4, 1.15)
  // minarets
  for (const x of [2.4, 19]) {
    blk(out, rr(x, 7.9, 2.6, 12.9, 0.3), C1, { dx: 0.45, dy: 0.4, g: 2, rim: 0.32 })
    blk(out, `M${q(x - 0.1, 8)}L${q(x + 1.3, 4.3)}L${q(x + 2.7, 8)}Z`, C3, { dx: 0.3, dy: 0.3, g: 0, rim: 0.2 })
    blk(out, rr(x - 0.45, 11.3, 3.5, 1, 0.4), C3, { dx: 0.3, dy: 0.35, g: 2, rim: 0.2 })
    out.push(P(arch(x + 1.3, 1, 14.2, 16.4), { fill: C3 }), P(arch(x + 1.3, 1, 14.2, 16.4), { fill: SH, 'fill-opacity': 0.4 }))
    out.push(P(ell(x + 1.3, 4.05, 0.42), { fill: AC }), P(ell(x + 1.3, 4.05, 0.42), { fill: url(1) }))
  }
  // the prayer hall
  blk(out, rr(5.4, 12.6, 13.2, 8.2, 0.7), C1, { dx: 0.5, dy: 0.45, g: 0, rim: 0.32 })
  out.push(P(rr(5.4, 12.6, 13.2, 1.1, [0.7, 0.7, 0, 0]), { fill: SH, 'fill-opacity': 0.12 }))
  // door and windows: deep arches with a lit lower-right rim
  for (const [cx, w, y0, y1] of [[12, 3.6, 15.2, 20.8], [8, 1.6, 15.4, 18.4], [16, 1.6, 15.4, 18.4]]) {
    const d = arch(cx, w, y0, y1)
    out.push(P(d, { fill: C3 }), P(d, { fill: SH, 'fill-opacity': 0.45 }), P(mv(d, 0.3, 0.3), { fill: C3, 'fill-opacity': 0.55 }))
    out.push(P(d, { fill: 'none', stroke: SH, 'stroke-opacity': 0.3, 'stroke-width': 0.35 }))
  }
  line(out, 'M6.1 13.9L6.1 19.8', SN, 0.5, 0.6, 'wm-shine')
  // the drum and the big onion dome
  blk(out, rr(7.4, 11.5, 9.2, 1.4, 0.5), C1, { dx: 0.3, dy: 0.35, g: 2, rim: 0.3 })
  const D = 'M7.4 11.7C6.9 8.7 9 6.6 12 4.6C15 6.6 17.1 8.7 16.6 11.7Z'
  blk(out, D, C3, { dx: 0.4, dy: 0.35, g: 1, rim: 0.25 })
  line(out, 'M8.6 10.3C8.5 8.6 9.7 7.3 11.2 6.2', SN, 0.6, 0.6, 'wm-shine')
  // the finial and its crescent
  line(out, 'M12 4.8L12 3.6', AC, 0.55, 1, 'wm-s')
  const CR = 'M12.6 0.95A1.3 1.3 0 1 0 12.6 3.45A1.05 1.05 0 1 1 12.6 0.95Z'
  out.push(P(mv(CR, 0.15, 0.2), { fill: SH, 'fill-opacity': 0.25 }, 'wm-s'), P(CR, { fill: AC }, 'wm-s'), P(CR, { fill: url(1) }, 'wm-s'))
  return [GR(), ...out]
}
