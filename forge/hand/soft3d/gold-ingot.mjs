// forge/hand/soft3d/gold-ingot.mjs — a tidy pyramid of three gold bars, each a tapered block with a lit top and a stamped panel (replaces the red and blue frame on broken bars).
const N = 'gold-ingot'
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
const star = (x, y, R, r, n = 5, c = 0.3, a0 = -90) => poly(c, ...Array.from({ length: n * 2 }, (_, i) => { const a = (a0 + i * 180 / n) * Math.PI / 180, k = i % 2 ? r : R; return [x + k * Math.cos(a), y + k * Math.sin(a)] }))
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
const GOLD = v('c1', '#F0B429'), TOP = v('c2', '#FFDF7A'), DEEP = v('c4', '#B07F0A')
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
  ground(12.2, 20.6, 10.6, 1.2)
  const bar = (x, y) => { const w = 10
    const top = poly(0.35, [x + 1.9, y], [x + w - 1.9, y], [x + w - 0.9, y + 2.2], [x + 0.9, y + 2.2]), front = poly(0.5, [x + 0.9, y + 2.1], [x + w - 0.9, y + 2.1], [x + w, y + 7.2], [x, y + 7.2])
    put(mv(front, 0.25, 0.4), DEEP); put(mv(front, 0.25, 0.4), SH, 0.25)
    blk(front, GOLD, { dx: 0, dy: 0 }); blk(top, TOP, { dx: 0, dy: 0, rim: 0.2 })
    const s = poly(0.3, [x + 2.9, y + 3.6], [x + w - 2.9, y + 3.6], [x + w - 2.4, y + 5.8], [x + 2.4, y + 5.8])
    put(s, DEEP, 0.4); line(mv(s, 0.12, 0.18), TOP, 0.3, 0.7)
    light(`M${q(x + 1.4, y + 2.35)}L${q(x + w - 1.6, y + 2.35)}`, 0.45, 0.85) }
  bar(1.8, 12.7); bar(12.1, 12.7)
  put(poly(0.3, [6.6, 12.9], [9.9, 12.9], [10.8, 14.7], [6, 14.7]) + poly(0.3, [14, 12.9], [17.7, 12.9], [18.4, 14.7], [13.1, 14.7]), SH, 0.24)
  bar(6.95, 5.9)
  put(star(17.8, 5.2, 1.9, 0.55, 4, 0.2), SN); line(star(17.8, 5.2, 1.9, 0.55, 4, 0.2), DEEP, 0.25, 0.7)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
