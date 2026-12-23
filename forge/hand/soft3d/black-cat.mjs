// forge/hand/soft3d/black-cat.mjs — an arched black cat with a curled tail, round friendly face, yellow slit-pupil eyes and a pink nose (replaces the slab with holes and a red tail).
const N = 'black-cat'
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
const FUR = v('c1', '#474253'), EYE = v('c2', '#FFD23F'), LIT = v('c3', '#6B647A'), PINK = v('c4', '#F29BB0'), INK = v('ink', '#121016'), WHITE = v('edge', '#FFFFFF')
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
  // a round tube along a centre line
  const tube = (d, col, w, { dx = 0.3, dy = 0.4, cls = 'wm-k', ridge = 0.5 } = {}) => {
    line(mv(d, dx, dy), col, w, 1, cls); line(mv(d, dx, dy), SH, w, 0.42, cls); line(d, col, w, 1, cls)
    if (ridge) line(mv(d, -w * 0.16, -w * 0.2), SN, w * 0.3, ridge, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(11.6, 21.6, 8.6)
  tube('M5.8 13.6C2.4 12.2 1.7 8.4 3.6 6.4C5 4.9 5 3.6 3.9 2.7', FUR, 1.9, { cls: 'wm-a', ridge: 0.3 })
  // far legs, then the arched body with near legs
  put(rr(7.4, 14, 2.6, 6.6, 1.2) + rr(12.4, 14, 2.6, 6.6, 1.2), FUR); put(rr(7.4, 14, 2.6, 6.6, 1.2) + rr(12.4, 14, 2.6, 6.6, 1.2), SH, 0.5)
  blk('M4.6 20C4.6 17.4 4 15.6 4.4 13C5 8.4 7.6 6 10.8 6C14.6 6 17.4 9 17.6 13C17.7 15.4 17.5 17.6 17.5 20Q17.5 21 16.5 21L15.2 21Q14.2 21 14.2 20L14 17.2C12.6 15.2 9.6 15.2 8.2 17.2L8 20Q8 21 7 21L5.6 21Q4.6 21 4.6 20Z', FUR, { dx: 0.35, dy: 0.45, g: 1 })
  light('M5.8 12.4Q6.3 8.8 9 7.6', 0.7, 0.4)
  // head
  for (const s of [-1, 1]) { const e = 16.6; blk(poly(0.6, [e + s * 1, 6.4], [e + s * 4.1, 2.6], [e + s * 4.9, 8.6]), FUR, { dx: 0.15, dy: 0.25 }); put(poly(0.4, [e + s * 2.3, 6.2], [e + s * 3.8, 4.2], [e + s * 4.2, 7.4]), PINK, 0.85) }
  put(ell(16.2, 10.5, 5.2, 4.6), SH, 0.25)
  blk(ell(16.6, 9.8, 5.2, 4.5), FUR, { dx: 0.3, dy: 0.45, g: 1 })
  for (const x of [14.5, 18.7]) { put(ell(x, 9.5, 1.5, 1.6), EYE); put(ell(x, 9.6, 0.5, 1.25), INK); put(ell(x - 0.45, 8.9, 0.32), WHITE) }
  put(poly(0.25, [15.9, 11.2], [17.3, 11.2], [16.6, 12]), PINK)
  line('M15.4 12.6Q16.1 13.1 16.6 12.3Q17.1 13.1 17.8 12.6', LIT, 0.45)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
