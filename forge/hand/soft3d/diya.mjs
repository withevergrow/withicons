// forge/hand/soft3d/diya.mjs — a terracotta diya with a gold-dotted rim, a pool of oil and one tall glowing flame (replaces the boat with a hollow brown flame).
const N = 'diya'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
// rounded rect (one radius or [tl, tr, br, bl])
const rr = (x, y, w, h, r) => { const [a, b, c, e] = Array.isArray(r) ? r : [r, r, r, r]
  return `M${q(x + a, y)}L${q(x + w - b, y)}A${b} ${b} 0 0 1 ${q(x + w, y + b)}L${q(x + w, y + h - c)}A${c} ${c} 0 0 1 ${q(x + w - c, y + h)}L${q(x + e, y + h)}A${e} ${e} 0 0 1 ${q(x, y + h - e)}L${q(x, y + a)}A${a} ${a} 0 0 1 ${q(x + a, y)}Z` }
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
  ['radialGradient', { id: id(3), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, v('c2', '#FFA91F'), 0.5), stop(1, v('c2', '#FFA91F'), 0)]],
]
const CLAY = v('c1', '#CB6A35'), AMBER = v('c2', '#FFA91F'), HOT = v('c3', '#FF7A2F'), PALE = v('c4', '#FFF0A8'), GOLD = v('accent', '#FFC94A')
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
  ground(12.2, 21.6, 7.6)
  put(ell(12, 8.4, 7, 7), url(3), 1, 'wm-a')
  blk(rr(8.6, 18.6, 6.8, 2.4, 1), CLAY, { dx: 0.3, dy: 0.4 })
  blk(sym('M12 12.4L20.4 12.4Q21.9 12.4 21.6 13.8C20.6 17.6 17 19.8 12 19.8'), CLAY, { dx: 0.4, dy: 0.6 })
  blk(ell(12, 12.9, 9.7, 2.4), CLAY, { dx: 0, dy: 0 })
  put(ell(12, 12.9, 8.1, 1.65), SH, 0.45); put(ell(12, 13.2, 7.4, 1.25), AMBER, 0.85); put(ell(12, 13.2, 3.4, 0.7), PALE, 0.8)
  for (const [x, y] of [[4.9, 15.7], [7.5, 16.9], [10.5, 17.5], [13.5, 17.5], [16.5, 16.9], [19.1, 15.7]]) blk(ell(x, y, 0.62), GOLD, { dx: 0.1, dy: 0.2, n: 1, g: 1, rim: 0 })
  light('M3.6 13.3Q4.6 14.4 7 14.9', 0.55, 0.6)
  line('M12 13.2L12 11.4', SH, 0.8, 0.8)
  const FL = 'M12 1.8C12.8 4.4 15.9 6.2 15.9 9.1C15.9 11.3 14.2 12.6 12 12.6C9.8 12.6 8.1 11.3 8.1 9.1C8.1 6.2 11.2 4.4 12 1.8Z'
  put(FL, HOT, 1, 'wm-a')
  put('M12 3.8C12.6 5.8 15 7.2 15 9.4C15 11.1 13.7 12.2 12 12.2C10.3 12.2 9 11.1 9 9.4C9 7.2 11.4 5.8 12 3.8Z', AMBER, 1, 'wm-a')
  put('M12 7C12.4 8.2 13.7 9 13.7 10.3C13.7 11.4 12.9 12 12 12C11.1 12 10.3 11.4 10.3 10.3C10.3 9 11.6 8.2 12 7Z', PALE, 1, 'wm-a')
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
