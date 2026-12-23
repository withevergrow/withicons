// forge/hand/soft3d/rose.mjs — a red rose bloom with a spiral heart and wrapped petals on a green stem with two leaves (replaces the pink cup with a hook).
const N = 'rose'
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
const RED = v('c1', '#D7263D'), GREEN = v('c2', '#3E8E4F'), LIT = v('c3', '#EE5468'), DEEP = v('c4', '#8A1028')
export default function render() {
  const out = []
  const put = (d, fill, op = 1, cls = 'wm-k') => out.push(P(d, { fill, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const line = (d, c, w, op = 1, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.6, op = 0.65, cls = 'wm-shine') => line(d, SN, w, op, cls)
  const dark = (d, w = 0.5, op = 0.3, cls = 'wm-k') => line(d, SH, w, op, cls)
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
  ground(12.2, 21.7, 4.6, 0.9)
  tube('M12 12L12 21', GREEN, 1.4, { cls: 'wm-a' })
  for (const [x, y, x1, y1] of [[12, 19.2, 5.2, 15.6], [12, 18, 18.8, 14.4]]) { blk(leaf(x, y, x1, y1, 1.8), GREEN, { dx: 0.25, dy: 0.45, cls: 'wm-a' }); dark(`M${q(x, y)}L${q(x + (x1 - x) * 0.75, y + (y1 - y) * 0.75)}`, 0.45, 0.35, 'wm-a') }
  for (const [x, y] of [[7.4, 13.2], [16.6, 13.2], [12, 15.2]]) blk(leaf(12, 11.6, x, y, 0.9), GREEN, { dx: 0.15, dy: 0.3, n: 1, rim: 0.2 })
  // back petals, heart, wrapped front petals
  blk(ell(9, 5.7, 3.7, 3.3), RED, { dx: 0.2, dy: 0.3 }); blk(ell(15, 5.7, 3.7, 3.3), RED, { dx: 0.2, dy: 0.3 })
  blk(sym('M12 2C15 2 17 3.6 17 6.4C17 9.8 15 12 12 12'), LIT, { dx: 0, dy: 0 })
  put(ell(12, 5.7, 3.5, 2.6), DEEP, 0.85); blk(ell(12, 6.1, 2.7, 2.1), RED, { dx: 0, dy: 0, g: 1 })
  line('M13.6 6.3C13.3 7.5 10.7 7.4 10.7 6C10.7 4.7 13.7 4.5 14.1 6.1', DEEP, 0.6, 0.9)
  blk('M5.3 5.6C4.6 10.4 7.6 13.8 12.4 13.8C13.2 10.8 11.4 7.2 8.2 5.6Q6.6 4.8 5.3 5.6Z', RED, { dx: 0.3, dy: 0.45 })
  put(mv('M18.7 5.6C19.4 10.4 16.4 13.8 11 13.7C10 11.4 12.4 7.2 15.8 5.6Q17.4 4.8 18.7 5.6Z', -0.4, 0.1), SH, 0.22)
  blk('M18.7 5.6C19.4 10.4 16.4 13.8 11 13.7C10 11.4 12.4 7.2 15.8 5.6Q17.4 4.8 18.7 5.6Z', RED, { dx: 0.3, dy: 0.45 })
  line('M5.8 5.8Q7 5.3 8.1 6', LIT, 0.7); line('M18.2 5.8Q17 5.3 15.9 6Q13.4 7.4 12.2 9.8', LIT, 0.7)
  light('M6.2 8Q6.4 10 7.8 11.4', 0.6, 0.45)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
