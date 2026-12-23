// forge/hand/soft3d/violin.mjs — an upright violin in amber varnish with f-holes, black fingerboard and tailpiece, pegs and a scroll, its bow crossed behind (replaces the purple ukulele).
const N = 'violin'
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
const BODY = v('c1', '#C4622A'), EBONY = v('c2', '#26201D'), GOLD = v('c3', '#E8A75B'), NECK = v('c4', '#7E3512'), HAIR = v('tint', '#F6EBDD')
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
  ground(12.2, 21.8, 6.6, 0.9)
  // bow
  line('M4.2 20.6L20.8 5.2', HAIR, 0.8); line('M4.2 20.6L20.8 5.2', SH, 0.8, 0.12)
  tube('M3.2 20.2Q11.4 10.6 20.2 4.4L20.9 5', NECK, 0.95); blk(poly(0.3, [3.6, 18.6], [5.4, 18.9], [5.2, 20.8], [3.8, 21]), EBONY, { dx: 0.1, dy: 0.2, n: 1 })
  // scroll, pegs, neck
  for (const y of [3.7, 5.1]) line(`M10 ${y}L14 ${y}`, EBONY, 0.8)
  blk(rr(11, 2.4, 2, 7.6, 0.8), NECK, { g: 2, dx: 0.25, dy: 0.3 }); blk(ell(12, 2.4, 1.45), NECK, { g: 1, dx: 0.2, dy: 0.3 }); line('M12.6 2.4A0.6 0.6 0 1 1 12 1.8', GOLD, 0.4)
  const B = sym('M12 7.9C15 7.9 16.8 9 16.8 11C16.8 12 16.4 12.4 16.6 13.1C14.9 13.2 14.8 15.4 16.7 15.7C17.8 16.4 18.2 17.2 18.2 18.3C18.2 20.6 15.8 21.6 12 21.6')
  blk(B, BODY, { dx: 0.5, dy: 0.7, g: 0 }); line(sym('M12 8.8C14.6 8.8 16 9.6 16 11.2C16 13 14.4 12.8 14.3 14.4C14.2 16.2 17.3 16 17.3 18.4C17.3 20.2 15.2 20.8 12 20.8'), GOLD, 0.35, 0.6)
  for (const s of [-1, 1]) line(`M${f(12 + s * 2.3)} 13.8Q${f(12 + s * 3.5)} 14 ${f(12 + s * 2.9)} 15.4Q${f(12 + s * 2.4)} 16.8 ${f(12 + s * 3.7)} 17`, EBONY, 0.55)
  blk(poly(0.25, [11.2, 5.6], [12.8, 5.6], [13.2, 13.6], [10.8, 13.6]), EBONY, { dx: 0.2, dy: 0.35, n: 1, g: 2 })
  blk(poly(0.35, [10.7, 17.4], [13.3, 17.4], [12.7, 20.9], [11.3, 20.9]), EBONY, { dx: 0.15, dy: 0.3, n: 1 })
  line('M11.6 6L11.5 17.8M12.4 6L12.5 17.8', HAIR, 0.2, 0.9)
  blk(rr(10.2, 15.7, 3.6, 0.8, 0.3), GOLD, { dx: 0.1, dy: 0.25, n: 1 })
  light('M7.9 11.4Q8 9.6 9.6 9.1', 0.6, 0.7); light('M6.7 18.6Q6.8 17.2 7.9 16.6', 0.6, 0.65)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
