// forge/hand/soft3d/video-plus.mjs: the whole video camera of video-off.mjs with a green plus badge (wm-s) on the lower-right corner. Roles: body c1, viewfinder and lens c2, badge accent.
const N = 'video-plus'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.7, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.25 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a pillowy solid: its rounded wall below, the face, the curvature light (0) and a soft rim
const solid = (d, c, cls = 'wm-k', rim = 0.18) => [P(wall(d), { fill: c }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(0) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.4, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// the badge of video-off.mjs: a small glossy disc with a white halo and a white glyph (wm-s)
const badge = (x, y, c, glyph) => {
  const n = v => Math.round(v * 100) / 100, r = 3.3, sh = 'var(--with-soft3d-shadow, #1D2130)', sn = 'var(--with-soft3d-shine, #FFFFFF)'
  const disc = (dx, dy, q, a, cls = 'wm-s') => ['path', { d: `M${n(x + dx - q)} ${n(y + dy)}A${n(q)} ${n(q)} 0 1 0 ${n(x + dx + q)} ${n(y + dy)}A${n(q)} ${n(q)} 0 1 0 ${n(x + dx - q)} ${n(y + dy)}Z`, ...a, class: cls }]
  const ln = (d, s, w, o, cls = 'wm-s') => ['path', { d, fill: 'none', stroke: s, 'stroke-width': w, 'stroke-opacity': o, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
  const mark = (dx, dy) => glyph.map(([a, b, p, q]) => `M${n(x + a + dx)} ${n(y + b + dy)}L${n(x + p + dx)} ${n(y + q + dy)}`).join('')
  return [disc(0.45, 0.85, r + 0.3, { fill: sh, 'fill-opacity': 0.14 }), disc(0, 0, r + 0.55, { fill: sn, 'fill-opacity': 0.92 }),
    disc(0.3, 0.6, r, { fill: c }), disc(0.3, 0.6, r, { fill: sh, 'fill-opacity': 0.34 }), disc(0, 0, r, { fill: c }), disc(0, 0, r, { fill: `url(#wg-soft3d-${N}-0)` }),
    ln(mark(0.1, 0.28), sh, 1.3, 0.3), ln(mark(0, 0), sn, 1.3, 1), ln(`M${n(x - 2.4)} ${n(y - 0.7)}A2.5 2.5 0 0 1 ${n(x - 0.7)} ${n(y - 2.4)}`, sn, 0.45, 0.55, 'wm-shine')]
}
const DEFS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]]]]

const C = v('c1', '#8A66DE'), C2 = v('c2', '#5BB8E8')
const BODY = rr(2.4, 6.2, 13.2, 11.6, 3.2)
const FIN = 'M15.4 10.6L19.6 8C20.6 7.4 21.7 8.1 21.7 9.2V14.8C21.7 15.9 20.6 16.6 19.6 16L15.4 13.4Z'
export default function render() {
  return [DEFS(), ...ground(12, 21.2, 9),
    ...solid(FIN, C2, 'wm-a'),
    ...solid(BODY, C),
    ...solid(ell(6.6, 9.9, 1.3), C2),
    S('M4.2 9.4C4.5 8.2 5.2 7.6 6.3 7.5', SN, 0.7, 0.75, 'wm-shine'),
    ...badge(18.4, 17.6, v('accent', '#2EB56B'), [[-1.75, 0, 1.75, 0], [0, -1.75, 0, 1.75]])]
}
