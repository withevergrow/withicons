// forge/hand/soft3d/avatar-person-wheelchair.mjs: a chunky soft 3D avatar seated in a wheelchair, facing right: a big warm head with dark hair, a plump teal torso and lap, a forearm resting on a thick grey wheel ring with a hub, a clear blue seat and backrest, a small caster in front; replaces a tiny figure on a thin-lined chair. Roles (avatar palettes): skin c1, hair c2, top + legs ink-shaded teal (fixed tint role c4 fallback), chair accent, wheel ink. Motion: wheel wm-a.
const N = 'avatar-person-wheelchair'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const fill = (d, c, cls = 'wm-k', o) => P(d, { fill: c, ...(o != null ? { 'fill-opacity': o } : {}) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// rounded rect, r a number or per-corner [tl, tr, br, bl]
function rr(x, y, w, h, r) {
  const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r]
  const arc = (k, X, Y) => (k ? `A${f(k)} ${f(k)} 0 0 1 ${f(X)} ${f(Y)}` : '')
  return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${arc(b, x + w, y + b)}V${f(y + h - c)}${arc(c, x + w - c, y + h)}H${f(x + d)}${arc(d, x, y + h - d)}V${f(y + a)}${arc(a, x + a, y)}Z`
}
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1), a glossy sphere (2)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.36, cy: 0.32, r: 0.78 }, [stop(0, SN, 0.62), stop(0.3, SN, 0.12), stop(0.62, SH, 0), stop(1, SH, 0.38)]],
]
// a solid: thickness wall (colour + shade), the face, its light, a faint ink rim
const solid = (d, c, cls = 'wm-k', g = 0, dx = 0.35, dy = 0.65, rim = 0.14) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.3 }, cls),
  P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls), ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.3, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a thick rounded tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k', g = 1, dx = 0.3, dy = 0.55) => [S(mv(d, dx, dy), c, w, 1, cls), S(mv(d, dx, dy), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(g), w, 1, cls)]
// a glossy ball: contact wall, body, sphere light, a specular dot
const ball = (x, y, r, c, cls = 'wm-k') => [fill(ell(x + r * 0.08, y + r * 0.14, r), c, cls), fill(ell(x + r * 0.08, y + r * 0.14, r), SH, cls, 0.32),
  fill(ell(x, y, r), c, cls), fill(ell(x, y, r), u(2), cls), fill(ell(x - r * 0.36, y - r * 0.4, r * 0.3, r * 0.2), SN, 'wm-shine', 0.8)]
// keep only the gradients the drawing uses
const fin = out => { const s = JSON.stringify(out.slice(1)); out[0][2] = out[0][2].filter(g => s.includes(`#${g[1].id})`)); return out }
const SKIN = v('c1', '#DDA176'), HAIR = v('c2', '#2A2120'), TOP = v('c4', '#22A495'), CHAIR = v('accent', '#3F7FE6'), WHEEL = v('ink', '#5A6170'), SHOE = v('c3', '#2A2120')
export default function render() {
  const torso = 'M7.6 10.4C7.6 8.4 8.8 7.2 10.6 7.2C12.4 7.2 13.6 8.4 13.6 10.4V14.4H7.6Z'
  return fin([
    ['defs', {}, GR()],
    ...ground(12, 21.8, 9.4),
    // chair: backrest post and seat
    ...tube('M6.6 6.8V14.6H15.4', CHAIR, 1.7),
    ...tube('M15 14.8L17.2 19.4', CHAIR, 1.2),
    // body: torso, lap, shin, shoe
    ...solid(torso, TOP, 'wm-k', 0, 0.3, 0.5),
    ...tube('M9.6 13H15.2', TOP, 3),
    ...tube('M15.6 13.4L16.4 17.4', TOP, 2.4),
    ...solid(rr(15.2, 17.2, 3.6, 1.8, 0.9), SHOE, 'wm-k', 0, 0.2, 0.35, 0),
    // head and hair
    ...ball(11, 4.2, 2.6, SKIN),
    fill('M8.4 4.1C8.2 2.4 9.4 1.4 11 1.4C12.7 1.4 13.9 2.4 13.7 4C13 3.1 12.1 2.8 11 2.8C9.9 2.8 9.1 3.2 8.4 4.1Z', HAIR),
    fill(ell(12.8, 4.6, 0.32), HAIR, 'wm-k', 0.85),
    // wheel ring (behind the forearm), hub, spokes
    S(ell(8.9, 16.6, 4.5), WHEEL, 1.9, 1, 'wm-a'),
    S(ell(8.9, 16.6, 4.5), u(1), 1.9, 1, 'wm-a'),
    S('M5.4 14.2C6.2 13 7.5 12.3 8.9 12.3', SN, 0.5, 0.55, 'wm-shine'),
    S(ell(8.9, 16.6, 3.3), WHEEL, 0.5, 0.35, 'wm-a'),
    S('M8.9 13.3V19.9M5.6 16.6H12.2', WHEEL, 0.45, 0.5, 'wm-a'),
    ...ball(8.9, 16.6, 1, WHEEL, 'wm-a'),
    ...ball(17.6, 20, 1.2, WHEEL, 'wm-a'),
    // arm resting on the wheel
    ...tube('M10.4 9L10.5 12.3L11.6 13.1', TOP, 1.8),
    ...ball(12.1, 13.5, 0.9, SKIN),
  ])
}
