// forge/hand/soft3d/football.mjs — a true soccer ball: twelve black pentagons and the white hexagon seams of a real 32-panel ball, projected from the
// sphere. Replaces the grey lumpy patches. Roles: leather c1, pentagons c2, seams c4. Motion: the whole ball wm-k (spins).
const N = 'football'
const CX = 12, CY = 11.6, R = 9
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// points on a sphere, turned by yaw, pitch and roll, then dropped on the page; hidden points slide to the rim
const D = Math.PI / 180, unit = p => { const l = Math.hypot(...p); return p.map(x => x / l) }
const spin = ([x, y, z], [a, b, c]) => { [x, z] = [x * Math.cos(a * D) + z * Math.sin(a * D), z * Math.cos(a * D) - x * Math.sin(a * D)]
  ;[y, z] = [y * Math.cos(b * D) - z * Math.sin(b * D), y * Math.sin(b * D) + z * Math.cos(b * D)]
  return [x * Math.cos(c * D) - y * Math.sin(c * D), x * Math.sin(c * D) + y * Math.cos(c * D), z] }
const drop = ([x, y, z]) => { const l = z < 0 ? Math.hypot(x, y) || 1 : 1; return q(CX + x / l * R, CY + y / l * R) }
const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t)
// the ball: a thin lower-right edge, the skin, and (after the pattern) one light over everything
const skin = c => [P(ell(CX + 0.35, CY + 0.45, R), { fill: c }), P(ell(CX + 0.35, CY + 0.45, R), { fill: SH, 'fill-opacity': 0.35 }), P(ell(CX, CY, R), { fill: c })]
const light = () => [P(ell(CX, CY, R), { fill: u(2) }), S('M5.2 9.2A7.6 7.6 0 0 1 9.4 4.4', SN, 0.9, 0.8, 'wm-shine'), S('M19.6 14.6A8 8 0 0 1 15.4 19.4', SN, 0.4, 0.35, 'wm-shine')]
const C1 = v('c1', '#F6F7F9'), C2 = v('c2', '#262932'), C4 = v('c4', '#7C828E')
const TILT = [-10, 16, 6]
// icosahedron with one corner facing the viewer; each corner becomes a pentagon a third of the way to its neighbours
const RING = k => Array.from({ length: 5 }, (_, i) => { const a = (72 * i + (k > 0 ? -90 : -54)) * D; return [Math.cos(a) * 0.8944, Math.sin(a) * 0.8944, k * 0.4472] })
const V = [[0, 0, 1], ...RING(1), ...RING(-1), [0, 0, -1]]
export default function render() {
  const near = p => V.filter(o => o !== p && Math.hypot(...o.map((x, i) => x - p[i])) < 1.2)
  const place = p => spin(unit(p), TILT), pents = [], seams = []
  for (const p of V) {
    const e = unit(Math.abs(p[2]) > 0.9 ? [1, 0, 0] : [-p[1], p[0], 0]), g = [p[1] * e[2] - p[2] * e[1], p[2] * e[0] - p[0] * e[2], p[0] * e[1] - p[1] * e[0]]
    const ang = o => Math.atan2(o[0] * g[0] + o[1] * g[1] + o[2] * g[2], o[0] * e[0] + o[1] * e[1] + o[2] * e[2])
    const ns = near(p).sort((a, b) => ang(a) - ang(b)), c = ns.map(o => mix(p, o, 0.345))
    const edge = c.flatMap((a, i) => [0, 0.25, 0.5, 0.75].map(t => place(mix(a, c[(i + 1) % 5], t))))
    if (edge.some(o => o[2] > 0.22)) pents.push('M' + edge.map(drop).join('L') + 'Z')
    for (const o of ns) if (V.indexOf(o) > V.indexOf(p)) {
      const s = [0.345, 0.5, 0.655].map(t => place(mix(p, o, t)))
      if (s.every(x => x[2] > 0.2)) seams.push('M' + s.map(drop).join('L'))
    }
  }
  return [['defs', {}, GR(2)], ...ground(12.3, 21.6, 7.5), ...skin(C1), S(seams.join(''), C4, 0.55, 0.9),
    P(pents.join(''), { fill: C2, stroke: C2, 'stroke-width': 0.35, 'stroke-linejoin': 'round' }), ...light()]
}
