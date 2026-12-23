// forge/hand/soft3d/party-popper.mjs — a pink party popper with gold stripes bursting with streamers, confetti and a gold star (replaces the broken purple cone).
const N = 'party-popper'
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
const PINK = v('c1', '#FF4F8B'), GOLD = v('c2', '#FFC93C'), TEAL = v('c3', '#2EC4B6'), PURP = v('c4', '#7B61FF')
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
  ground(9.4, 21.7, 7, 0.9)
  const T = d => turn(d, 45, 3, 21)
  // streamers and confetti fly out of the mouth
  tube('M11.6 11.6C9.6 9.2 13.2 7.6 11.2 5.4C10 4 10.8 2.8 11.8 2.4', TEAL, 1.3, { cls: 'wm-a' })
  tube('M13 13C15 10.6 16.6 14 18.8 12.2C20 11.2 21.2 11.6 21.8 12.6', PURP, 1.3, { cls: 'wm-a' })
  tube('M12.6 11.8C13.4 9.8 15.4 10 15.6 8', GOLD, 1.2, { cls: 'wm-a' })
  for (const [x, y, a, c] of [[7.4, 4.6, 20, PINK], [15, 3.4, -25, PURP], [20.4, 8.8, 35, PINK], [18.4, 16.6, -15, TEAL], [7.6, 8, -30, GOLD]]) blk(turn(rr(x - 0.75, y - 0.6, 1.5, 1.2, 0.3), a, x, y), c, { dx: 0.15, dy: 0.3, n: 1, cls: 'wm-s', rim: 0 })
  blk(star(18.8, 4.9, 2.4, 1.1, 5, 0.35), GOLD, { dx: 0.2, dy: 0.35, cls: 'wm-s' })
  // the cone: apex 3 21, mouth 11.6 up its axis
  const C = 'M2.1 20.3L-1.9 10.2A4.9 1.6 0 0 1 7.9 10.2L3.9 20.3A1 1 0 0 1 2.1 20.3Z', band = (y0, y1) => { const w = y => 0.9 + (20.3 - y) * 0.396; return `M${q(3 - w(y0), y0)}Q${q(3, y0 + 1.6)} ${q(3 + w(y0), y0)}L${q(3 + w(y1), y1)}Q${q(3, y1 + 1.3)} ${q(3 - w(y1), y1)}Z` }
  blk(T(C), PINK, { dx: 0.5, dy: 0.6 })
  for (const [a, b] of [[11.8, 13.7], [15.6, 17.4]]) { put(T(band(a, b)), GOLD); put(T(band(a, b)), url(0)) }
  light(T('M-0.4 11.6L2 18'), 0.6, 0.6)
  blk(T(ell(3, 10.2, 4.9, 1.6)), PINK, { dx: 0, dy: 0, rim: 0.35 }); put(T(ell(3, 10.2, 3.9, 1.05)), SH, 0.6)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
