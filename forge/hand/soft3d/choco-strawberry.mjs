// forge/hand/soft3d/choco-strawberry.mjs — a red strawberry dipped in glossy chocolate: green leafy cap, seeds on the bare shoulder, a wavy dip line and pink drizzle (replaces the acorn).
const N = 'choco-strawberry'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
// close a right-hand half outline (M L C Q, from the axis x = 12 back to it) with its mirror image
const sym = d => { const s = d.match(/[MLCQ][^MLCQ]*/g).map(t => [t[0], t.slice(1).trim().split(/[\s,]+/).map(Number)]), pts = s.map(([, n]) => n.slice(-2))
  let o = d
  for (let i = s.length - 1; i > 0; i--) { const [c, n] = s[i], m = []; for (let k = n.length - 4; k >= 0; k -= 2) m.push(24 - n[k], n[k + 1]); m.push(24 - pts[i - 1][0], pts[i - 1][1]); o += c + m.map(f).join(' ') }
  return o + 'Z' }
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
const RED = v('c1', '#E8304A'), CHOC = v('c2', '#5A3020'), GREEN = v('c3', '#3E9B4F'), PINK = v('c4', '#FFB3BF'), SEED = v('tint', '#FFE3A8')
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
  // a round tube along a centre line
  const tube = (d, col, w, { dx = 0.3, dy = 0.4, cls = 'wm-k', ridge = 0.5 } = {}) => {
    line(mv(d, dx, dy), col, w, 1, cls); line(mv(d, dx, dy), SH, w, 0.42, cls); line(d, col, w, 1, cls)
    if (ridge) line(mv(d, -w * 0.16, -w * 0.2), SN, w * 0.3, ridge, cls)
  }
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(12.2, 21.7, 5.6, 1)
  blk(sym('M12 5C17 4.2 19.8 6.8 19.6 10.4C19.3 15.2 15.9 19.8 12 21.2'), RED, { dx: 0.4, dy: 0.6, g: 1 })
  for (const [x, y] of [[6.6, 9.2], [9.4, 9.8], [12.2, 9.4], [15, 9.8], [17.6, 9]]) put(ell(x, y, 0.32, 0.48), SEED)
  const D = 'M4.6 11.6Q6 10.7 7.4 11.8Q8.9 13.1 10.4 11.9Q12 10.6 13.6 11.9Q15.1 13.1 16.6 11.8Q18 10.7 19.5 11.5C18.7 15.7 15.7 20 12 21.3C8.3 20 5.4 15.8 4.6 11.6Z'
  put(mv(D, 0, -0.35), SH, 0.2); blk(D, CHOC, { dx: 0.35, dy: 0.55, g: 1 })
  line('M7 15.4Q9.4 13.6 11.4 14.8T17.4 13.6'.replace('T', 'Q14.2 16.4 '), PINK, 0.8); line('M9 18.4Q11.4 16.6 13 17.4Q14.4 18 16 16.7', PINK, 0.8)
  light('M6 13.4Q6.4 14.8 7 15.9', 0.6, 0.45)
  // leafy cap
  tube('M12 5.4Q12 3.4 13.4 2.2', GREEN, 1.3)
  for (const [x, y] of [[5.6, 6.6], [18.4, 6.6], [8.6, 8.4], [15.4, 8.4], [12, 9]]) blk(leaf(12, 4.4, x, y, 1.25), GREEN, { dx: 0.2, dy: 0.4, n: 1 })
  light('M5.7 9.4Q5.6 8.2 6.3 7.3', 0.5, 0.6)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
