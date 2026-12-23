// forge/hand/soft3d/wine.mjs — a clear stemmed glass half full of red wine: a see-through bowl with an elliptical rim, the wine's own
// surface, a thin stem and a round foot. Replaces the solid pink goblet. Roles: wine c1, glass c2, deep wine c3.
// Motion: the wine wm-a, rocking on the foot.
const N = 'wine'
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
const C1 = v('c1', '#A81E42'), C2 = v('c2', '#C4D3E2'), C3 = v('c3', '#6E1230')
export default function render() {
  const BOWL = 'M6.9 3.2C5.4 8.6 6.6 14 12 14C17.4 14 18.6 8.6 17.1 3.2Z'
  const WINE = 'M6.35 7.6C6.2 10.8 7.8 13.3 12 13.3C16.2 13.3 17.8 10.8 17.65 7.6Z'
  return [['defs', {}, [...GR(1), ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.28), stop(0.35, SN, 0), stop(1, SH, 0.3)]]]],
    ...ground(12.3, 21.6, 6.6, 1.1),
    // foot and stem
    P(ell(12.15, 20.95, 5.1, 1.35), { fill: C2 }), P(ell(12.15, 20.95, 5.1, 1.35), { fill: SH, 'fill-opacity': 0.3 }),
    P(ell(12, 20.5, 5.1, 1.35), { fill: C2 }), P(ell(12, 20.5, 5.1, 1.35), { fill: u(1) }),
    P('M11.3 13.6L11.5 18.6C11.4 19.6 10.6 20.1 9.6 20.4C11 20.9 13 20.9 14.4 20.4C13.4 20.1 12.6 19.6 12.5 18.6L12.7 13.6Z', { fill: C2 }),
    S('M12.6 14.4L12.4 18.6', SH, 0.4, 0.3), S('M11.7 14.6L11.8 18.6', SN, 0.4, 0.9, 'wm-shine'),
    // bowl, wine, rim
    P(BOWL, { fill: C2, 'fill-opacity': 0.45 }),
    P(ell(12, 3.2, 5.1, 0.95), { fill: C2, 'fill-opacity': 0.5 }),
    P(WINE, { fill: C1 }, 'wm-a'), P(WINE, { fill: u(3) }, 'wm-a'),
    P(ell(12, 7.6, 5.65, 1.15), { fill: C3 }, 'wm-a'), P(ell(12, 7.75, 5.1, 0.85), { fill: C1, 'fill-opacity': 0.75 }, 'wm-a'),
    S(BOWL.replace('Z', ''), C2, 0.7), S(BOWL.replace('Z', ''), SH, 0.7, 0.14),
    S(ell(12, 3.2, 5.1, 0.95), C2, 0.6), S(ell(12, 3.2, 5.1, 0.95), SH, 0.6, 0.12),
    S('M7.8 5C7.2 8 7.6 10.4 9 11.8', SN, 0.85, 0.85, 'wm-shine'), S('M16.4 9.4C16.2 10.7 15.6 11.7 14.8 12.3', SN, 0.45, 0.45, 'wm-shine')]
}
