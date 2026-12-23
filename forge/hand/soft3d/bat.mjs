// forge/hand/soft3d/bat.mjs — a friendly round bat: wide scalloped wings, big ears, bright eyes and a small fanged smile (replaces the black slab with a red ring).
const N = 'bat'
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
const BODY = v('c1', '#5B4C78'), WING = v('c2', '#75639A'), CHEEK = v('c4', '#F08FB0'), INK = v('ink', '#17121F'), WHITE = v('edge', '#FFFFFF')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  // an extruded solid: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, { dx = 0.5, dy = 0.6, n = 2, g = 0, rim = 0.25, ws = 0.36, cls = 'wm-k' } = {}) => {
    if (dx || dy) { const W = wall(d, dx, dy, n); put(W, col, 1, cls); put(W, SH, ws, cls) }
    put(d, col, 1, cls)
    out.push(P(d, { fill: url(g), ...(rim ? { stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' } : {}) }, cls))
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 21.4, 6)
  for (const s of [-1, 1]) { const X = x => f(12 + s * x)
    const w = `M${X(2)} 9.6C${X(4)} 9.4 ${X(5.6)} 7.4 ${X(6.4)} 4.6C${X(9)} 5.4 ${X(10.6)} 8.6 ${X(10.4)} 14.2Q${X(8.6)} 12.6 ${X(7.4)} 15.4Q${X(5.6)} 13.6 ${X(4.4)} 16.6Q${X(3)} 15.6 ${X(1.6)} 16Z`
    blk(w, WING, { dx: 0.3, dy: 0.6 })
    line(`M${X(6.4)} 5.2Q${X(7.6)} 9.6 ${X(7.4)} 14.6M${X(6.2)} 5.6Q${X(5.4)} 10.4 ${X(4.5)} 15.8`, INK, 0.5, 0.4)
    blk(poly(0.6, [12 + s * 0.9, 7.4], [12 + s * 3.9, 2.5], [12 + s * 4.7, 9.4]), BODY, { dx: 0.2, dy: 0.3 })
    put(poly(0.4, [12 + s * 2.2, 7], [12 + s * 3.6, 4.3], [12 + s * 4, 8]), CHEEK, 0.8) }
  for (const x of [10.6, 13.4]) blk(ell(x, 19.2, 0.8, 0.9), BODY, { dx: 0.1, dy: 0.2, n: 1 })
  blk(ell(12, 12.7, 5.4, 6.3), BODY, { dx: 0.4, dy: 0.6, g: 1 })
  for (const x of [9.9, 14.1]) { put(ell(x, 11.2, 1.75, 1.95), WHITE); put(ell(x + (12 - x) * 0.12, 11.4, 1.1, 1.3), INK); put(ell(x - 0.35, 10.8, 0.4), WHITE) }
  put(ell(8.3, 13.7, 0.85, 0.55), CHEEK, 0.75); put(ell(15.7, 13.7, 0.85, 0.55), CHEEK, 0.75)
  put(poly(0.15, [10.6, 14.5], [11.6, 14.8], [11.1, 16]) + poly(0.15, [13.4, 14.5], [12.4, 14.8], [12.9, 16]), WHITE)
  line('M9.9 14.2Q12 15.6 14.1 14.2', INK, 0.55)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
