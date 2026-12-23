// forge/hand/soft3d/compass.mjs — a round brass pocket compass seen from the front: a thick gold case with a cream dial
// sunk into it, N E S W ticks (north in red) and a raised two-tone needle pointing north-east, on a floor shadow.
// Replaces the red disc with a white square that read as a record button. Roles (compass palettes): case c1,
// needle + north c2, dial c3, ticks + needle tail c4. Motion: case wm-k (pulse), needle wm-a (rocks on the centre).
const N = 'compass'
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
const C1 = v('c1', '#E2AE3A'), C2 = v('c2', '#E5483F'), C3 = v('c3', '#F6ECD6'), C4 = v('c4', '#2F4170')
export default function render() {
  const out = []
  const { blk, line, light, dark, tone, soft, ground } = kit(out)
  ground(12.4, 22.2, 7.4, 1)
  // the case
  blk(ell(12, 12, 8.6), C1, { dx: 0.7, dy: 0.85, g: 1, rim: 0.3 })
  light('M5.2 9.2A7.6 7.6 0 0 1 9.4 4.8', 0.6, 0.75)
  // the dial, sunk into the case: shaded on its upper-left inner edge, lit on the lower right
  tone(ell(12, 12, 6.7), C3, 1)
  tone(ell(12, 12, 6.7), url(0), 0.6)
  line(SH, 'M6.2 14.1A6.3 6.3 0 0 1 14.1 6.2', 0.9, 0.22)
  light('M17.9 10.2A6.3 6.3 0 0 1 10.2 17.9', 0.6, 0.65)
  // ticks: N (red), E, S, W
  tone(rpoly([[12, 6.4], [12.95, 8.1], [11.05, 8.1]], 0.25), C2, 1)
  line(C4, 'M17.05 12H16.1M12 17.05V16.1M6.95 12H7.9', 1, 1)
  for (const a of [45, 135, 225, 315]) {
    const t = a * Math.PI / 180
    tone(ell(12 + 4.9 * Math.cos(t), 12 + 4.9 * Math.sin(t), 0.32), C4, 0.55)
  }
  // the needle: a long diamond on the NE-SW axis, each half split into a lit and a shaded facet
  const u = [Math.SQRT1_2, -Math.SQRT1_2], w = [Math.SQRT1_2, Math.SQRT1_2]
  const at = (s, t) => [12 + u[0] * s + w[0] * t, 12 + u[1] * s + w[1] * t]
  const HEAD = [at(5.1, 0), at(0, 1.25), at(0, -1.25)], TAIL = [at(-5.1, 0), at(0, -1.25), at(0, 1.25)]
  const poly = p => 'M' + p.map(x => q(...x)).join('L') + 'Z'
  soft(poly([at(5.1, 0), at(0, 1.25), at(-5.1, 0), at(0, -1.25)]), 0.26, 'wm-a', 0.35, 0.55)
  tone(poly(HEAD), C2, 1, 'wm-a'); tone(poly(TAIL), C4, 1, 'wm-a')
  // facets on the upper-left of the axis catch the light, the lower-right ones fall into shade
  tone(poly([at(5.1, 0), at(0, -1.25), at(0, 0)]), SN, 0.28, 'wm-a')
  tone(poly([at(5.1, 0), at(0, 1.25), at(0, 0)]), SH, 0.18, 'wm-a')
  tone(poly([at(-5.1, 0), at(0, -1.25), at(0, 0)]), SN, 0.2, 'wm-a')
  tone(poly([at(-5.1, 0), at(0, 1.25), at(0, 0)]), SH, 0.25, 'wm-a')
  // the pivot
  blk(ell(12, 12, 1.05), C1, { dx: 0.2, dy: 0.25, g: 1, rim: 0.3, cls: 'wm-a' })
  return finish(out)
}
