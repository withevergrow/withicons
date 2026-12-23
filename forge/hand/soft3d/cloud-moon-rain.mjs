// forge/hand/soft3d/cloud-moon-rain.mjs — a night shower: a pale yellow crescent moon peeking out from behind a puffy
// sky-blue cloud, with three blue raindrops falling below, on a floor shadow. Replaces the clipped teal crescent and the
// orange streaks that clashed with the cloud. Roles (cloud-moon-rain palettes): cloud c1, moon c2, rain c3.
// Motion: cloud wm-k (float), moon wm-a (breathes), raindrops wm-s (drop).
const N = 'cloud-moon-rain'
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
const C1 = v('c1', '#5BB8E8'), C2 = v('c2', '#F7D15E'), C3 = v('c3', '#2F80E0')
const CLOUD = cloudD([[9.4, 11.6, 2.9], [14.2, 9.6, 4.1], [19, 12.1, 2.5]])
// a crescent: disc (cx, cy, R) minus the disc (bx, by, r), the bite towards the upper right
function crescent(cx, cy, R, bx, by, r) {
  const dx = bx - cx, dy = by - cy, d = Math.hypot(dx, dy), l = (R * R - r * r + d * d) / (2 * d), h = Math.sqrt(R * R - l * l)
  const mx = cx + dx * l / d, my = cy + dy * l / d, a = [mx + dy * h / d, my - dx * h / d], b = [mx - dy * h / d, my + dx * h / d]
  return `M${q(...a)}A${R} ${R} 0 1 0 ${q(...b)}A${r} ${r} 0 0 1 ${q(...a)}Z`
}
const drop = (x, y, r) => `M${q(x, y - 2.5 * r)}C${q(x + 0.35 * r, y - 1.7 * r)} ${q(x + r, y - 1)} ${q(x + r, y)}A${f(r)} ${f(r)} 0 0 1 ${q(x - r, y)}C${q(x - r, y - 1)} ${q(x - 0.35 * r, y - 1.7 * r)} ${q(x, y - 2.5 * r)}Z`
export default function render() {
  const out = []
  const { blk, light, ground } = kit(out)
  ground(13, 22.8, 7.6, 0.6)
  // the moon behind the cloud
  const MOON = crescent(7.4, 7.6, 5, 10.1, 5.4, 4.1)
  blk(MOON, C2, { dx: 0.5, dy: 0.55, g: 1, rim: 0.22, cls: 'wm-a' })
  light('M3.3 9.6Q2.9 6.1 5.4 3.9', 0.55, 0.75, 'wm-a')
  // the cloud, casting a little shade onto the moon
  out.push(P(mv(CLOUD, -0.5, -0.2), { fill: SH, 'fill-opacity': 0.14 }, 'wm-k'))
  blk(CLOUD, C1, { dx: 0.7, dy: 0.7, g: 1, rim: 0.25 })
  light('M7.1 12.6Q6.8 10.1 8.6 9.1', 0.55, 0.65)
  light('M11.7 7.1Q13 5.7 14.9 5.6', 0.6, 0.7)
  // raindrops
  for (const [x, y] of [[9.9, 19.4], [14.1, 21], [18.3, 19.4]]) {
    const D = drop(x, y, 1.15)
    out.push(P(mv(D, 0.25, 0.35), { fill: SH, 'fill-opacity': 0.18 }, 'wm-s'))
    blk(D, C3, { dx: 0, dy: 0, g: 1, rim: 0.2, cls: 'wm-s' })
    light(`M${q(x - 0.55, y - 0.2)}Q${q(x - 0.55, y - 1.1)} ${q(x - 0.15, y - 1.7)}`, 0.4, 0.8, 'wm-s')
  }
  return finish(out)
}
