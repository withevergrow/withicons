// forge/hand/soft3d/crutch.mjs — a chunky underarm crutch standing upright: a padded dark rest on top, two thick blue tubes
// that curve together into one leg, a dark hand grip across them, adjustment holes and a wide rubber tip, on a floor
// shadow. Replaces the thin grey stick that had no volume. Roles (crutch palettes): tubes c1, pad + grip + tip c2,
// holes c3. Motion: the whole crutch wm-k (rocks on its tip).
const N = 'crutch'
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
const C1 = v('c1', '#3D86E0'), C2 = v('c2', '#3A3F4A'), C3 = v('c3', '#1F3F73')
export default function render() {
  const out = []
  const { blk, line, light, dark, tone, soft, ground } = kit(out)
  ground(12.3, 22.2, 4.4, 1)
  // a thick tube along a path: shade underneath, body, then a lit stripe on its upper-left side
  const tube = (d, w) => {
    line(SH, mv(d, 0.35, 0.4), w, 0.28)
    line(C1, mv(d, 0.35, 0.4), w)
    line(SH, mv(d, 0.35, 0.4), w, 0.3)
    line(C1, d, w)
  }
  const RAILS = 'M8.6 4.6L8.6 10.9C8.6 13 10.1 14.2 12 15.6C13.9 14.2 15.4 13 15.4 10.9L15.4 4.6'
  const LEG = 'M12 15L12 19'
  tube(LEG, 2.3)
  tube(RAILS, 1.9)
  line(SN, 'M8.25 6L8.25 10.8C8.25 12.4 9.2 13.5 10.6 14.6', 0.5, 0.7, 'wm-shine')
  line(SN, 'M14.65 6L14.65 10.5', 0.4, 0.4, 'wm-shine')
  line(SN, 'M11.4 16.1L11.4 18.4', 0.45, 0.6, 'wm-shine')
  line(SH, 'M16 6L16 10.9C16 12.7 15 13.9 13.6 15', 0.4, 0.2)
  // adjustment holes on the leg
  for (const y of [16.5, 17.9]) { tone(ell(12.1, y, 0.42), C3, 1); tone(ell(12.1, y, 0.42), SH, 0.3) }
  // the hand grip across the rails
  const GRIP = rr(7.9, 9.3, 8.2, 2.1, 1.05)
  soft(GRIP, 0.25)
  blk(GRIP, C2, { dx: 0.4, dy: 0.5, g: 2, rim: 0.2 })
  light('M9.2 9.95H13.2', 0.5, 0.55)
  // the underarm pad on top
  const PAD = rr(6.3, 2.2, 11.4, 3.2, 1.6)
  soft(PAD, 0.25)
  blk(PAD, C2, { dx: 0.5, dy: 0.6, g: 1, rim: 0.2 })
  light('M7.9 3.1H13.6', 0.55, 0.6)
  // the rubber tip
  const TIP = rpoly([[10.3, 18.5], [13.7, 18.5], [14.4, 21.3], [9.6, 21.3]], [0.6, 0.6, 0.9, 0.9])
  blk(TIP, C2, { dx: 0.45, dy: 0.45, g: 2, rim: 0.2 })
  light('M10.8 19.2H13', 0.45, 0.5)
  return finish(out)
}
