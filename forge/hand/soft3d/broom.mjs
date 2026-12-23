// forge/hand/soft3d/broom.mjs — a witch's broom on the diagonal: a wooden stick, a full straw brush with bound red cords (replaces the brown wedge).
const N = 'broom'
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
const STRAW = v('c1', '#EDBE5C'), WOOD = v('c2', '#8A5A2E'), RED = v('c3', '#C8402F')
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
  const ground = (x, y, rx, ry = 1.1) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => put(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
  ground(9.4, 21.7, 7.6)
  const T = d => turn(d, 45, 12, 12)
  blk(T(rr(11, -1.2, 2, 14.4, 1)), WOOD, { dx: 0.35, dy: 0.45 })
  light(T('M11.55 0.2L11.55 8'), 0.45, 0.55)
  blk(T(sym('M12 9.6L13.6 9.6C14.4 12.6 17.6 14.6 18.2 19.6Q18.3 20.6 17.2 20.4L16.2 20L14.8 21.1L13.4 20.3L12 21.4')), STRAW, { dx: 0.4, dy: 0.7 })
  dark(T('M11.2 13.6Q9 16.8 8.6 19.4M12 13.6L12 20.2M12.8 13.6Q15 16.8 15.4 19.4M11.6 14.4Q10.4 18 10.4 19.6M12.4 14.4Q13.6 18 13.6 19.6'), 0.45, 0.35)
  light(T('M9.4 14.6Q7.6 17 7.2 19.8'), 0.6, 0.6)
  blk(T(rr(10, 9.1, 4, 1.5, 0.7)), RED, { dx: 0.2, dy: 0.3 }); blk(T(rr(9.4, 11.4, 5.2, 1.5, 0.7)), RED, { dx: 0.2, dy: 0.3 })
  const used = JSON.stringify(out)
  return [['defs', {}, GRADS.filter(g => used.includes(`#${g[1].id})`))], ...out]
}
