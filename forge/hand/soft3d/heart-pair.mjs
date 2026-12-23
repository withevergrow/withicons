// forge/hand/soft3d/heart-pair.mjs — two plump hearts side by side, a big red one behind and a pink one in front (replaces the chopped heart and the white-lined heart).
const N = 'heart-pair'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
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
const RED = v('c1', '#E5243F'), PINK = v('c2', '#FF8FAB')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.6, op = 0.65, cls = 'wm-shine') => line(d, SN, w, op, cls)
  // an extruded solid: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, { dx = 0.5, dy = 0.6, n = 2, g = 0, rim = 0.25, ws = 0.36, cls = 'wm-k' } = {}) => {
    if (dx || dy) { const W = wall(d, dx, dy, n); put(W, col, 1, cls); put(W, SH, ws, cls) }
    put(d, col, 1, cls); put(d, url(g), 1, cls)
    if (rim) line(d, SH, 0.35, rim, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.6, 21.4, 7.8)
  const A = heart(8.9, 9.4, 0.78, -10), B = heart(15.5, 14.5, 0.68, 10)
  blk(A, RED, { dx: 0.5, dy: 0.7, g: 1 })
  light('M4.1 9.2Q3.6 6.4 5.8 5.2', 0.85, 0.75)
  put(mv(B, -0.3, 0), SH, 0.2)
  blk(B, PINK, { dx: 0.5, dy: 0.7, g: 1, cls: 'wm-a' })
  light('M11.4 13Q11.2 10.9 12.9 10.3', 0.8, 0.85, 'wm-a')
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
