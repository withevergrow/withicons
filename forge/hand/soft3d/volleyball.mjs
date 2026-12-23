// forge/hand/soft3d/volleyball.mjs — a volleyball with its real pattern: six groups of three curved panels, each group turned against its neighbours, in
// yellow, blue and white. Replaces the loose coloured bars. Roles: c1 yellow, c2 blue, c3 white. Motion: the whole ball wm-k.
const N = 'volleyball'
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
const C1 = v('c1', '#FFC928'), C2 = v('c2', '#2459B8'), C3 = v('c3', '#F8F8F5')
const TILT = [38, 30, 8]
// the six cube faces: normal, long direction, stripe direction
const FACES = [[[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[0, 0, -1], [1, 0, 0], [0, 1, 0]], [[-1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, -1, 0], [0, 0, 1], [1, 0, 0]]]
export default function render() {
  const tan = x => Math.tan(x * 45 * D), bag = [[], [], []], seams = []
  for (const [n, a, b] of FACES) [0, 1, 2].forEach(k => {
    const at = (s, t) => { const x = tan(s), y = tan(t); return spin(unit(n.map((c, i) => c + a[i] * x + b[i] * y)), TILT) }
    const lo = -1 + k * 2 / 3, hi = lo + 2 / 3, st = Array.from({ length: 17 }, (_, i) => -1 + i / 8)
    const edge = [...st.map(s => at(s, lo)), at(1, (lo + hi) / 2), ...st.map(s => at(-s, hi)), at(-1, (lo + hi) / 2)]
    // panel joins, drawn only where they face the viewer
    for (const side of [st.map(s => at(s, lo)), ...(k ? [] : [st.map(s => at(-1, s)), st.map(s => at(1, s))])]) { let on = false, d = ''
      for (const p of side) { d += p[2] > 0.2 ? (on ? 'L' : 'M') + drop(p) : ''; on = p[2] > 0.2 }
      if (d.includes('L')) seams.push(d) }
    if (edge.some(p => p[2] > 0.03)) bag[k].push('M' + edge.map(drop).join('L') + 'Z')
  })
  const paint = [C3, C1, C2]
  return [['defs', {}, GR(2)], ...ground(12.3, 21.6, 7.5), ...skin(C3),
    ...bag.flatMap((d, k) => [P(d.join(''), { fill: paint[k] })]), S(seams.join(''), SH, 0.5, 0.55), ...light()]
}
