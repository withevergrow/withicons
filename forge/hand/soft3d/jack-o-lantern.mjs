// forge/hand/soft3d/jack-o-lantern.mjs — a round ribbed pumpkin with a glowing carved grin, a curled green stem and a leaf (replaces the green eyes and yellow plate mouth).
const N = 'jack-o-lantern'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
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
const ORANGE = v('c1', '#F7892A'), GREEN = v('c2', '#5A8F34'), LEAF = v('c3', '#7BB33F'), GLOW = v('c4', '#FFD84D'), INK = v('ink', '#5A2408')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.6, op = 0.65, cls = 'wm-shine') => line(d, SN, w, op, cls)
  const dark = (d, w = 0.5, op = 0.3, cls = 'wm-k') => line(d, SH, w, op, cls)
  // an extruded solid: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, { dx = 0.5, dy = 0.6, n = 2, g = 0, rim = 0.25, ws = 0.36, cls = 'wm-k' } = {}) => {
    if (dx || dy) { const W = wall(d, dx, dy, n); put(W, col, 1, cls); put(W, SH, ws, cls) }
    put(d, col, 1, cls)
    out.push(P(d, { fill: url(g), ...(rim ? { stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' } : {}) }, cls))
  }
  // a round tube along a centre line
  const tube = (d, col, w, { dx = 0.3, dy = 0.4, cls = 'wm-k', ridge = 0.5 } = {}) => {
    line(mv(d, dx, dy), col, w, 1, cls); line(mv(d, dx, dy), SH, w, 0.42, cls); line(d, col, w, 1, cls)
    if (ridge) line(mv(d, -w * 0.16, -w * 0.2), SN, w * 0.3, ridge, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 21.5, 9)
  tube('M12.2 8C12 6 12.2 4.4 13.8 3', GREEN, 2.3)
  blk('M13.4 6.4C14.2 3.4 17 2.6 20 3.6C19 6.6 16.2 7.8 13.4 6.4Z', LEAF, { dx: 0.25, dy: 0.45, cls: 'wm-s' }); dark('M14.4 6Q16.2 4.4 18.4 4.2', 0.4, 0.35, 'wm-s')
  for (const [x, rx, ry, y] of [[6.6, 4.7, 5.9, 14.2], [17.4, 4.7, 5.9, 14.2], [9, 4.6, 6.5, 14.2], [15, 4.6, 6.5, 14.2], [12, 4.4, 6.8, 14.2]]) blk(ell(x, y, rx, ry), ORANGE, { dx: 0.2, dy: 0.5, g: 1, rim: 0.3 })
  // glowing face: dark carved edge, warm light inside
  const face = [poly(0.5, [6.4, 13.2], [8.7, 9.7], [10.9, 13.2]), poly(0.5, [13.1, 13.2], [15.3, 9.7], [17.6, 13.2]), poly(0.3, [11, 15.2], [12, 13.7], [13, 15.2]),
    'M5.9 15.2C7.2 16.2 8.3 16.5 9.3 16.6L9.8 17.7L11 17.8L11.4 16.8L12.6 16.8L13 17.8L14.2 17.7L14.7 16.6C15.7 16.5 16.8 16.2 18.1 15.2C17.4 18.3 15 19.8 12 19.8C9 19.8 6.6 18.3 5.9 15.2Z']
  for (const d of face) { put(d, INK); line(d, INK, 0.7) }
  for (const d of face) { put(mv(d, 0.15, 0.25), GLOW) }
  light('M3.2 13Q3.6 10.6 5.4 9.5', 0.75, 0.6)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
