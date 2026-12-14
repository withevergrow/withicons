// forge/hand/soft3d/cloud-hail.mjs — a puffy sky-blue cloud dropping five small round icy hailstones: pale blue-white
// spheres with a glint and a soft rim so they read on white and on dark, on a floor shadow. Replaces the teal rings that
// looked like buttons. Roles (cloud-hail palettes): cloud c1, ice c2, ice edge accent. Motion: cloud wm-k (float),
// hailstones wm-a (drop).
const N = 'cloud-hail'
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
// cloud outline: bumps (x, y, r) on a flat base, joined where neighbouring circles cross
function cloudD(B) {
  const cross = (a, b) => {
    const [x0, y0, r0] = a, [x1, y1, r1] = b, dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy)
    const l = (r0 * r0 - r1 * r1 + d * d) / (2 * d), h = Math.sqrt(r0 * r0 - l * l), mx = x0 + dx * l / d, my = y0 + dy * l / d
    const p = [mx + dy * h / d, my - dx * h / d], o = [mx - dy * h / d, my + dx * h / d]
    return p[1] < o[1] ? p : o
  }
  const ang = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0]), n = B.length
  const pts = [[B[0][0], B[0][1] + B[0][2]], ...B.slice(1).map((b, i) => cross(B[i], b)), [B[n - 1][0], B[n - 1][1] + B[n - 1][2]]]
  let d = `M${q(...pts[0])}`
  for (let i = 0; i < n; i++) {
    const c = B[i], a = pts[i], b = pts[i + 1]
    let s = ang(c, b) - ang(c, a); while (s < 0) s += Math.PI * 2
    d += `A${c[2]} ${c[2]} 0 ${s > Math.PI ? 1 : 0} 1 ${q(...b)}`
  }
  return d + 'Z'
}
const C1 = v('c1', '#5BB8E8'), C2 = v('c2', '#F2F8FE'), AC = v('accent', '#9EC9F0')
const CLOUD = cloudD([[6.6, 9.4, 3.2], [12, 7.1, 4.6], [17.5, 9.8, 2.8]])
export default function render() {
  const out = []
  const { blk, light, line, ground } = kit(out)
  ground(12.4, 22.8, 8, 0.6)
  blk(CLOUD, C1, { dx: 0.7, dy: 0.7, g: 1, rim: 0.25 })
  light('M4.3 10.4Q4 7.6 6.2 6.6', 0.6, 0.65)
  light('M9 4.4Q10.6 2.8 12.8 2.7', 0.6, 0.7)
  for (const [x, y, r] of [[7.2, 16.1, 1.5], [12.2, 16.7, 1.5], [17.1, 16, 1.5], [9.6, 20.2, 1.35], [14.7, 20.4, 1.35]]) {
    out.push(P(ell(x + 0.25, y + 0.35, r), { fill: SH, 'fill-opacity': 0.2 }, 'wm-a'))
    out.push(P(ell(x, y, r), { fill: url(3) }, 'wm-a'))
    out.push(P(ell(x, y, r), { fill: 'none', stroke: AC, 'stroke-width': 0.3 }, 'wm-a'))
    out.push(P(ell(x - r * 0.35, y - r * 0.38, r * 0.28), { fill: SN, 'fill-opacity': 0.95 }, 'wm-shine'))
  }
  const ICE = ['radialGradient', { id: id(3), cx: 0.36, cy: 0.32, r: 0.72 }, [stop(0, C2), stop(0.35, C2), stop(1, AC)]]
  return finish(out, [ICE])
}
