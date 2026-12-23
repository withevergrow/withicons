// forge/hand/soft3d/spray-can.mjs — a pink spray-paint can with a steel shoulder, a dark nozzle and a puff of paint droplets (replaces the purple bottle with red pills).
const N = 'spray-can'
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
const PINK = v('c1', '#FF3EA5'), DARK = v('c2', '#34343F'), STEEL = v('c3', '#C3CBD6'), YEL = v('c4', '#FFE14A')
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
  ground(8.8, 21.4, 7)
  blk(rr(3.4, 9.2, 10, 11.6, [1.4, 1.4, 1.6, 1.6]), PINK, { dx: 0.5, dy: 0.6, g: 2 })
  put(rr(3.4, 12.4, 10, 4.9, 0), YEL); put(rr(3.4, 12.4, 10, 4.9, 0), url(2)); put(star(8.4, 14.85, 1.9, 0.85, 5, 0.3), PINK)
  blk(rr(3.6, 19.2, 9.6, 1.6, 0.8), STEEL, { dx: 0.4, dy: 0.5, g: 2 })
  blk('M4 9.6C4 7.4 5.8 6.4 6.6 6.2L10.2 6.2C11 6.4 12.8 7.4 12.8 9.6Z', STEEL, { dx: 0.35, dy: 0.3, g: 2 })
  blk(rr(3.4, 8.9, 10, 1.3, 0.6), STEEL, { dx: 0.3, dy: 0.35, g: 2 })
  blk(rr(6.5, 2.7, 3.8, 3.9, [1.2, 0.9, 0.4, 0.4]), DARK, { dx: 0.3, dy: 0.3, g: 2 }); put(ell(9.5, 4.2, 0.55), PINK)
  light('M4.9 11L4.9 18', 0.8, 0.6); light('M7.4 5.4L7.4 4.4Q7.4 3.6 8.2 3.6', 0.45, 0.6)
  put('M10.6 4.2L20.4 0.9Q22.6 4.6 20.4 8.3Z', PINK, 0.2, 'wm-s')
  for (const [x, y, r] of [[13.2, 4.3, 0.65], [15.7, 3, 0.8], [15.9, 5.7, 0.75], [18.4, 1.9, 0.75], [18.8, 4.5, 1.05], [18.5, 7.2, 0.8], [21.4, 2.9, 0.8], [21.6, 6.2, 0.75]]) blk(ell(x, y, r), PINK, { dx: 0.1, dy: 0.25, n: 1, g: 1, rim: 0, cls: 'wm-s' })
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
