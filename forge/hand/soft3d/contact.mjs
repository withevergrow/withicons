// forge/hand/soft3d/contact.mjs — a contact card: a thick blue card with a light person (round head and shoulders) on the
// left and three pale text lines on the right, lit from the upper left, on a floor shadow. Replaces the purple slab whose
// dark head read as a hole. Roles (contact palettes): text lines c1, card c2, person c4.
// Motion: the card wm-k (floats, flips), the person wm-a (nods).
const N = 'contact'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a = 1) => ['stop', a === 1 ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// rounded rect, clockwise
const rr = (x, y, w, h, r) => `M${q(x + r, y)}L${q(x + w - r, y)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}L${q(x + w, y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}L${q(x + r, y + h)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}L${q(x, y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// a polygon with its corners eased by quadratics (r = cut along each edge)
const rpoly = (pts, r) => {
  const n = pts.length, cut = (p, o, t) => { const l = Math.hypot(o[0] - p[0], o[1] - p[1]); const s = Math.min(t, l * 0.45) / l; return [p[0] + (o[0] - p[0]) * s, p[1] + (o[1] - p[1]) * s] }
  return pts.map((p, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], ri = Array.isArray(r) ? r[i] : r
    return (i ? 'L' : 'M') + q(...cut(p, a, ri)) + 'Q' + q(...p) + ' ' + q(...cut(p, b, ri)) }).join('') + 'Z'
}
// move an absolute M L C Q A Z path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// studio light: 0 face (diagonal), 1 puffy round forms, 2 across a horizontal band
const LIGHTS = () => [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.78 }, [stop(0, SN, 0.55), stop(0.45, SN, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.32), stop(0.35, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.32)]],
]
function kit(out) {
  // an extruded block: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, o = {}) => {
    const { dx = 0.8, dy = 0.8, n = 3, g = 0, cls = 'wm-k', rim = 0.3, ws = 0.34 } = o
    if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col }, cls), P(W, { fill: SH, 'fill-opacity': ws }, cls)) }
    out.push(P(d, { fill: col, ...(o.rule ? { 'fill-rule': o.rule } : {}) }, cls))
    if (g >= 0) out.push(P(d, { fill: url(g), ...(o.rule ? { 'fill-rule': o.rule } : {}) }, cls))
    if (rim) out.push(P(d, { fill: 'none', stroke: SH, 'stroke-opacity': rim, 'stroke-width': 0.4, 'stroke-linejoin': 'round' }, cls))
  }
  const line = (c, d, w, op, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.55, op = 0.6, cls = 'wm-shine') => line(SN, d, w, op, cls)
  const dark = (d, w = 0.55, op = 0.25, cls = 'wm-k') => line(SH, d, w, op, cls)
  const tone = (d, c, op, cls = 'wm-k') => out.push(P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls))
  const soft = (d, op = 0.22, cls = 'wm-k', dx = 0.3, dy = 0.4) => out.push(P(mv(d, dx, dy), { fill: SH, 'fill-opacity': op }, cls))
  const ground = (x, y, rx, ry = 1.1) => [1, 0.8, 0.58].forEach((a, i) => out.push(P(ell(x, y, rx * a, ry * a), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.11][i] }, 'wm-shadow')))
  return { blk, line, light, dark, tone, soft, ground }
}
// the defs node with only the gradients the drawing uses
const finish = (out, extra = []) => { const s = JSON.stringify(out); return [['defs', {}, [...LIGHTS(), ...extra].filter(g => s.includes(`#${g[1].id})`))], ...out] }
const C1 = v('c1', '#DBEAFE'), C2 = v('c2', '#3B82F6'), C4 = v('c4', '#FFFFFF')
export default function render() {
  const out = []
  const { blk, light, dark, tone, soft, ground } = kit(out)
  ground(12.4, 21.7, 8.6, 1)
  const CARD = rr(2.5, 4.8, 19, 14.6, 2.4)
  blk(CARD, C2, { dx: 0.8, dy: 0.9, g: 0, rim: 0.3 })
  light('M3.3 16.8V7.6Q3.3 5.6 5.3 5.6H12', 0.6, 0.6)
  // the photo well
  const WELL = rr(4.6, 7.4, 7.4, 9.6, 1.6)
  tone(WELL, SH, 0.2)
  dark('M5.4 16.2V9Q5.4 8.2 6.2 8.2H11.2', 0.5, 0.18)
  light('M11.35 8.6V15.4Q11.35 16.35 10.4 16.35H5.6', 0.45, 0.35)
  // the person: shoulders, then the head
  const BODY2 = `M${q(5.3, 17)}C${q(5.3, 14.6)} ${q(6.6, 13.6)} ${q(8.3, 13.6)}C${q(10, 13.6)} ${q(11.3, 14.6)} ${q(11.3, 17)}Z`
  soft(BODY2, 0.22, 'wm-a', 0.25, 0.35)
  blk(BODY2, C4, { dx: 0, dy: 0, g: 1, rim: 0.18, cls: 'wm-a' })
  soft(ell(8.3, 10.9, 2), 0.24, 'wm-a', 0.25, 0.4)
  blk(ell(8.3, 10.9, 2), C4, { dx: 0.15, dy: 0.25, g: 1, rim: 0.2, cls: 'wm-a' })
  // three text lines
  for (const [y, w] of [[8.6, 6.2], [11.4, 4.6], [14.2, 5.6]]) {
    soft(rr(14, y, w, 1.6, 0.8), 0.2, 'wm-k', 0.2, 0.3)
    blk(rr(14, y, w, 1.6, 0.8), C1, { dx: 0, dy: 0, g: 2, rim: 0.12 })
  }
  return finish(out)
}
