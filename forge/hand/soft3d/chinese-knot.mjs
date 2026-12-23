// forge/hand/soft3d/chinese-knot.mjs — a red Chinese knot: woven cords in a diamond with looped corners, gold beads and a red tassel (replaces the scarred red tile).
const N = 'chinese-knot'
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
const RED = v('c1', '#DE2B22'), GOLD = v('c2', '#F4C542'), DEEP = v('c3', '#8E1015')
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
  // a round tube along a centre line
  const tube = (d, col, w, { dx = 0.3, dy = 0.4, cls = 'wm-k', ridge = 0.5 } = {}) => {
    line(mv(d, dx, dy), col, w, 1, cls); line(mv(d, dx, dy), SH, w, 0.42, cls); line(d, col, w, 1, cls)
    if (ridge) line(mv(d, -w * 0.16, -w * 0.2), SN, w * 0.3, ridge, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 21.9, 4, 0.8)
  tube('M12 4L12 1.8', GOLD, 0.9)
  // tassel
  blk(poly(0.3, [10.9, 18.2], [13.1, 18.2], [13.9, 22], [10.1, 22]), RED, { dx: 0.2, dy: 0.1, n: 1, g: 2, cls: 'wm-a' })
  dark('M11.5 19.2L11.2 21.6M12.5 19.2L12.8 21.6', 0.35, 0.4, 'wm-a')
  blk(ell(12, 17.5, 1.35, 1.05), GOLD, { dx: 0.15, dy: 0.25, n: 1, g: 1, cls: 'wm-a' })
  // looped ears
  tube('M7.6 7.6C4.6 4.2 2 6 2 9.2C2 12.4 4.6 14.2 7.6 10.8M16.4 7.6C19.4 4.2 22 6 22 9.2C22 12.4 19.4 14.2 16.4 10.8', RED, 1.5)
  const c = 9.4, R = (x, y, w, h) => turn(rr(12 + x - w / 2, c + y - h / 2, w, h, Math.min(w, h, 1.8) / 2), 45, 12, c)
  put(R(0, 0, 8.4, 8.4), DEEP)
  const o = [-2.75, 0, 2.75], cord = d => blk(d, RED, { dx: 0.15, dy: 0.35, n: 1, rim: 0.4 })
  cord(o.map(x => R(x, 0, 2.3, 10)).join(''))
  // over and under
  cord(o.flatMap((y, i) => i === 1 ? [R(-3.4, y, 3.1, 2.3), R(3.4, y, 3.1, 2.3)] : [R(0, y, 3.1, 2.3), R(-4.4, y, 1.1, 2.3), R(4.4, y, 1.1, 2.3)]).join(''))
  blk(ell(12, 16, 0.95, 0.8), GOLD, { dx: 0.1, dy: 0.2, n: 1, g: 1 }); blk(ell(12, 2.7, 0.95), GOLD, { dx: 0.1, dy: 0.2, n: 1, g: 1 })
  light('M2.6 8.4Q2.8 6.8 4 6.4', 0.5, 0.75)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
