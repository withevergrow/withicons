// forge/hand/soft3d/red-envelope.mjs — an upright red packet (hongbao) with a curved flap, a gold trim line and a round gold coin seal (replaces the tilted slab with a gold bow).
const N = 'red-envelope'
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
const RED = v('c1', '#DC2626'), GOLD = v('c2', '#F5C04A'), DEEP = v('c3', '#9E1316')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.6, op = 0.65, cls = 'wm-shine') => line(d, SN, w, op, cls)
  // an extruded solid: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, { dx = 0.5, dy = 0.6, n = 2, g = 0, rim = 0.25, ws = 0.36, cls = 'wm-k' } = {}) => {
    if (dx || dy) { const W = wall(d, dx, dy, n); put(W, col, 1, cls); put(W, SH, ws, cls) }
    put(d, col, 1, cls); put(d, url(g), 1, cls)
    if (rim) line(d, SH, 0.35, rim, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.4, 21.6, 7.4)
  blk(rr(4.9, 2.2, 13.8, 18.6, 1.7), RED, { dx: 0.7, dy: 0.8, n: 3 })
  // gold cloud corners at the foot
  line('M6.6 16.4L6.6 18.1A1.1 1.1 0 0 0 7.7 19.2L9.6 19.2M17 16.4L17 18.1A1.1 1.1 0 0 1 15.9 19.2L14 19.2', GOLD, 0.6, 0.9)
  const F = 'M4.9 3.9A1.7 1.7 0 0 1 6.6 2.2L17 2.2A1.7 1.7 0 0 1 18.7 3.9L18.7 5.6C17 8.6 14.8 10 11.8 10C8.8 10 6.6 8.6 4.9 5.6Z'
  put(mv('M4.9 5.6C6.6 8.6 8.8 10 11.8 10C14.8 10 17 8.6 18.7 5.6L18.7 4L4.9 4Z', 0, 0.8), SH, 0.22)
  put(F, RED); put(F, url(0)); line('M5 5.7C6.7 8.7 8.8 10 11.8 10C14.8 10 16.9 8.7 18.6 5.7', GOLD, 0.7)
  light('M6.2 5L6.2 4.3Q6.2 3.5 7 3.5L10.4 3.5', 0.6, 0.65)
  // coin seal
  blk(ell(11.8, 11.2, 3.3), GOLD, { dx: 0.3, dy: 0.5, g: 1, cls: 'wm-s' })
  line(ell(11.8, 11.2, 2.45), SH, 0.35, 0.3, 'wm-s')
  blk(poly(0.2, [11.8, 9.8], [13.2, 11.2], [11.8, 12.6], [10.4, 11.2]), RED, { dx: 0, dy: 0, cls: 'wm-s', rim: 0.4 })
  light('M9.4 10.4Q9.8 9.3 10.8 8.8', 0.5, 0.9, 'wm-s')
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
