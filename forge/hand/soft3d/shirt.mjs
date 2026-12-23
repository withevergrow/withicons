// forge/hand/soft3d/shirt.mjs — a front-view blue T-shirt: ribbed crew neck, short sleeves with hems, soft folds (replaces the tilted cardboard cut-out).
const N = 'shirt'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
// close a right-hand half outline (M L C Q, from the axis x = 12 back to it) with its mirror image
const sym = d => { const s = d.match(/[MLCQ][^MLCQ]*/g).map(t => [t[0], t.slice(1).trim().split(/[\s,]+/).map(Number)]), pts = s.map(([, n]) => n.slice(-2))
  let o = d
  for (let i = s.length - 1; i > 0; i--) { const [c, n] = s[i], m = []; for (let k = n.length - 4; k >= 0; k -= 2) m.push(24 - n[k], n[k + 1]); m.push(24 - pts[i - 1][0], pts[i - 1][1]); o += c + m.map(f).join(' ') }
  return o + 'Z' }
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
const BLUE = v('c1', '#3F7FE0'), DEEP = v('c2', '#2457AE')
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
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 21.7, 7.4)
  const K = 'M8.4 3Q12 1.7 15.6 3C15.4 5.6 14 7 12 7C10 7 8.6 5.6 8.4 3Z'
  put(K, DEEP); put(K, SH, 0.3); line('M8.9 3.4Q12 2.3 15.1 3.4', BLUE, 0.5, 0.8)
  const B = sym('M12 6.3C14 6.3 15.4 5.1 15.7 2.9L19.6 4.4Q20.6 4.8 21.1 5.8L23 10.2Q23.3 11 22.5 11.4L19.6 12.7Q18.7 13 18.3 12.2L18.3 19.2Q18.3 20.8 16.7 20.8L12 20.8')
  blk(B, BLUE, { dx: 0.5, dy: 0.7 })
  line('M7.3 3.2C7.7 5.8 9.4 7.3 12 7.3C14.6 7.3 16.3 5.8 16.7 3.2', DEEP, 0.5, 0.85)
  dark('M18.3 12L17.8 8M5.7 12L6.2 8', 0.5, 0.35); dark('M22.1 9.6L18.7 11.2M1.9 9.6L5.3 11.2', 0.4, 0.3); dark('M6.2 19.6L17.8 19.6', 0.4, 0.25)
  dark('M8 13.6Q8.6 16 8 18M15.9 12.4Q15.2 15.4 16.2 18', 0.6, 0.14)
  light('M3.9 7.4Q4.6 5.6 6.2 5', 0.7, 0.65); light('M7 9.6L7 13.4', 0.7, 0.4)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
