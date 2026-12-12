// forge/hand/soft3d/cloud-fog.mjs — a puffy sky-blue cloud over three soft pale-grey fog bands of staggered length,
// drifting below it. Replaces the generated drawing whose dark slate bars under the cloud read as a printer.
// Roles: cloud c1, fog c2. Motion: cloud wm-k (float), fog bands wm-a (nudge), shadow, speculars.
const N = 'cloud-fog'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// rounded rect, clockwise
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move by dx, dy (absolute M L C Q A Z paths only)
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const GRADS = () => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.22)]],
  ['radialGradient', { id: id(1), cx: 0.35, cy: 0.3, r: 0.75 }, [stop(0, SN, 0.5), stop(0.45, SN, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.3), stop(0.35, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.32)]],
]]
// drawing kit over one output list: extruded blocks (shaded wall to the lower right, lit face, thin rim), lights, darks
function kit(out) {
  const blk = (d, col, o = {}) => {
    const { dx = 0.8, dy = 0.8, n = 3, g = 0, cls = 'wm-k', rim = 0.3 } = o
    if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col }, cls), P(W, { fill: SH, 'fill-opacity': o.ws ?? 0.34 }, cls)) }
    out.push(P(d, { fill: col }, cls))
    if (g >= 0) out.push(P(d, { fill: url(g) }, cls))
    if (rim) out.push(P(d, { fill: 'none', stroke: SH, 'stroke-opacity': rim, 'stroke-width': 0.45 }, cls))
  }
  const line = (c, d, w, op, cls) => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  const light = (d, w = 0.55, op = 0.6, cls = 'wm-shine') => line(SN, d, w, op, cls)
  const dark = (d, w = 0.55, op = 0.25, cls = 'wm-k') => line(SH, d, w, op, cls)
  const soft = (d, op = 0.22, cls = 'wm-k', dx = 0.3, dy = 0.4) => out.push(P(mv(d, dx, dy), { fill: SH, 'fill-opacity': op }, cls))
  const shadowEll = (x, y, rx, ry) => [1, 0.8, 0.58].forEach((a, i) => out.push(P(ell(x, y, rx * a, ry * a), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.11][i] }, 'wm-shadow')))
  return { blk, light, dark, soft, shadowEll }
}
const C = { c1: v('c1', '#5BB8E8'), c2: v('c2', '#DCE2EA') }
// cloud outline: three bumps on a flat base, joined where the circles cross
const BUMPS = [[6.6, 9.2, 3.2], [12, 6.9, 4.6], [17.5, 9.6, 2.8]]
function cross(a, b) {
  const [x0, y0, r0] = a, [x1, y1, r1] = b, dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy)
  const l = (r0 * r0 - r1 * r1 + d * d) / (2 * d), h = Math.sqrt(r0 * r0 - l * l)
  const mx = x0 + dx * l / d, my = y0 + dy * l / d
  const p = [mx + dy * h / d, my - dx * h / d], q = [mx - dy * h / d, my + dx * h / d]
  return p[1] < q[1] ? p : q // the upper crossing
}
const ang = (c, p) => Math.atan2(p[1] - c[1], p[0] - c[0])
function cloudD() {
  const pts = [[BUMPS[0][0], BUMPS[0][1] + BUMPS[0][2]], cross(BUMPS[0], BUMPS[1]), cross(BUMPS[1], BUMPS[2]), [BUMPS[2][0], BUMPS[2][1] + BUMPS[2][2]]]
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < 3; i++) {
    const c = BUMPS[i], a = pts[i], b = pts[i + 1]
    let s = ang(c, b) - ang(c, a); while (s < 0) s += Math.PI * 2
    d += `A${c[2]} ${c[2]} 0 ${s > Math.PI ? 1 : 0} 1 ${f(b[0])} ${f(b[1])}`
  }
  return d + 'Z'
}
const CLOUD = cloudD()
const BANDS = [[4, 14.2, 12.6], [7.4, 17.1, 13.4], [3.2, 20, 10.4]] // x, y, length; 2.2 tall

export default function render() {
  const out = []
  const { blk, light, dark, shadowEll } = kit(out)
  shadowEll(12.2, 22.6, 8.6, 0.7)
  // cloud
  blk(CLOUD, C.c1, { dx: 0.7, dy: 0.7, g: 1, rim: 0.25 })
  light('M4.3 10.2Q4 7.4 6.2 6.4', 0.6, 0.65)
  light('M9 4.2Q10.6 2.6 12.8 2.5', 0.6, 0.7)
  dark('M8.2 12.2H18.4', 0.5, 0.2)
  // fog bands
  for (const [x, y, w] of BANDS) blk(rr(x, y, w, 2.2, 1.1), C.c2, { dx: 0.5, dy: 0.5, g: 1, cls: 'wm-a', ws: 0.24, rim: 0.22 })
  for (const [x, y, w] of BANDS) light(`M${f(x + 1.1)} ${f(y + 0.65)}H${f(x + w * 0.45)}`, 0.5, 0.9, 'wm-a')
  return [GRADS(), ...out]
}
