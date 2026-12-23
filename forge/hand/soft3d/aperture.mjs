// forge/hand/soft3d/aperture.mjs — a camera iris: a dark steel ring, six overlapping metal blades and a glowing blue glass opening (replaces the purple disc with red sticks).
const N = 'aperture'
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
const RING = v('c1', '#3F4550'), BLADE = v('c2', '#8A94A3'), BLUE = v('accent', '#4C9BFF')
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
  const cx = 12, cy = 11.4, R = 7.7, h = 3.9
  ground(12.2, 21.7, 7.6, 1)
  blk(ell(cx, cy, 9.5), RING, { dx: 0.4, dy: 0.8 }); line(ell(cx, cy, 8.8), SN, 0.35, 0.35)
  put(ell(cx, cy, R + 0.3), SH)
  const V = i => { const a = (i * 60 - 60) * Math.PI / 180; return [cx + h * Math.cos(a), cy + h * Math.sin(a)] }
  // where the line from b through a leaves the disc
  const E = i => { const [ax, ay] = V(i), [bx, by] = V(i - 1), ux = (ax - bx) / h, uy = (ay - by) / h, px = ax - cx, py = ay - cy, b = px * ux + py * uy, t = -b + Math.sqrt(b * b - (px * px + py * py - R * R)); return [ax + ux * t, ay + uy * t] }
  blk(ell(cx, cy, 4.2), BLUE, { dx: 0, dy: 0, g: 1 })
  for (let i = 0; i < 6; i++) { const d = `M${q(...V(i))}L${q(...E(i))}A${R} ${R} 0 0 1 ${q(...E(i + 1))}Z`, k = [0.05, 0.22, 0.34, 0.26, 0.12, 0][i]
    put(d, BLADE, 1, 'wm-a'); put(d, url(0), 1, 'wm-a'); if (k) put(d, SH, k, 'wm-a'); line(d, SH, 0.4, 0.55, 'wm-a'); line(`M${q(...V(i))}L${q(...E(i))}`, SN, 0.35, 0.6, 'wm-a') }
  light('M10.2 10.6Q10.6 9.6 11.6 9.3', 0.7, 0.95)
  light('M3.6 9.6Q4.6 5.6 8.2 3.6', 0.65, 0.7)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
