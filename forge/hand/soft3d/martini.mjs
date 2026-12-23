// forge/hand/soft3d/martini.mjs — a clear martini glass with a pale drink, a green olive with a red pimento on a steel pick, a thin stem and
// a round foot. Replaces the solid purple funnel. Roles: drink c1, olive c2, pimento c3, glass c4. Motion: olive and pick wm-a.
const N = 'martini'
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
const C1 = v('c1', '#A9DDEB'), C2 = v('c2', '#7FA02F'), C3 = v('c3', '#D7263D'), C4 = v('c4', '#C0CFDF')
export default function render() {
  const CONE = 'M3.2 4.2L11.4 13.6Q12 14.2 12.6 13.6L20.8 4.2Z'
  const DRINK = 'M5.6 6.7L11.5 13.2Q12 13.7 12.5 13.2L18.4 6.7Z'
  return [['defs', {}, [...GR(1, 2), ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.4), stop(0.45, SN, 0), stop(1, SH, 0.24)]]]],
    ...ground(12.3, 21.6, 6.6, 1.1),
    P(ell(12.15, 20.95, 5.1, 1.35), { fill: C4 }), P(ell(12.15, 20.95, 5.1, 1.35), { fill: SH, 'fill-opacity': 0.3 }),
    P(ell(12, 20.5, 5.1, 1.35), { fill: C4 }), P(ell(12, 20.5, 5.1, 1.35), { fill: u(1) }),
    P('M11.2 13L11.5 18.6C11.4 19.6 10.6 20.1 9.6 20.4C11 20.9 13 20.9 14.4 20.4C13.4 20.1 12.6 19.6 12.5 18.6L12.8 13Z', { fill: C4 }),
    S('M12.6 14.4L12.4 18.6', SH, 0.4, 0.3), S('M11.7 14.6L11.8 18.6', SN, 0.4, 0.9, 'wm-shine'),
    P(CONE, { fill: C4, 'fill-opacity': 0.4 }), P(ell(12, 4.2, 8.8, 1.2), { fill: C4, 'fill-opacity': 0.5 }),
    P(DRINK, { fill: C1 }), P(DRINK, { fill: u(3) }),
    P(ell(12, 6.7, 6.4, 0.95), { fill: C1 }), P(ell(12, 6.7, 6.4, 0.95), { fill: SN, 'fill-opacity': 0.4 }),
    // pick, then the olive half sunk in the drink
    S('M17.8 1.8L9.2 9.6', C4, 0.75, null, 'wm-a'), S('M17.9 2L9.3 9.8', SH, 0.6, 0.4, 'wm-a'), P(ell(17.8, 1.9, 0.75), { fill: C3 }, 'wm-a'),
    P(ell(11.75, 7.6, 2.35, 2.1), { fill: SH, 'fill-opacity': 0.22 }, 'wm-a'),
    P(ell(11.5, 7.3, 2.35, 2.1), { fill: C2 }, 'wm-a'), P(ell(11.5, 7.3, 2.35, 2.1), { fill: u(2) }, 'wm-a'),
    P(ell(10.1, 8.3, 0.75, 0.7), { fill: C3 }, 'wm-a'),
    S(CONE.replace('Z', ''), C4, 0.7), S(CONE.replace('Z', ''), SH, 0.7, 0.16),
    S(ell(12, 4.2, 8.8, 1.2), C4, 0.6), S(ell(12, 4.2, 8.8, 1.2), SH, 0.6, 0.14),
    S('M5.4 5.9L9.2 10.3', SN, 0.8, 0.85, 'wm-shine')]
}
