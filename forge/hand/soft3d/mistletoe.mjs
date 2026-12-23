// forge/hand/soft3d/mistletoe.mjs — a hanging mistletoe sprig: a red satin bow, four paddle-shaped green leaves and three pearly white berries (replaces the red lump on two green blobs).
const N = 'mistletoe'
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
const GREEN = v('c1', '#4E8B3A'), RED = v('c2', '#D02A35'), PEARL = v('c3', '#F7F4E8'), LIGHT = v('c4', '#74B058')
// a paddle-shaped leaf: narrow base, round tip
const paddle = (x0, y0, x1, y1, w) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l * w, ny = dx / l * w, at = (t, s) => q(x0 + dx * t + nx * s, y0 + dy * t + ny * s)
  return `M${at(0, 0)}C${at(0.2, 0.5)} ${at(0.4, 1)} ${at(0.68, 1)}C${at(0.88, 1)} ${at(1, 0.6)} ${at(1, 0)}C${at(1, -0.6)} ${at(0.88, -1)} ${at(0.68, -1)}C${at(0.4, -1)} ${at(0.2, -0.5)} ${at(0, 0)}Z` }
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.6, op = 0.65, cls = 'wm-shine') => line(d, SN, w, op, cls)
  const dark = (d, w = 0.5, op = 0.3, cls = 'wm-k') => line(d, SH, w, op, cls)
  // an extruded solid: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, { dx = 0.5, dy = 0.6, n = 2, g = 0, rim = 0.25, ws = 0.36, cls = 'wm-k' } = {}) => {
    if (dx || dy) { const W = wall(d, dx, dy, n); put(W, col, 1, cls); put(W, SH, ws, cls) }
    put(d, col, 1, cls); put(d, url(g), 1, cls)
    if (rim) line(d, SH, 0.35, rim, cls)
  }
  // a round tube along a centre line
  const tube = (d, col, w, { dx = 0.3, dy = 0.4, cls = 'wm-k', ridge = 0.5 } = {}) => {
    line(mv(d, dx, dy), col, w, 1, cls); line(mv(d, dx, dy), SH, w, 0.42, cls); line(d, col, w, 1, cls)
    if (ridge) line(mv(d, -w * 0.16, -w * 0.2), SN, w * 0.3, ridge, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 21.7, 6.6, 0.9)
  tube('M12 5L12 11', GREEN, 1)
  const lf = (x, y, w, c) => { for (const s of [-1, 1]) { const d = paddle(12, 9.4, 12 + s * x, y, w); blk(d, c, { dx: 0.4, dy: 0.6 }); dark(`M${f(12 + s * x * 0.22)} ${f(9.4 + (y - 9.4) * 0.22)}Q${f(12 + s * x * 0.55)} ${f(9.4 + (y - 9.4) * 0.45)} ${f(12 + s * x * 0.82)} ${f(9.4 + (y - 9.4) * 0.8)}`, 0.5, 0.35) } }
  lf(9.4, 12.6, 2.1, LIGHT); lf(6.2, 20.6, 2.7, GREEN)
  light('M6.6 18.6Q6.4 17 7.6 15.2', 0.55, 0.45)
  // berries
  for (const [x, y] of [[10.1, 11.3], [13.9, 11.3], [12, 14.2]]) { put(ell(x + 0.2, y + 0.4, 1.95), SH, 0.25, 'wm-s'); blk(ell(x, y, 1.85), PEARL, { dx: 0.15, dy: 0.2, n: 1, g: 1, cls: 'wm-s', rim: 0.3 }); put(ell(x + 0.35, y + 0.55, 0.22), SH, 0.45, 'wm-s') }
  // bow
  for (const s of [-1, 1]) blk(poly(0.35, [12, 5], [12 + s * 1.5, 9], [12 + s * 3.4, 8.3]), RED, { dx: 0.25, dy: 0.3, n: 1, cls: 'wm-a' })
  for (const s of [-1, 1]) { const X = x => f(12 + s * x); blk(`M12 4.7C${X(1.6)} 2.4 ${X(5.6)} 1 ${X(5.7)} 3.2L${X(5.7)} 5.4C${X(5.6)} 7.5 ${X(1.6)} 6.8 12 4.7Z`, RED, { dx: 0.3, dy: 0.45, g: 1, cls: 'wm-a' }); dark(`M${X(1.6)} 4.6Q${X(2.6)} 4.1 ${X(3.5)} 4.1`, 0.5, 0.35, 'wm-a') }
  blk(rr(10.8, 3.5, 2.4, 2.4, 0.9), RED, { dx: 0.2, dy: 0.3, g: 1, cls: 'wm-a', rim: 0.35 })
  light('M7.6 3.6Q7.8 2.8 8.8 2.9', 0.5, 0.8, 'wm-a')
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
