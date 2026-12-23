// forge/hand/soft3d/screen-share-off.mjs: the whole monitor of screen-share.mjs, its share arrow greyed down, with the red off badge (wm-s) of video-off.mjs on the lower-right corner. Roles: monitor c1 and c2, arrow token c3, badge accent.
const N = 'screen-share-off'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.75, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// a pillowy solid: wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.32 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// the badge: a small raised 3D disc with a white halo and its own contact shadow, white mark on top
const token = (cx, cy, r, c, mark, mw = 1.35, cls = 'wm-s', halo = 0.55) => [
  P(ell(cx + 0.35, cy + 0.8, r + halo * 0.6), { fill: SH, 'fill-opacity': 0.18 }, cls),
  ...(halo ? [P(ell(cx, cy, r + halo), { fill: SN, 'fill-opacity': 0.94 }, cls)] : []),
  ...solid(ell(cx, cy, r), c, cls, 0, 0, 0.25, 0.5),
  ...(mw ? [S(mv(mark, 0.12, 0.3), SH, mw, 0.3, cls), S(mark, SN, mw, 1, cls)] : [P(mv(mark, 0.12, 0.3), { fill: SH, 'fill-opacity': 0.3 }, cls), P(mark, { fill: SN }, cls)]),
  S(`M${f(cx - r * 0.74)} ${f(cy - r * 0.22)}A${f(r * 0.77)} ${f(r * 0.77)} 0 0 1 ${f(cx - r * 0.22)} ${f(cy - r * 0.74)}`, SN, 0.45, 0.6, 'wm-shine'),
]
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
]]
const C1 = v('c1', '#C9CFD8')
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
export default function render() {
  return [GR(),
    P(ell(12, 21.6, 6.5, 0.9), { fill: SH, 'fill-opacity': 0.14 }, 'wm-shadow'),
    P('M10.6 16H13.4L13.9 19.6H10.1Z', { fill: v('c2', '#9AA3B0') }, 'wm-a'), P('M10.6 16H13.4L13.9 19.6H10.1Z', { fill: SH, 'fill-opacity': 0.18 }, 'wm-a'),
    P(ell(12, 20.2, 5, 1.2), { fill: C1 }, 'wm-a'), P(ell(12, 20.2, 5, 1.2), { fill: u(0) }, 'wm-a'),
    S('M8.4 19.7H15.6', SN, 0.5, 0.6, 'wm-shine'),
    P('M4.5 3H19.5A2.5 2.5 0 0 1 22 5.5V14A2.5 2.5 0 0 1 19.5 16.5H4.5A2.5 2.5 0 0 1 2 14V5.5A2.5 2.5 0 0 1 4.5 3Z', { fill: C1 }), P('M4.5 3H19.5A2.5 2.5 0 0 1 22 5.5V14A2.5 2.5 0 0 1 19.5 16.5H4.5A2.5 2.5 0 0 1 2 14V5.5A2.5 2.5 0 0 1 4.5 3Z', { fill: u(0) }),
    P('M4.9 4.9H19.1A1 1 0 0 1 20.1 5.9V13.6A1 1 0 0 1 19.1 14.6H4.9A1 1 0 0 1 3.9 13.6V5.9A1 1 0 0 1 4.9 4.9Z', { fill: v('ink', '#262A36') }),
    S('M4.6 3.9H19.4', SN, 0.6, 0.7, 'wm-shine'),
    ...token(12, 9.55, 3.85, v('c3', '#7C89A3'), 'M12 11.7V7.6M10 9.4L12 7.4L14 9.4', 1.3, 'wm-k', 0),
    ...badge(18.6, 17.6, v('accent', '#E8392E'), [[-1.6, 1.6, 1.6, -1.6]]),
  ]
}
