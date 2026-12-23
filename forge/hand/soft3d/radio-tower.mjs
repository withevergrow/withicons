// forge/hand/soft3d/radio-tower.mjs — a red and white lattice mast on a base with a glowing beacon and blue radio waves on both sides (replaces the wooden letter A).
const N = 'radio-tower'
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
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
// light: flat face from the upper left (0), a round body (1), a cylinder across its width (2)
const GRADS = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.33, cy: 0.27, r: 0.85 }, [stop(0, SN, 0.58), stop(0.42, SN, 0.05), stop(0.66, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.3), stop(0.3, SN, 0.08), stop(0.6, SH, 0), stop(1, SH, 0.34)]],
]
const RED = v('c1', '#E03A3A'), WHITE = v('c2', '#F6F7F9'), WAVE = v('c3', '#4E95EA'), BEACON = v('c4', '#FFD166'), RIM = v('shadow', '#1D2130')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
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
  ground(12.2, 21.6, 7.4)
  const L = (y, s) => 12 + s * (0.7 + (y - 8.5) * 0.4)
  // cross braces, then the legs in red and white bands, then two decks
  const br = [11.4, 15.6, 20.2]
  for (const i of [0, 1]) { const a = br[i], b = br[i + 1], d = `M${q(L(a, -1), a)}L${q(L(b, 1), b)}M${q(L(a, 1), a)}L${q(L(b, -1), b)}`; line(mv(d, 0.2, 0.35), SH, 0.8, 0.45); line(d, RED, 0.8) }
  for (const s of [-1, 1]) { const a = `M${q(L(8.5, s), 8.5)}L${q(L(20.6, s), 20.6)}`; line(mv(a, 0.35, 0.4), RED, 1.9); line(mv(a, 0.35, 0.4), SH, 1.9, 0.45); line(a, SH, 2.15, 0.25); line(a, RED, 1.9)
    for (const [y, z] of [[11.4, 13.4], [16.4, 18.6]]) put(poly(0.05, [L(y, s) - 1.02, y], [L(y, s) + 1.02, y], [L(z, s) + 1.02, z], [L(z, s) - 1.02, z]), WHITE)
    line(mv(a, -0.4, 0), SN, 0.4, 0.5) }
  blk(rr(L(15, -1) - 1.2, 14.4, 2 * (L(15, 1) - 12) + 2.4, 1.3, 0.6), RED, { dx: 0.15, dy: 0.35, n: 1 })
  blk(ell(12, 7.4, 2.1), BEACON, { dx: 0.25, dy: 0.4, g: 1, cls: 'wm-k' }); put(ell(11.3, 6.7, 0.5), SN, 0.95)
  for (const s of [-1, 1]) for (const r of [4.8, 8.4]) { const c = 0.76, k = Math.sqrt(1 - c * c) * r; tube(`M${q(12 + s * r * c, 7.4 - k)}A${r} ${r} 0 0 ${s > 0 ? 1 : 0} ${q(12 + s * r * c, 7.4 + k)}`, WAVE, 1.5, { cls: 'wm-a' }) }
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
