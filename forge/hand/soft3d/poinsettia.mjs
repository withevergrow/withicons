// forge/hand/soft3d/poinsettia.mjs — a poinsettia from above: two rings of pointed red bracts with veins, green leaves peeking out behind and a cluster of gold beads (replaces the star with white beans).
const N = 'poinsettia'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
// a leaf from its base to its tip, w = half width, k = where it is widest
const leaf = (x0, y0, x1, y1, w, k = 0.4) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l * w * 1.35, ny = dx / l * w * 1.35, at = (t, s) => q(x0 + dx * t + nx * s, y0 + dy * t + ny * s)
  return `M${q(x0, y0)}C${at(k * 0.4, 1)} ${at(k * 1.7, 1)} ${q(x1, y1)}C${at(k * 1.7, -1)} ${at(k * 0.4, -1)} ${q(x0, y0)}Z` }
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
const RED = v('c1', '#DB2540'), DEEP = v('c2', '#A3142B'), GOLD = v('c3', '#F2C14E'), GREEN = v('c4', '#2E8B45')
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
  ground(12.2, 21.7, 7.4, 0.9)
  const ring = (n, a0, r, w, c, vein) => { for (let i = 0; i < n; i++) { const a = (a0 + i * 360 / n) * Math.PI / 180, x = Math.cos(a), y = Math.sin(a)
    blk(leaf(12 + x * 1.2, 11.6 + y * 1.2, 12 + x * r, 11.6 + y * r, w, 0.45), c, { dx: c === GREEN ? 0 : 0.35, dy: c === GREEN ? 0 : 0.5, n: 1, rim: 0.3 })
    dark(`M${q(12 + x * 3, 11.6 + y * 3)}L${q(12 + x * r * 0.78, 11.6 + y * r * 0.78)}`, 0.45, vein) } }
  ring(3, 30, 10, 2.1, GREEN, 0)
  ring(6, 0, 9.4, 2.4, DEEP, 0)
  put(ell(12.2, 12.1, 5.2), SH, 0.16)
  ring(6, -90, 8, 2.3, RED, 0.28)
  put(ell(12, 11.7, 1.6), GOLD, 1, 'wm-s'); put(ell(12, 11.7, 1.6), SH, 0.3, 'wm-s')
  for (const [x, y] of [[12, 10], [13.5, 11.2], [12.9, 12.9], [11.1, 12.9], [10.5, 11.2]]) blk(ell(x, y, 1.05), GOLD, { dx: 0.15, dy: 0.25, n: 1, g: 1, cls: 'wm-s', rim: 0.25 })
  light('M11.2 8.4Q11 6.8 11.8 5.4', 0.5, 0.5)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
