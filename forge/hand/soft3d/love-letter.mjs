// forge/hand/soft3d/love-letter.mjs — an open pink envelope with a cream letter sliding out, a big red heart on it (replaces the blue frame and red strip).
const N = 'love-letter'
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
const heart = (x, y, s, deg = 0) => turn(mv(`M0 ${f(8.2 * s)}C${f(-3 * s)} ${f(6.3 * s)} ${f(-9 * s)} ${f(2.2 * s)} ${f(-9 * s)} ${f(-3 * s)}C${f(-9 * s)} ${f(-6 * s)} ${f(-6.8 * s)} ${f(-8 * s)} ${f(-4.4 * s)} ${f(-8 * s)}C${f(-2.4 * s)} ${f(-8 * s)} ${f(-0.8 * s)} ${f(-6.9 * s)} 0 ${f(-5.3 * s)}C${f(0.8 * s)} ${f(-6.9 * s)} ${f(2.4 * s)} ${f(-8 * s)} ${f(4.4 * s)} ${f(-8 * s)}C${f(6.8 * s)} ${f(-8 * s)} ${f(9 * s)} ${f(-6 * s)} ${f(9 * s)} ${f(-3 * s)}C${f(9 * s)} ${f(2.2 * s)} ${f(3 * s)} ${f(6.3 * s)} 0 ${f(8.2 * s)}Z`, x, y), deg, x, y)
// move an absolute M L C Q A path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// turn a path by deg round a point (baked, no transform)
const turn = (d, deg, cx = 12, cy = 12) => { const t = deg * Math.PI / 180, C = Math.cos(t), S = Math.sin(t), R = (x, y) => [cx + (x - cx) * C - (y - cy) * S, cy + (x - cx) * S + (y - cy) * C]
  return d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => { const n = s.trim().split(/[\s,]+/).filter(Boolean).map(Number), o = []
    if (c === 'A') for (let i = 0; i < n.length; i += 7) o.push(n[i], n[i + 1], n[i + 2] + deg, n[i + 3], n[i + 4], ...R(n[i + 5], n[i + 6]))
    else for (let i = 0; i < n.length; i += 2) o.push(...R(n[i], n[i + 1]))
    return c + o.map(f).join(' ') }) }
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
// light: flat face from the upper left (0), a round body (1), a cylinder across its width (2)
const GRADS = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.33, cy: 0.27, r: 0.85 }, [stop(0, SN, 0.58), stop(0.42, SN, 0.05), stop(0.66, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.3), stop(0.3, SN, 0.08), stop(0.6, SH, 0), stop(1, SH, 0.34)]],
]
const PINK = v('c1', '#F59BB2'), RED = v('c2', '#E0243B'), PAPER = v('c3', '#FFFDF8')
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
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.4, 21.5, 9.6)
  // back of the envelope with its flap up
  const B = poly(0.9, [2.6, 9.8], [12, 2.6], [21.4, 9.8], [21.4, 20.4], [2.6, 20.4])
  put(mv(B, 0.4, 0.6), PINK); put(mv(B, 0.4, 0.6), SH, 0.36); put(B, PINK); put(B, SH, 0.24)
  blk(rr(5, 2.6, 14, 15, 1.1), PAPER, { dx: 0.3, dy: 0.4, cls: 'wm-a', rim: 0.3 })
  put(mv(heart(12, 8.4, 0.44), 0.2, 0.4), SH, 0.2, 'wm-s'); blk(heart(12, 8.4, 0.44), RED, { dx: 0.2, dy: 0.35, n: 1, g: 1, cls: 'wm-s' })
  light('M9.2 7.6Q9.3 6.2 10.4 6', 0.55, 0.85, 'wm-s')
  // front pocket
  const K = 'M2.6 10.9Q2.6 9.6 3.7 10.3L11 15.2Q12 15.8 13 15.2L20.3 10.3Q21.4 9.6 21.4 10.9L21.4 18.8Q21.4 20.4 19.8 20.4L4.2 20.4Q2.6 20.4 2.6 18.8Z'
  put(mv(K, 0, -0.6), SH, 0.16)
  put(K, PINK); put(K, url(0)); line(K, SH, 0.35, 0.25)
  dark('M3.2 19.9L10.2 14.8M20.8 19.9L13.8 14.8', 0.5, 0.25)
  light('M3.6 11.2L11.2 16.2Q12 16.7 12.8 16.2L16.4 13.9', 0.5, 0.75)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
