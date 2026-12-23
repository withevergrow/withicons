// forge/hand/soft3d/piano.mjs — a slice of real piano keyboard: glossy black case, gold strip, five ivory keys and three raised black keys (replaces the blue grid).
const N = 'piano'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
// rounded rect (one radius or [tl, tr, br, bl])
const rr = (x, y, w, h, r) => { const [a, b, c, e] = Array.isArray(r) ? r : [r, r, r, r]
  return `M${q(x + a, y)}L${q(x + w - b, y)}A${b} ${b} 0 0 1 ${q(x + w, y + b)}L${q(x + w, y + h - c)}A${c} ${c} 0 0 1 ${q(x + w - c, y + h)}L${q(x + e, y + h)}A${e} ${e} 0 0 1 ${q(x, y + h - e)}L${q(x, y + a)}A${a} ${a} 0 0 1 ${q(x + a, y)}Z` }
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
const IVORY = v('c1', '#FFFDF6'), BLACK = v('c2', '#2A2C34'), GOLD = v('c3', '#D9AE5A'), LINE = v('c4', '#8E8878')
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
  ground(12.4, 21.3, 10.4)
  blk(rr(1.6, 3.6, 20.4, 15.8, 1.9), BLACK, { dx: 0.5, dy: 0.9, n: 3 }); line(rr(1.8, 3.8, 20, 15.4, 1.7), SN, 0.3, 0.28)
  blk(rr(3, 6.4, 17.6, 1, 0.3), GOLD, { dx: 0, dy: 0, g: 2 })
  for (let i = 0; i < 5; i++) { const d = rr(3 + i * 3.52, 7.4, 3.52, 10.4, [0, 0, 0.8, 0.8])
    put(d, LINE); put(rr(3.1 + i * 3.52, 7.4, 3.3, 9.6, [0, 0, 0.8, 0.8]), IVORY); put(rr(3.1 + i * 3.52, 7.4, 3.3, 9.6, [0, 0, 0.8, 0.8]), url(0), 0.45) }
  put(rr(3, 7.4, 17.6, 0.9, 0), SH, 0.22)
  for (const i of [1, 2, 4]) { const x = 3 + i * 3.52 - 1.1; put(rr(x + 0.3, 7.4, 2.4, 6.9, [0, 0, 0.6, 0.6]), SH, 0.25, 'wm-a')
    put(rr(x, 7.4, 2.2, 6.3, [0, 0, 0.5, 0.5]), BLACK, 1, 'wm-a'); put(rr(x, 7.4, 2.2, 6.3, [0, 0, 0.5, 0.5]), url(2), 0.6, 'wm-a'); put(rr(x + 0.4, 7.4, 1.4, 5, [0, 0, 0.4, 0.4]), SN, 0.24, 'wm-a') }
  light('M3.2 5L9.4 5', 0.7, 0.6)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
