// forge/hand/soft3d/flask-round.mjs — a round-bottomed glass flask with a lip, half full of violet liquid with bubbles; the same glass as flask-conical.
const N = 'flask-round'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.25 * k), SH, o, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = n => { const s = JSON.stringify(n); return [['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter(g => s.includes(`#${g[1].id})`))], ...n] }
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
const GLASS = v('c1', '#DCEBF7'), LIQ = v('c2', '#8B5CF0'), EDGE = v('c4', '#7FA3C2')
const BODY = 'M9.8 3.4H14.2V7.66A6.9 6.9 0 1 1 9.8 7.66Z'
const FILL = 'M5.13 13.6C7.6 12.7 9.8 14.4 12 13.6C14.2 12.8 16.4 14.4 18.87 13.6A6.9 6.9 0 1 1 5.13 13.6Z'
export default function render() {
  return GR([
    ...ground(12, 21.7, 6.8),
    F(BODY, GLASS), F(BODY, u(1)),
    F(FILL, LIQ, 1, 'wm-a'), F(FILL, u(0), 1, 'wm-a'),
    S('M5.8 13.5C8 12.8 9.9 14.3 12 13.6C14.1 12.9 16 14.2 18.2 13.5', SN, 0.55, 0.7, 'wm-a'),
    F(ell(9, 17.2, 0.95), SN, 0.65, 'wm-a'), F(ell(13.2, 16.2, 0.6), SN, 0.65, 'wm-a'), F(ell(14.8, 18.3, 0.8), SN, 0.55, 'wm-a'),
    S(BODY, EDGE, 0.9),
    shine('M11 4.8V8.5C8.8 9 7.2 10.4 6.5 12.4', 0.65, 0.85),
    F(rr(7.9, 2, 8.2, 2.1, 0.9), GLASS), F(rr(7.9, 2, 8.2, 2.1, 0.9), u(1)), S(rr(7.9, 2, 8.2, 2.1, 0.9), EDGE, 0.9),
  ])
}
