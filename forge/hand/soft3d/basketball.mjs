// forge/hand/soft3d/basketball.mjs — an orange basketball with even dark seams wrapped around the sphere: two crossing great circles and two side curves,
// turned a little so it feels round. Replaces the mismatched raised bars. Roles: leather c1, seams c2. Motion: the whole ball wm-k.
const N = 'basketball'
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
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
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
const C1 = v('c1', '#EE7A2A'), C2 = v('c2', '#33201A'), C4 = v('c4', '#A84A14')
const TILT = [-24, 14, -16]
export default function render() {
  const run = pts => { let d = '', on = false; for (const p of pts) { if (p[2] < 0.26) { on = false; continue } d += (on ? 'L' : 'M') + drop(p); on = true } return d }
  const T = Array.from({ length: 73 }, (_, i) => i * 5 * D)
  const ring = g => run(T.map(t => spin(g(t), TILT)))
  const side = s => ring(t => { const y = Math.sin(t) * 0.86, x = s * (0.5 + 0.34 * y * y); return unit([x, y, Math.cos(t) * Math.sqrt(Math.max(0, 1 - 0.25)) ]) })
  const SEAMS = ring(t => [0, Math.sin(t), Math.cos(t)]) + ring(t => [Math.sin(t), 0, Math.cos(t)]) + side(1) + side(-1)
  return [['defs', {}, GR(2)], ...ground(12.3, 21.6, 7.5), ...skin(C1),
    S(mv(SEAMS, 0.16, 0.22), C4, 0.85, 0.6), S(SEAMS, C2, 0.85), ...light()]
}
