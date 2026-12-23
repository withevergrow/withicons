// forge/hand/soft3d/calendar-check.mjs: the family calendar with a green header and one big raised green check on its page.
const N = 'calendar-check'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// rounded rect, r a number or per corner [tl, tr, br, bl]
const rr = (x, y, w, h, r) => {
  const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r], arc = (k, X, Y) => (k ? `A${f(k)} ${f(k)} 0 0 1 ${f(X)} ${f(Y)}` : '')
  return `M${f(x + a)} ${f(y)}H${f(x + w - b)}${arc(b, x + w, y + b)}V${f(y + h - c)}${arc(c, x + w - c, y + h)}H${f(x + d)}${arc(d, x, y + h - d)}V${f(y + a)}${arc(a, x + a, y)}Z`
}
// an arc of radius r around (cx, cy) from angle a0 to a1 (degrees, clockwise from +x)
const arc = (cx, cy, r, a0, a1) => {
  const p = a => `${f(cx + r * Math.cos(a * Math.PI / 180))} ${f(cy + r * Math.sin(a * Math.PI / 180))}`
  return `M${p(a0)}A${f(r)} ${f(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${p(a1)}`
}
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
// keep only the gradients the drawing uses
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a raised round-capped bar along a centre line: contact shade, wall, face, lit ridge
const bar = (d, c, w, cls = 'wm-k', dy = 0.6) => [S(mv(d, 0.15, dy + 0.25), SH, w + 0.2, 0.14, cls), S(mv(d, 0, dy), c, w, 1, cls), S(mv(d, 0, dy), SH, w, 0.34, cls), S(d, c, w, 1, cls), S(mv(d, -0.1, -w * 0.2), SN, w * 0.24, 0.5, 'wm-shine')]
// the family calendar: a white page with a wall, a coloured header band, two dark binder rings
const CAL = (HEAD, PAGE) => {
  const B = rr(3, 4.6, 18, 15.6, 2.5), T = rr(3, 4.6, 18, 4.2, [2.5, 2.5, 0, 0]), RING = v('ink', '#3A404C')
  return [...ground(12, 21.6, 9.8, 1.1),
    F(mv(B, 0.2, 0.9), PAGE), F(mv(B, 0.2, 0.9), SH, 0.36), F(B, PAGE), F(B, url(0)),
    F(T, HEAD), F(T, url(0)),
    S('M4 7.4C3.8 5.6 4.9 5 6.3 5H12', SN, 0.6, 0.6, 'wm-shine'),
    S('M3.4 8.8H20.6', SH, 0.5, 0.25), S('M3.5 10V18', SN, 0.5, 0.4, 'wm-shine'),
    F(rr(6.4, 2.4, 2, 4.6, 1) + rr(15.6, 2.4, 2, 4.6, 1), SH, 0.45),
    ...[6.2, 15.4].flatMap(x => [F(rr(x, 2.4, 2, 4.6, 1), RING), F(rr(x, 2.4, 2, 4.6, 1), url(0))]),
    S('M7.05 3.5V5.6M16.25 3.5V5.6', SN, 0.4, 0.5, 'wm-shine')]
}
export default function render() { const C = v('c1', '#2EA66B'); return done([GRADS(), ...CAL(C, v('tint', '#F4F6F9')), ...bar('M8.3 14.5L11 17L16 11.9', C, 2.5, 'wm-a')]) }
