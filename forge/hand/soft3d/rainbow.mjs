// forge/hand/soft3d/rainbow.mjs: five solid colour bands that touch each other, both feet resting in small soft clouds.
const N = 'rainbow'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a = 1) => ['stop', a === 1 ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const q = (x, y) => `${f(x)} ${f(y)}`
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute M L Q A Z path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLQA])([^MLQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 4) => Array.from({ length: n + 1 }, (_, i) => mv(d, dx * i / n, dy * i / n)).join('')
const ground = (x, y, rx, ry = 0.7) => [1, 0.8, 0.58].map((a, i) => P(ell(x, y, rx * a, ry * a), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.11][i] }, 'wm-shadow'))
// light on a round form: a glow at the upper left, the shade colour gathering at the lower right
const LIT = (n, shade, a = 0.42, glow = 0.72) => ['radialGradient', { id: id(n), cx: 0.35, cy: 0.3, r: 0.8 }, [stop(0, SN, glow), stop(0.42, SN, 0), stop(0.5, shade, 0), stop(1, shade, a)]]
// a complete filled object: thickness to the lower right in its own colour, a darker rim of the same colour, face, light g
const solid = (d, col, g, { t = 0.6, n = 5, cls = 'wm-k', sh = SH, ws = 0.32, rim = 0.4 } = {}) => { const W = wall(d, t, t, n); return [
  P(W, { fill: col, stroke: col, 'stroke-width': rim, 'stroke-linejoin': 'round' }, cls), S(W, sh, rim, ws, cls), P(W, { fill: sh, 'fill-opacity': ws }, cls), P(d, { fill: col }, cls), P(d, { fill: url(g) }, cls)] }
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
const finish = (defs, ...parts) => [['defs', {}, defs], ...parts.flat()]
const BANDS = [v('c1', '#F2504B'), v('c2', '#FFC02E'), v('c3', '#3FBF6A'), v('c4', '#3B8CF5'), v('accent', '#9A62E8')]
const CLOUD = v('tint', '#EEF6FF')
const arc = r => `M${q(12 - r, 18.6)}L${q(12 - r, 14.6)}A${r} ${r} 0 0 1 ${q(12 + r, 14.6)}L${q(12 + r, 18.6)}`
const B = (d, c, w, op, cls) => { const [t, a] = S(d, c, w, op, cls); delete a['stroke-linecap']; return [t, a] } // flat ends, hidden in the clouds
const side = (r, c) => [B(wall(arc(r), 0.6, 0.6), c, 1.9), B(wall(arc(r), 0.6, 0.6), SH, 1.9, 0.32)]
const L = cloudD([[3.6, 19, 2.1], [6.2, 17.9, 2.7], [8.6, 19.4, 1.7]]), R = cloudD([[15.4, 19.4, 1.7], [17.8, 17.9, 2.7], [20.4, 19, 2.1]])
export default function render() {
  return finish([LIT(0, SH, 0.2, 0.9)],
    ground(12.3, 22.8, 10.4, 0.7),
    side(8.95, BANDS[0]), side(2.95, BANDS[4]),
    // each band runs a little under the next one, so no seam shows
    BANDS.map((c, i) => B(arc(8.95 - i * 1.5), c, i < 4 ? 1.7 : 1.5, 1, i < 4 ? 'wm-k' : 'wm-a')).reverse(),
    BANDS.map((c, i) => B(arc(9.25 - i * 1.5), SN, 0.4, 0.38, 'wm-shine')),
    solid(L, CLOUD, 0, { ws: 0.24, t: 0.5 }), solid(R, CLOUD, 0, { ws: 0.24, t: 0.5 }))
}
