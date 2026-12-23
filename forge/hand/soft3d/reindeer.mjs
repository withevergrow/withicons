// forge/hand/soft3d/reindeer.mjs — a friendly reindeer head seen from the front: tan branching antlers, leaf ears, big eyes, a cream muzzle and a round glossy red nose (replaces the orange antlers and hollow eyes).
const N = 'reindeer'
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
const FUR = v('c1', '#9A6534'), ANT = v('c2', '#D9B98A'), RED = v('c3', '#E0262F'), CREAM = v('c4', '#F3E3C8'), INK = v('ink', '#2A1608'), WHITE = v('edge', '#FFFFFF')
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
  const eye = (x, y, rx, ry, c = INK) => { put(ell(x, y, rx, ry), c); put(ell(x - rx * 0.3, y - ry * 0.35, rx * 0.34), WHITE) }
  ground(12.2, 21.8, 5.6, 0.9)
  for (const s of [-1, 1]) { const X = x => f(12 + s * x)
    tube(`M${X(4.1)} 5.7C${X(4.9)} 4.7 ${X(4.9)} 3.5 ${X(4.5)} 2.1`, ANT, 1.25)
    tube(`M${X(5.4)} 4.4C${X(6.6)} 4.6 ${X(7.8)} 4.3 ${X(8.6)} 3.5`, ANT, 1.2)
    tube(`M${X(2.2)} 8.8C${X(2.7)} 6.6 ${X(4.6)} 5.4 ${X(6.4)} 4C${X(7)} 3.4 ${X(7.3)} 2.6 ${X(7.2)} 1.8`, ANT, 1.45)
    blk(leaf(12 + s * 3.4, 10.8, 12 + s * 9.4, 8.6, 1.9), FUR, { dx: 0.3, dy: 0.5 })
    put(leaf(12 + s * 4.6, 10.4, 12 + s * 8.4, 9, 0.95), CREAM, 0.85) }
  blk(sym('M12 7.5C15.2 7.5 17.1 9.2 17.1 11.8C17.1 13.6 17.4 14.4 17.4 16C17.4 19.2 15.2 21.1 12 21.1'), FUR, { dx: 0.4, dy: 0.6, g: 1 })
  blk(ell(12, 17.2, 4.4, 3.4), CREAM, { dx: 0, dy: 0, g: 1, rim: 0.14 })
  eye(9.6, 11.9, 0.95, 1.15); eye(14.4, 11.9, 0.95, 1.15)
  line('M10.4 18.7Q12 20 13.6 18.7', INK, 0.55, 0.8)
  light('M8 11Q8.3 9.3 9.8 8.7', 0.6, 0.4)
  blk(ell(12, 16, 2.05, 1.8), RED, { dx: 0.2, dy: 0.35, n: 1, g: 1, cls: 'wm-s', rim: 0.2 })
  put(ell(11.2, 15.2, 0.6, 0.42), SN, 0.9, 'wm-s')
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
