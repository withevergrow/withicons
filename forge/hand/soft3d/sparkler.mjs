// forge/hand/soft3d/sparkler.mjs — a lit sparkler: a steel wire with a grey coated end throwing a bright gold burst of rays and sparks (replaces the red stick and loose beans).
const N = 'sparkler'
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
  ['radialGradient', { id: id(3), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, v('c2', '#FFB81F'), 0.55), stop(1, v('c2', '#FFB81F'), 0)]],
]
const STEEL = v('c1', '#8A9AA5'), GOLD = v('c2', '#FFB81F'), PALE = v('c3', '#FFF0B0'), HOT = v('c4', '#FF7A3D')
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
  // a round tube along a centre line
  const tube = (d, col, w, { dx = 0.3, dy = 0.4, cls = 'wm-k', ridge = 0.5 } = {}) => {
    line(mv(d, dx, dy), col, w, 1, cls); line(mv(d, dx, dy), SH, w, 0.42, cls); line(d, col, w, 1, cls)
    if (ridge) line(mv(d, -w * 0.16, -w * 0.2), SN, w * 0.3, ridge, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(9.4, 21.7, 6.4, 0.9)
  tube('M3 20.8L13.4 10.6', STEEL, 1.1); tube('M8 15.9L13.6 10.4', STEEL, 1.9, { ridge: 0.35 })
  put(ell(14.8, 9.2, 8), url(3), 1, 'wm-a')
  // tapered rays, long and short
  const ray = (a, r0, r1, w) => { const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), g = q; return `M${g(14.8 + c * r0 - s * w, 9.2 + s * r0 + c * w)}L${g(14.8 + c * r1, 9.2 + s * r1)}L${g(14.8 + c * r0 + s * w, 9.2 + s * r0 - c * w)}Z` }
  let long = '', short = ''
  for (let i = 0; i < 12; i++) { const a = i * 30 - 90; if (a === 120 || a === 150) continue; if (i % 2) short += ray(a, 1, 5.4, 0.75); else long += ray(a, 1, 7.4, 0.95) }
  put(mv(short, 0.2, 0.3), HOT, 0.8, 'wm-a'); put(short, HOT, 1, 'wm-a'); put(mv(long, 0.25, 0.4), HOT, 1, 'wm-a'); put(long, GOLD, 1, 'wm-a')
  put(star(14.8, 9.2, 4.2, 2, 8, 0.3, -90), GOLD, 1, 'wm-a'); put(star(14.8, 9.2, 2.9, 1.5, 8, 0.3, -90), PALE, 1, 'wm-a'); put(ell(14.8, 9.2, 1.2), SN, 1, 'wm-a')
  for (const [x, y, r] of [[5.6, 6, 2.1], [20, 17.4, 1.9], [8.4, 2.9, 1.2]]) blk(star(x, y, r, r * 0.4, 4, 0.2), GOLD, { dx: 0.1, dy: 0.25, n: 1, cls: 'wm-s', rim: 0.2 })
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
