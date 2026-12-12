// forge/hand/soft3d/mithai-box.mjs — an open sweet box seen a little from above: the lid standing up behind, a red box
// with a gold band and medallion, and three different sweets showing over its front wall: a silver diamond barfi, a
// round orange ladoo and a gold peda. Replaces the pink box with a yellow squiggle whose contents were unreadable.
// Roles: box c1, ladoo c2, barfi c3, gold trim and peda c4. Motion: the box wm-k, the sweets wm-a (they bob).
const N = 'mithai-box'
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
const BOX = v('c1', '#C62828'), LAD = v('c2', '#FF9800'), BAR = v('c3', '#E6EAEE'), GO = v('c4', '#FFC107')
export default function render() {
  out.length = 0
  ground(12.3, 21.2, 10)
  // the lid, open and standing behind, its inside in shade with a gold rim
  const LID = 'M4.8 10L3.7 3.9Q3.6 3 4.5 3H19.5Q20.4 3 20.3 3.9L19.2 10Z'
  fillp(LID, BOX); fillp(LID, SH, 0.22); fillp(LID, url(3))
  ln('M5.2 9.3L4.5 4.6Q4.45 4 5 4H19Q19.55 4 19.5 4.6L18.8 9.3', GO, 0.5, 0.85)
  // the opening: the dark inside of the box
  fillp('M3.3 13.4L4.6 9.5H19.4L20.7 13.4Z', BOX); fillp('M3.3 13.4L4.6 9.5H19.4L20.7 13.4Z', SH, 0.5)
  // sweets: a diamond barfi (left), a round ladoo (middle), a gold peda (right)
  const TOP = 'M3.9 11L7.1 9L10.3 11L7.1 13Z'
  fillp('M3.9 11L7.1 13L10.3 11V12.3L7.1 14.3L3.9 12.3Z', BAR, 1, 'wm-a')
  fillp('M7.1 13L10.3 11V12.3L7.1 14.3Z', SH, 0.3, 'wm-a'); fillp('M3.9 11L7.1 13V14.3L3.9 12.3Z', SH, 0.12, 'wm-a')
  fillp(TOP, BAR, 1, 'wm-a'); fillp(TOP, url(0), 1, 'wm-a')
  light('M4.9 10.9L7.1 9.55', 0.4, 0.85, 'wm-a')
  const PT = ell(17.1, 11.1, 2.7, 1.35)
  fillp(`M14.4 11.1V12.2A2.7 1.35 0 0 0 19.8 12.2V11.1Z`, GO, 1, 'wm-a'); fillp(`M14.4 11.1V12.2A2.7 1.35 0 0 0 19.8 12.2V11.1Z`, SH, 0.22, 'wm-a')
  fillp(PT, GO, 1, 'wm-a'); fillp(PT, url(1), 1, 'wm-a')
  fillp(ell(17.15, 11.15, 0.9, 0.45), SH, 0.3, 'wm-a'); fillp(ell(17.1, 11.05, 0.5, 0.25), LAD, 1, 'wm-a')
  ball(12.1, 9.9, 2.8, LAD, 'wm-a')
  fillp(ell(11.2, 10.9, 0.3) + ell(12.9, 9.4, 0.3) + ell(13, 11.2, 0.3) + ell(11.9, 11.9, 0.3), SH, 0.2, 'wm-a')
  // the front wall with its gold band and medallion
  blk(rr(2.6, 12.9, 18.8, 7.5, 1.6), BOX, { dx: 0.55, dy: 0.65 })
  fillp('M2.6 15.4H21.4V16.9H2.6Z', GO); fillp('M2.6 15.4H21.4V16.9H2.6Z', url(3))
  ball(12, 16.15, 1.55, GO)
  light('M3.5 18.6V14.6Q3.5 13.8 4.3 13.8H19.6', 0.55, 0.7)
  return [defs(), ...out]
}
