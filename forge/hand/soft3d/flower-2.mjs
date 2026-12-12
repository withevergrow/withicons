// forge/hand/soft3d/flower-2.mjs — a bright red tulip: a cup of three glossy petals (two side petals behind a lighter
// front petal), a green stem and two long leaves curling out from its base. Replaces the dark green bud with a brown
// leaf. Roles (tulip palettes): petals c1, stem c2, leaves c3, petal light c4. Motion: the whole flower wm-k (it sways
// from the stem base).
const N = 'flower-2'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a smooth closed curve through points (Catmull-Rom as cubics)
const smooth = pts => { const n = pts.length, g = i => pts[(i + n) % n]
  return `M${q(...pts[0])}` + pts.map((p, i) => { const a = g(i - 1), b = g(i + 1), c = g(i + 2)
    return `C${q(p[0] + (b[0] - a[0]) / 6, p[1] + (b[1] - a[1]) / 6)} ${q(b[0] - (c[0] - p[0]) / 6, b[1] - (c[1] - p[1]) / 6)} ${q(...b)}` }).join('') + 'Z' }
const C1 = v('c1', '#E2384D'), C2 = v('c2', '#3E9B4F'), C3 = v('c3', '#2D7A3E'), C4 = v('c4', '#FF9AA8')
export default function render() {
  const out = [['defs', {}, GR(0, 1)], ...ground(12.2, 21.6, 6.4)]
  // stem
  out.push(S('M12.3 11.4C12.2 14.6 12 17.6 12 21', SH, 1.4, { 'stroke-opacity': 0.3 }, 'wm-k'), S('M12 11.2C12 14.4 11.8 17.6 11.8 21', C2, 1.3, {}, 'wm-k'))
  // leaves
  const LL = 'M11.6 21.2C8.2 20.6 5.6 17.6 5.2 12.6C8.4 14 10.8 17 11.6 21.2Z'
  const LR = 'M12.2 21.2C13 17.8 15.6 15.2 19.2 14.6C18.8 18.2 16 20.8 12.2 21.2Z'
  out.push(...solid(LL, C3, 'wm-k', 1, 0.3, 0.4), ...solid(LR, C3, 'wm-k', 1, 0.3, 0.4))
  out.push(S('M6.4 14.4C8.2 16 9.8 18.2 11 20.6M18 15.6C15.8 16.8 14 18.6 12.8 20.6', SN, 0.4, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  // the two side petals behind
  const PL = 'M12 12.6C8.4 12.6 6.2 10 6.4 5.2C8.6 5.4 10.6 6.6 11.8 8.6Z'
  const PR = 'M12 12.6C15.6 12.6 17.8 10 17.6 5.2C15.4 5.4 13.4 6.6 12.2 8.6Z'
  out.push(...solid(PL, C1, 'wm-k', 0, 0.3, 0.4, 0.34), ...solid(PR, C1, 'wm-k', 0, 0.3, 0.4, 0.34))
  out.push(P(PL + PR, { fill: SH, 'fill-opacity': 0.14 }, 'wm-k'))
  // the front petal
  const PF = 'M12 12.6C9.6 12.6 8.8 10.4 9 8.2C9.2 5.8 10.6 3.6 12 2.6C13.4 3.6 14.8 5.8 15 8.2C15.2 10.4 14.4 12.6 12 12.6Z'
  out.push(...solid(PF, C1, 'wm-k', 0, 0.3, 0.4, 0.3))
  out.push(S('M10.2 9.8C10 7.8 10.6 5.8 11.6 4.4', C4, 0.8, { 'stroke-opacity': 0.9 }, 'wm-shine'))
  out.push(S('M7.4 6.4C7.4 8.4 8 10 9 11', C4, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  return out
}
