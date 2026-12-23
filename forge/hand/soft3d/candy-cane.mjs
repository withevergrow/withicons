// forge/hand/soft3d/candy-cane.mjs — an upright candy cane with even red and white slanted stripes and a small green bow (replaces the red cane with teal beans).
const N = 'candy-cane'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
// rounded rect (one radius or [tl, tr, br, bl])
const rr = (x, y, w, h, r) => { const [a, b, c, e] = Array.isArray(r) ? r : [r, r, r, r]
  return `M${q(x + a, y)}L${q(x + w - b, y)}A${b} ${b} 0 0 1 ${q(x + w, y + b)}L${q(x + w, y + h - c)}A${c} ${c} 0 0 1 ${q(x + w - c, y + h)}L${q(x + e, y + h)}A${e} ${e} 0 0 1 ${q(x, y + h - e)}L${q(x, y + a)}A${a} ${a} 0 0 1 ${q(x + a, y)}Z` }
// polygon with corners rounded by r
const poly = (r, ...p) => p.map(([x, y], i) => { const [a, b] = p[(i + p.length - 1) % p.length], [c, e] = p[(i + 1) % p.length]
  const l = Math.hypot(a - x, b - y), m = Math.hypot(c - x, e - y), s = Math.min(r, l / 2), t = Math.min(r, m / 2)
  return `${i ? 'L' : 'M'}${q(x + (a - x) * s / l, y + (b - y) * s / l)}Q${q(x, y)} ${q(x + (c - x) * t / m, y + (e - y) * t / m)}` }).join('') + 'Z'
// move an absolute M L C Q A path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
// light: flat face from the upper left (0), a round body (1), a cylinder across its width (2)
const GRADS = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.33, cy: 0.27, r: 0.85 }, [stop(0, SN, 0.58), stop(0.42, SN, 0.05), stop(0.66, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.3), stop(0.3, SN, 0.08), stop(0.6, SH, 0), stop(1, SH, 0.34)]],
]
const WHITE = v('c1', '#FFFFFF'), RED = v('c2', '#E0262F'), GREEN = v('c3', '#2E8B57')
// a point s along the cane (stem 10.8, half turn 14.77, tip 3), o to its left; stripes are strips between two offset edges
const at = (s, o) => { if (s <= 10.8) return [7.6 - o, 19.2 - s]
  const a = (s - 10.8) / 4.7; if (a >= Math.PI) return [17 + o, 8.4 + s - 25.57]
  return [12.3 - Math.cos(a) * (4.7 + o), 8.4 - Math.sin(a) * (4.7 + o)] }
const stripe = (s, w, k, h) => { const e = o => [0, 0.25, 0.5, 0.75, 1].map(t => at(s + w * t + k * (o + h) / (2 * h), o)), m = [0.25, 0.5, 0.75].map(t => t * 2 * h - h)
  return 'M' + [...e(-h), ...m.map(o => at(s + w + k * (o + h) / (2 * h), o)), ...e(h).reverse(), ...m.reverse().map(o => at(s + k * (o + h) / (2 * h), o))].map(p => q(...p)).join('L') + 'Z' }
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.6, op = 0.65, cls = 'wm-shine') => line(d, SN, w, op, cls)
  // an extruded solid: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, { dx = 0.5, dy = 0.6, n = 2, g = 0, rim = 0.25, ws = 0.36, cls = 'wm-k' } = {}) => {
    if (dx || dy) { const W = wall(d, dx, dy, n); put(W, col, 1, cls); put(W, SH, ws, cls) }
    put(d, col, 1, cls)
    out.push(P(d, { fill: url(g), ...(rim ? { stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' } : {}) }, cls))
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(9.4, 21.5, 5.2)
  const D = `M7.6 19.2L7.6 8.4A4.7 4.7 0 0 1 17 8.4L17 11.4`, W = 4.2
  line(mv(D, 0.5, 0.6), RED, W); line(mv(D, 0.5, 0.6), SH, W, 0.42)
  line(D, SH, W + 0.35, 0.3); line(D, WHITE, W)
  for (let s = 0.4; s < 27.5; s += 3.62) put(stripe(s, 1.8, 1.9, W / 2), RED)
  // rounded body: shade along the inner and right edge, one long shine
  line('M8.95 19.2L8.95 8.4A3.35 3.35 0 0 1 15.65 8.4', SH, 1.3, 0.13)
  line('M18.35 11.4L18.35 8.4A6.05 6.05 0 0 0 16.2 3.8', SH, 1.3, 0.13)
  light('M6.5 18.6L6.5 8.4A5.8 5.8 0 0 1 10.6 2.9', 0.8, 0.75)
  // bow
  for (const s of [-1, 1]) { blk(poly(0.4, [8, 14.4], [8 + s * 1.5, 18], [8 + s * 3, 17.4]), GREEN, { dx: 0.25, dy: 0.3, n: 1 }) }
  for (const s of [-1, 1]) { blk(`M8 14.2C${f(8 + s * 1.4)} 12.2 ${f(8 + s * 4.4)} 11.2 ${f(8 + s * 4.4)} 13.2L${f(8 + s * 4.4)} 15.2C${f(8 + s * 4.4)} 17.1 ${f(8 + s * 1.4)} 16.2 8 14.2Z`, GREEN, { dx: 0.3, dy: 0.4, g: 1 }) }
  blk(rr(6.9, 13.1, 2.2, 2.3, 0.8), GREEN, { dx: 0.2, dy: 0.3, g: 1, rim: 0.35 })
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
