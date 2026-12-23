// forge/hand/soft3d/gingerbread-man.mjs — a smiling gingerbread man cookie: icing cuffs, a red bow tie, gumdrop buttons and a plump baked edge (replaces the dented slab).
const N = 'gingerbread-man'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 1 ${q(x - rx, y)}Z`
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
const COOKIE = v('c1', '#C07A3E'), ICING = v('c2', '#FFFFFF'), RED = v('c3', '#D62839'), GREEN = v('c4', '#2E8B45'), INK = v('ink', '#3A1F0E'), WHITE = v('edge', '#FFFFFF')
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
  const eye = (x, y, rx, ry, c = INK) => { put(ell(x, y, rx, ry), c); put(ell(x - rx * 0.3, y - ry * 0.35, rx * 0.34), WHITE) }
  ground(12.2, 21.6, 7.2)
  const B = sym('M12 1.8C14.6 1.8 16.5 3.6 16.5 6C16.5 7.4 15.9 8.6 15 9.3C16 9.5 17.4 9.3 18.8 9.3C20.3 9.3 21.3 10.2 21.3 11.6C21.3 13 20.3 13.9 18.8 13.9C17.7 13.9 16.7 13.9 16.1 14.1C15.9 15.2 16.6 16.1 17.7 17.5C18.8 18.9 18.4 20.2 17.4 20.8C16.2 21.5 15 21.1 14.1 19.9L13 18.4Q12.5 17.8 12 17.8')
  blk(B, COOKIE, { dx: 0.5, dy: 0.7, g: 1 })
  // icing cuffs
  for (const s of [-1, 1]) { const X = x => f(12 + s * x)
    line(`M${X(7.1)} 9.9Q${X(6.4)} 10.7 ${X(7.1)} 11.6T${X(7.1)} 13.3`.replace('T', `Q${X(7.8)} 12.4 `), ICING, 0.7)
    line(`M${X(2.9)} 19.1Q${X(3.3)} 18.1 ${X(4.2)} 18.4Q${X(5.1)} 18.6 ${X(5.5)} 17.6`, ICING, 0.7) }
  eye(10.3, 5.4, 0.62, 0.72); eye(13.7, 5.4, 0.62, 0.72)
  line('M10.1 7Q12 8.8 13.9 7', ICING, 0.65)
  put(ell(9.2, 6.8, 0.6, 0.42), RED, 0.4); put(ell(14.8, 6.8, 0.6, 0.42), RED, 0.4)
  // bow tie and buttons
  for (const s of [-1, 1]) blk(poly(0.45, [12, 10], [12 + s * 2.2, 8.9], [12 + s * 2.2, 11.1]), RED, { dx: 0.15, dy: 0.25, n: 1 })
  blk(ell(12, 10, 0.65), RED, { dx: 0.1, dy: 0.2, n: 1, g: 1 })
  blk(ell(12, 12.9, 0.85), GREEN, { dx: 0.15, dy: 0.25, n: 1, g: 1, rim: 0 }); blk(ell(12, 15.6, 0.85), RED, { dx: 0.15, dy: 0.25, n: 1, g: 1, rim: 0 })
  light('M8.5 5.4Q8.8 3.6 10.3 2.9', 0.6, 0.55)
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
