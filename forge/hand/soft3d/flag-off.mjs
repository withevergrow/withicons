// forge/hand/soft3d/flag-off.mjs — soft3d redraw: a red flag waving from a grey pole on a small foot, moved up left, with a small dark off token in the empty lower-right corner
const N = 'flag-off'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.25) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(ry * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// pillow light from the upper left (0), a soft diagonal tone (1), a round gloss for balls (2)
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
// a pillowy solid: wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.14, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light, a thin top-left gloss
const tube = (d, c, w, cls = 'wm-k', cap = 'round') => [S(mv(d, 0.3, 0.55), c, w, 1, cls, cap), S(mv(d, 0.3, 0.55), SH, w, 0.3, cls, cap), S(d, c, w, 1, cls, cap), S(d, u(1), w, 1, cls, cap),
  S(mv(d, -w * 0.18, -w * 0.2), SN, w * 0.22, 0.5, 'wm-shine', cap)]
// a ball with a specular arc
const ball = (x, y, r, c, cls = 'wm-k') => [...solid(ell(x, y, r), c, cls, 0, 0.12), S(`M${f(x - r * 0.62)} ${f(y - r * 0.12)}A${f(r * 0.66)} ${f(r * 0.66)} 0 0 1 ${f(x - r * 0.12)} ${f(y - r * 0.62)}`, SN, f(Math.max(0.45, r * 0.2)), 0.85, 'wm-shine')]
// the badge: a glossy token with a white halo, its own contact shadow; mark = 'bar' | 'x'
const badge = (cx, cy, r, col, mark = 'bar') => {
  const k = r * 0.48
  const m = mark === 'x' ? [[cx - k, cy - k, cx + k, cy + k], [cx + k, cy - k, cx - k, cy + k]] : [[cx - r * 0.5, cy + r * 0.5, cx + r * 0.5, cy - r * 0.5]]
  const md = m.map(([a, b, c, d]) => `M${f(a)} ${f(b)}L${f(c)} ${f(d)}`).join('')
  return [
    P(ell(cx + 0.35, cy + 0.75, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'),
    P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.94 }, 'wm-s'),
    ...solid(ell(cx, cy, r), col, 'wm-s', 0, 0, 0.3, 0.45),
    S(mv(md, 0.12, 0.2), SH, f(r * 0.38), 0.25, 'wm-s'),
    S(md, SN, f(r * 0.36), 1, 'wm-s'),
    S(`M${f(cx - r * 0.66)} ${f(cy - r * 0.2)}A${f(r * 0.7)} ${f(r * 0.7)} 0 0 1 ${f(cx - r * 0.2)} ${f(cy - r * 0.66)}`, SN, 0.4, 0.55, 'wm-shine'),
  ]
}
const RED = v('accent', '#E8392E')
const C = v('c1', '#E5484D'), POLE = v('c3', '#9AA3B5'), DARK = v('ink', '#2B2F3A')
const FLAG = 'M5.6 3.6C8.6 2.4 10.6 4.6 13.4 4.2C15 4 16.1 3.4 17.2 2.9C17.6 2.7 18 3 18 3.4V11.2C18 11.6 17.8 11.9 17.4 12.1C16.2 12.7 15 13.2 13.4 13.3C10.6 13.6 8.6 11.4 5.6 12.6Z'
export default function render() {
  return [GR(), ...ground(6.2, 21.2, 4.2, 1),
    ...solid(ell(5, 20.2, 2.4, 0.9), POLE, 'wm-k', 0, 0.12),
    ...tube('M5 3.4V20', POLE, 1.7),
    ...solid(FLAG, C, 'wm-k', 1, 0.14, 0.45, 0.7),
    S('M6.8 4.4C8.7 3.9 10.4 5.2 12.6 5.2', SN, 0.7, 0.6, 'wm-shine'),
    S('M13.6 4.3C13.9 7 13.9 10.4 13.6 13.2', SH, 0.6, 0.14),
    ...solid(ell(5, 2.6, 1.15), POLE, 'wm-k', 0, 0.12),
    ...badge(19.1, 19, 2.75, DARK)]
}
