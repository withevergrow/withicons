// forge/hand/soft3d/pear.mjs — a whole green-yellow pear: a narrow neck swelling into a round bottom, a soft warm blush,
// a few speckles, a short brown stem and a green leaf, lit from the upper left. Replaces the purple pear with a looped
// stem. Roles (pear palettes): skin c1, stem c2, leaf c3, light c4, blush accent. Motion: the pear wm-k (sways from
// the stem), stem and leaf wm-a.
const N = 'pear'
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
const C1 = v('c1', '#B5D65A'), C2 = v('c2', '#6B4226'), C3 = v('c3', '#5E9E35'), C4 = v('c4', '#F0F7D4'), AC = v('accent', '#E8A33D')
const BODY = 'M12 5.2C13.9 5.2 14.9 6.6 15.2 8.6C15.5 10.6 18.8 12 18.8 15.6C18.8 19.2 15.8 21 12 21C8.2 21 5.2 19.2 5.2 15.6C5.2 12 8.5 10.6 8.8 8.6C9.1 6.6 10.1 5.2 12 5.2Z'
const LEAF = 'M12.8 4.6C13.4 2.6 15.4 1.6 18.2 2C17.4 4 15.4 5 12.8 4.6Z'
export default function render() {
  const out = [['defs', {}, [...GR(0, 1),
    ['radialGradient', { id: id(2), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, AC, 0.45), stop(1, AC, 0)]],
  ]], ...ground(12.4, 21.4, 7.6)]
  // stem
  out.push(S('M12 6C12 4.4 12.3 3.2 13 2.2', C2, 1.1, {}, 'wm-a'))
  // body
  out.push(...solid(BODY, C1, 'wm-k', 0, 0.45, 0.55, 0.3))
  out.push(P(ell(15.6, 15.6, 3, 3.4), { fill: u(2) }, 'wm-k'))
  out.push(P([[8.2, 15.2], [10.4, 18.4], [14.6, 18.6], [9.6, 12.6], [16.4, 13.2], [13.4, 15.4]].map(([x, y]) => ell(x, y, 0.22, 0.18)).join(''), { fill: C3, 'fill-opacity': 0.6 }, 'wm-k'))
  // studio highlight
  out.push(S('M6.9 16.6C6.6 14.4 7.6 12.4 9.4 11.4', C4, 1.1, { 'stroke-opacity': 0.85 }, 'wm-shine'))
  out.push(P(ell(10.3, 7.6, 0.4, 0.6), { fill: C4, 'fill-opacity': 0.8 }, 'wm-shine'))
  // leaf
  out.push(P(mv(LEAF, 0.25, 0.35), { fill: C3 }, 'wm-a'), P(mv(LEAF, 0.25, 0.35), { fill: SH, 'fill-opacity': 0.3 }, 'wm-a'))
  out.push(P(LEAF, { fill: C3 }, 'wm-a'), P(LEAF, { fill: u(1) }, 'wm-a'))
  out.push(S('M13.6 4.1C14.8 3.3 16 2.7 17.4 2.4', SN, 0.4, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
