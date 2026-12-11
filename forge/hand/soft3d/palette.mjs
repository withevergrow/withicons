// forge/hand/soft3d/palette.mjs — a painter's kidney-shaped wooden palette with a notch and a clear thumb hole, carrying
// four big glossy blobs of paint. Replaces the generated brown blob with tiny dots and an unclear hole.
// Roles: wood c1, paint c2 c4 c3 accent. Motion: one body (wm-k), the paint blobs float as wm-deco.
const N = 'palette'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// move an absolute path (M L H V C Q A Z) by dx, dy; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.6, dy = 0.7, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const out = []
// an extruded solid: its wall (colour + shade), the face, the face light (gradient g, -1 for none)
function blk(d, col, o = {}) {
  const { dx = 0.6, dy = 0.7, n = 3, g = 0, cls = 'wm-k', ws = 0.32, rule } = o
  const ex = rule ? { 'fill-rule': rule } : {}
  if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col, ...ex }, cls), P(W, { fill: SH, 'fill-opacity': ws, ...ex }, cls)) }
  out.push(P(d, { fill: col, ...ex }, cls))
  if (g >= 0) out.push(P(d, { fill: url(g), ...ex }, cls))
}
const ln = (d, col, w, op = 1, cls = 'wm-k', cap = 'round') => out.push(P(d, { fill: 'none', stroke: col, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls))
const light = (d, w = 0.55, op = 0.7, cls = 'wm-shine') => ln(d, SN, w, op, cls)
const dark = (d, w = 0.55, op = 0.25, cls = 'wm-k') => ln(d, SH, w, op, cls)
const fillp = (d, col, op = 1, cls = 'wm-k', rule) => out.push(P(d, { fill: col, ...(op < 1 ? { 'fill-opacity': op } : {}), ...(rule ? { 'fill-rule': rule } : {}) }, cls))
const ground = (x, y, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].forEach(([k, o]) => fillp(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
// a ball: cast shade, body, round light, a specular
function ball(x, y, r, col, cls = 'wm-k', spec = true) {
  fillp(ell(x + r * 0.12, y + r * 0.18, r), SH, 0.22, cls)
  fillp(ell(x, y, r), col, 1, cls); fillp(ell(x, y, r), url(1), 1, cls)
  if (spec) fillp(ell(x - r * 0.38, y - r * 0.42, r * 0.24, r * 0.17), SN, 0.75, 'wm-shine')
}
// shared light: 0 diagonal face light, 1 round (ball) light, 2 cylinder (left to right), 3 top to bottom
const defs = () => { const used = JSON.stringify(out); return ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.42), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.8 }, [stop(0, SN, 0.6), stop(0.42, SN, 0.04), stop(0.75, SH, 0.06), stop(1, SH, 0.34)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SH, 0.06), stop(0.2, SN, 0.45), stop(0.45, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.45), stop(0.5, SN, 0), stop(1, SH, 0.22)]],
].filter(g => used.includes(`#${g[1].id})`))] }
const C1 = v('c1', '#D9A066'), C2 = v('c2', '#E63946'), C3 = v('c3', '#2A9D8F'), C4 = v('c4', '#F4C430'), AC = v('accent', '#3D7EE0')
const HX = 11.4, HY = 16.4, HR = 1.45
const BOARD = 'M11.6 3.2C17.1 3.2 21.1 6.2 21.1 10.2C21.1 12.6 19.5 13.6 17.7 13.4C15.9 13.2 14.7 14.2 15.1 15.8C15.6 17.8 14.7 20.2 11 20.2C6.2 20.2 2.9 16.8 2.9 11.6C2.9 6.6 6.6 3.2 11.6 3.2Z'
  + ell(HX, HY, HR)
const arc = (cx, cy, r, a0, a1) => { const p = a => q(cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)); return `M${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}` }
export default function render() {
  out.length = 0
  ground(12.3, 21, 9.2)
  blk(BOARD, C1, { dx: 0.55, dy: 0.7, rule: 'evenodd' })
  // the hole's far wall (upper left inside) in shade, a lit lip on its lower right
  ln(arc(HX, HY, HR - 0.3, 140, 320), SH, 0.6, 0.45)
  light(arc(HX, HY, HR + 0.35, 330, 60), 0.45, 0.55)
  // wood rim light and shade
  light('M3.8 11.4C3.8 7.4 6.6 4.3 10.6 4.05', 0.6, 0.7)
  dark('M20.4 11.6C20 12.5 19 12.8 17.7 12.7', 0.45, 0.25)
  // paint blobs
  ball(6.9, 12.9, 2.2, C2, 'wm-deco'); ball(7.4, 7.9, 2.1, C4, 'wm-deco'); ball(12.2, 6.2, 2.05, C3, 'wm-deco'); ball(16.8, 8, 2, AC, 'wm-deco')
  return [defs(), ...out]
}
