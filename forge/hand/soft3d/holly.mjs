// forge/hand/soft3d/holly.mjs — two glossy spiky holly leaves spreading under three round red berries (replaces the brown rings).
const N = 'holly'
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
const GREEN = v('c1', '#2E8B45'), RED = v('c2', '#D7263D')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  // an extruded solid: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, { dx = 0.5, dy = 0.6, n = 2, g = 0, rim = 0.25, ws = 0.36, cls = 'wm-k' } = {}) => {
    if (dx || dy) { const W = wall(d, dx, dy, n); put(W, col, 1, cls); put(W, SH, ws, cls) }
    put(d, col, 1, cls); put(d, url(g), 1, cls)
    if (rim) line(d, SH, 0.35, rim, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 21.4, 8.6)
  for (const s of [-1, 1]) { const X = x => f(12 + s * x)
    // a holly leaf: scooped edges between sharp points
    const d = `M${X(0.2)} 9.6Q${X(2.4)} 9.8 ${X(4)} 7.7Q${X(4.6)} 10.4 ${X(7.5)} 9.6Q${X(6.9)} 12.4 ${X(9.7)} 13.2Q${X(7.9)} 15.3 ${X(10)} 19.6Q${X(6.8)} 17.6 ${X(4.9)} 20Q${X(4.4)} 17.2 ${X(1.7)} 18Q${X(2.4)} 15.4 ${X(0.2)} 14.4Z`
    blk(d, GREEN, { dx: 0.4, dy: 0.7 })
    line(`M${X(1)} 11.4Q${X(5)} 13.4 ${X(8.6)} 17.9`, SN, 0.55, 0.5)
    line(`M${X(3.6)} 12.8L${X(5)} 11.1M${X(5.7)} 14.5L${X(7.4)} 13.3M${X(3.4)} 12.8L${X(3.4)} 15.4M${X(5.7)} 14.5L${X(5.6)} 17`, SN, 0.4, 0.35) }
  for (const [x, y] of [[12, 5.5], [9.4, 9.7], [14.6, 9.7]]) { put(ell(x + 0.3, y + 0.6, 2.75), SH, 0.24, 'wm-a'); blk(ell(x, y, 2.65), RED, { dx: 0.25, dy: 0.35, n: 1, g: 1, cls: 'wm-a' }); put(ell(x - 0.9, y - 1, 0.6, 0.5), SN, 0.9, 'wm-a'); put(ell(x + 0.5, y + 0.9, 0.28), SH, 0.4, 'wm-a') }
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
