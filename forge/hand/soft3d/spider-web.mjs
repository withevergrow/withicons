// forge/hand/soft3d/spider-web.mjs — a silver spider web with six spokes and three sagging rings, and a small round spider sitting on it (replaces the black wheel).
const N = 'spider-web'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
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
const SILK = v('c1', '#B4BECC'), DARK = v('c4', '#3B3F4A'), WHITE = v('edge', '#FFFFFF')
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
  const pt = (r, i) => { const a = (i * 60 - 90) * Math.PI / 180; return [12 + r * Math.cos(a), 11.4 + r * Math.sin(a)] }
  ground(12.2, 21.9, 5.4, 0.8)
  const spokes = [0, 1, 2, 3, 4, 5].map(i => 'M12 11.4L' + q(...pt(9.8, i))).join('')
  const ring = (r, k) => 'M' + q(...pt(r, 0)) + [1, 2, 3, 4, 5, 6].map(i => 'Q' + q(...pt(r * k, i - 0.5)) + ' ' + q(...pt(r, i))).join('') + 'Z'
  const all = spokes + ring(9.1, 0.62) + ring(6.3, 0.62) + ring(3.5, 0.62)
  line(mv(all, 0.3, 0.5), SILK, 1); line(mv(all, 0.3, 0.5), SH, 1, 0.5)
  line(all, SILK, 1); line(mv(all, -0.12, -0.16), SN, 0.35, 0.8, 'wm-shine')
  // the spider
  const sx = 15.6, sy = 14.6
  for (const s of [-1, 1]) line([[2.9, -2.6, 4.1, -0.9], [3.4, -0.9, 4.6, 1], [3.2, 1, 4.1, 3], [2.4, 2.4, 2.8, 4.4]].map(([a, b, c, d]) => `M${q(sx + s * 1.2, sy + b * 0.3)}L${q(sx + s * a, sy + b)}L${q(sx + s * c, sy + d)}`).join(''), DARK, 0.7)
  blk(ell(sx, sy, 2.6, 2.5), DARK, { dx: 0.2, dy: 0.35, g: 1 })
  for (const x of [-0.85, 0.85]) { put(ell(sx + x, sy - 0.1, 0.78, 0.85), WHITE); put(ell(sx + x * 0.85, sy + 0.05, 0.4, 0.46), DARK) }
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
