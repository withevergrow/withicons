// forge/hand/soft3d/christmas-tree.mjs — a front-view Christmas tree: three snow-free green tiers, a gold star on top, red and gold baubles, gold garlands and a brown trunk (replaces the tilted slab with a brown star).
const N = 'christmas-tree'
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
const star = (x, y, R, r, n = 5, c = 0.3, a0 = -90) => poly(c, ...Array.from({ length: n * 2 }, (_, i) => { const a = (a0 + i * 180 / n) * Math.PI / 180, k = i % 2 ? r : R; return [x + k * Math.cos(a), y + k * Math.sin(a)] }))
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
const GREEN = v('c1', '#2E8B45'), GOLD = v('c2', '#F5C542'), RED = v('c3', '#D62839'), WOOD = v('c4', '#7A4B2A')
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
  ground(12.2, 21.5, 7.2)
  blk(rr(10.6, 17.8, 2.8, 3.5, 0.5), WOOD, { g: 2 })
  const tier = (t, b, w) => sym(`M12 ${t}Q${f(12 + w * 0.42)} ${f(t + (b - t) * 0.62)} ${f(12 + w - 0.4)} ${f(b - 0.9)}Q${f(12 + w + 0.2)} ${f(b - 0.2)} ${f(12 + w - 0.9)} ${f(b + 0.1)}Q${f(12 + w * 0.5)} ${f(b + 1.1)} 12 ${f(b + 1.1)}`)
  const T = [tier(9.4, 17.9, 7.9), tier(6.2, 13.4, 6.4), tier(3.2, 9.1, 4.8)]
  T.forEach((d, i) => { if (i) put(mv(d, 0.2, 0.9), SH, 0.2); blk(d, GREEN, { dx: 0.4, dy: 0.6 }) })
  // garlands
  line('M9.3 8.3Q12.6 9.6 14.6 7.4', GOLD, 0.8); line('M7.9 12.6Q13 14.4 16 11.4', GOLD, 0.8); line('M6.6 17.1Q13.6 19 17.6 15.6', GOLD, 0.8)
  // baubles
  for (const [x, y, c] of [[12.6, 11.2, RED], [9.3, 15.3, RED], [14.7, 14.4, GOLD], [12.4, 16.2, RED]]) blk(ell(x, y, 0.95), c, { dx: 0.15, dy: 0.25, n: 1, g: 1, rim: 0 })
  light('M7 16.5Q8.6 14.4 9.2 13.4', 0.55, 0.4); light('M9.9 7.4Q10.9 6 11.2 5.2', 0.5, 0.45)
  blk(star(12, 3.9, 2.7, 1.25, 5, 0.45), GOLD, { dx: 0.3, dy: 0.35, cls: 'wm-a' })
  light('M11.2 3.3L11.8 2.1', 0.4, 0.9, 'wm-a')
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
