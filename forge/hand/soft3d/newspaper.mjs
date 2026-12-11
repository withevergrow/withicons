// forge/hand/soft3d/newspaper.mjs — a folded newspaper: the front page lying over the second sheet that peeks out above and
// to the right, a bold black masthead bar, a red picture block beside three column lines and two full text lines below.
// Replaces the earlier beige sheet whose grey lumps made the layout and the masthead muddy. Roles: front page c4, back
// sheet c1, masthead ink, picture accent, text lines c3. Motion: the paper wm-k, the printed content wm-a.
const N = 'newspaper'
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
const PAPER = v('c4', '#F8F5EC'), BACK = v('c1', '#E3DDCD'), INK = v('ink', '#24262D'), PIC = v('accent', '#D2483A'), TXT = v('c3', '#8E887B')
export default function render() {
  out.length = 0
  ground(12, 21.2, 9.4)
  // the second sheet behind (fold up and to the right)
  blk(rr(6.6, 2.6, 14.6, 16.2, 1.3), BACK, { dx: 0.5, dy: 0.6 })
  ln('M8.2 3.9H19.2M19.9 5.2V17', TXT, 0.6, 0.35)
  // the front page
  const FRONT = rr(2.8, 5, 14.6, 15.6, 1.3)
  fillp(mv(FRONT, 0.35, 0.45), SH, 0.22)
  blk(FRONT, PAPER, { dx: 0.4, dy: 0.5 })
  light('M3.6 18.8V6.6Q3.6 5.8 4.4 5.8H15.6', 0.5, 0.8)
  // masthead
  blk(rr(4.6, 6.7, 11, 2.5, 0.6), INK, { dx: 0, dy: 0, g: 3, cls: 'wm-a' })
  ln('M5.4 7.4H11.4', SN, 0.4, 0.35, 'wm-a')
  // picture block with a hill and a sun
  const PB = rr(4.6, 10.7, 5.2, 4.6, 0.6)
  fillp(PB, PIC, 1, 'wm-a'); fillp(PB, url(0), 1, 'wm-a')
  fillp('M4.6 15.3V14.2L6.6 12.4L8.3 13.9L9.8 12.9V14.7Q9.8 15.3 9.2 15.3Z', SH, 0.25, 'wm-a')
  fillp(ell(8.3, 11.9, 0.6), SN, 0.75, 'wm-a')
  // columns of text
  ln('M11.3 11.3H15.6M11.3 13.1H15.6M11.3 14.9H14.4M4.8 17.2H15.6M4.8 19H12.4', TXT, 0.95, 1, 'wm-a')
  return [defs(), ...out]
}
