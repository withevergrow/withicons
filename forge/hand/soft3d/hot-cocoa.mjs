// forge/hand/soft3d/hot-cocoa.mjs — a red ceramic mug seen a little from above: a thick lit rim around brown cocoa with
// two white marshmallows floating in it, a big looped handle on the right with a clear hole, and two soft steam wisps.
// Replaces the white lump whose handle merged into the body and whose steam was too fine. Same recipe as the hand-drawn
// coffee. Roles: mug c1, cocoa c2, marshmallow c3, steam c4. Motion: mug wm-k, marshmallows wm-a, steam wm-s (rises).
const N = 'hot-cocoa'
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
const MUG = v('c1', '#D7263D'), COCOA = v('c2', '#7B4A2E'), MM = v('c3', '#FFFFFF'), STEAM = v('c4', '#C3CAD6')
export default function render() {
  out.length = 0
  ground(11, 21.2, 7.6, 1.4)
  // handle: a thick loop with a darker underside and a lit top
  const HAN = 'M15.4 11.2C21.4 10.4 21.6 18.4 15.4 17.6'
  ln(HAN, MUG, 2.5, 1, 'wm-k'); ln(HAN, SH, 2.5, 0.18, 'wm-k')
  dark('M16 12.3C19.2 12.2 19.4 16.4 16 16.5', 0.55, 0.3)
  light('M16.2 10.4C18.4 10.3 19.9 11.6 20.2 13.2', 0.5, 0.7)
  // the body: a cylinder x 3.5..16
  const BODY = 'M3.5 9V18C3.5 20 6.3 21.1 9.75 21.1C13.2 21.1 16 20 16 18V9Z'
  fillp(BODY, MUG); fillp(BODY, url(2))
  light('M4.5 11.2V17.8', 0.6, 0.6)
  dark('M15.5 11.8V18C15.5 19.5 13.1 20.55 9.75 20.55C8.6 20.55 7.6 20.4 6.75 20.15', 0.5, 0.3)
  fillp('M3.5 9.5A6.25 1.8 0 0 0 16 9.5V10.5A6.25 1.8 0 0 1 3.5 10.5Z', SH, 0.1)
  // rim, inner wall, cocoa
  const RIM = ell(9.75, 9, 6.25, 1.8)
  fillp(RIM, MUG); fillp(RIM, url(1))
  fillp(ell(9.75, 9.1, 5.1, 1.3), SH, 0.35)
  const SURF = ell(9.75, 9.5, 4.75, 1.05)
  fillp(SURF, COCOA); fillp(SURF, url(1))
  light('M4.4 8.45C5.4 7.7 7.2 7.3 9.2 7.25', 0.5, 0.85)
  // marshmallows: two soft cubes floating in the cocoa
  for (const [x, y, w] of [[6.6, 8.1, 2.3], [10.2, 7.8, 2.4]]) {
    const top = rr(x, y, w, 0.9, 0.4), side = rr(x, y + 0.5, w, 1.3, 0.45)
    fillp(mv(side, 0.25, 0.3), SH, 0.25, 'wm-a')
    fillp(side, MM, 1, 'wm-a'); fillp(side, SH, 0.14, 'wm-a')
    fillp(top, MM, 1, 'wm-a'); fillp(top, url(0), 1, 'wm-a')
  }
  // steam: two soft wisps
  ln('M7.6 5.8C6.3 4.8 8.9 3.9 7.6 2.3', STEAM, 1.5, 1, 'wm-s')
  ln('M12 5.6C10.7 4.6 13.3 3.7 12 2.1', STEAM, 1.5, 1, 'wm-s')
  return [defs(), ...out]
}
