// forge/hand/soft3d/jalebi.mjs — a glossy orange jalebi: one plump syrupy tube coiled into a tight spiral with a loose tail (replaces the snail-like disc).
const N = 'jalebi'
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
const ORANGE = v('c1', '#FF9A1C'), SYRUP = v('c2', '#FFC94A'), DEEP = v('c3', '#C9500A')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.6, op = 0.65, cls = 'wm-shine') => line(d, SN, w, op, cls)
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 21.4, 7.6)
  // a hand-poured spiral of three and a bit laps ending in a loose, dripping tail
  const pts = Array.from({ length: 45 }, (_, i) => { const a = i * 6.1 * Math.PI / 44, r = 0.2 + 1.36 * a / Math.PI + 0.22 * Math.sin(a * 1.5); return [11.3 + r * Math.cos(a - 1.2) * 1.06, 10.9 + r * Math.sin(a - 1.2)] })
  pts.push([14.6, 2.6], [17.4, 3.4], [19.4, 3.2], [21.2, 4.6])
  const d = `M${q(...pts[0])}` + pts.slice(1, -1).map(([x, y], i) => { const [c, e] = pts[i + 2]; return 'Q' + q(x, y) + ' ' + q((x + c) / 2, (y + e) / 2) }).join('')
  line(mv(d, 0.45, 0.85), DEEP, 2.9); line(mv(d, 0.45, 0.85), SH, 2.9, 0.28)
  put(ell(11.3, 11, 6.4), DEEP)
  line(d, DEEP, 2.85); line(d, ORANGE, 2.2); line(mv(d, -0.2, -0.3), SYRUP, 0.95, 0.9)
  light('M4 9.6Q4.8 6.4 7.4 4.8', 0.6, 0.9); light('M17.6 14.4Q16.4 16.6 14.4 17.6', 0.5, 0.75); light('M7.2 9.6Q7.8 8 9.2 7.2', 0.5, 0.85)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
