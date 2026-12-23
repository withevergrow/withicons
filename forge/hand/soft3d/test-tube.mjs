// forge/hand/soft3d/test-tube.mjs — a tilted glass test tube with a rounded lip and level green liquid with bubbles; the same glass as flask-conical.
const N = 'test-tube'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.25 * k), SH, o, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = n => { const s = JSON.stringify(n); return [['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter(g => s.includes(`#${g[1].id})`))], ...n] }
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
const LIQ = v('c1', '#35BF7A'), GLASS = v('c2', '#DCEBF7'), EDGE = v('c4', '#7FA3C2')
const TUBE = 'M15.4 3.8L5.7 13.5A3.32 3.32 0 0 0 10.4 18.2L20.1 8.5Z'
const FILL = 'M8.4 10.8C10 10.2 11.4 11.5 13 10.9C14.6 10.3 16 11.4 17.7 10.8L10.4 18.2A3.32 3.32 0 0 1 5.7 13.5Z'
export default function render() {
  return GR([
    ...ground(11, 21.4, 7),
    F(TUBE, GLASS), F(TUBE, u(1)),
    F(FILL, LIQ, 1, 'wm-a'), F(FILL, u(0), 1, 'wm-a'),
    S('M9 10.8C10.4 10.4 11.6 11.4 13 10.9C14.4 10.4 15.6 11.3 17 10.8', SN, 0.5, 0.7, 'wm-a'),
    F(ell(8.4, 15.6, 0.85), SN, 0.65, 'wm-a'), F(ell(11.4, 13.9, 0.6), SN, 0.65, 'wm-a'), F(ell(10.6, 16.2, 0.45), SN, 0.6, 'wm-a'),
    S(TUBE, EDGE, 0.9),
    shine('M15 5.6L7.2 13.4', 0.7, 0.85),
    S('M14.5 2.9L21 9.4', EDGE, 2.9), S('M14.5 2.9L21 9.4', GLASS, 1.4), shine('M14.4 2.7L17.4 5.7', 0.5, 0.9),
  ])
}
