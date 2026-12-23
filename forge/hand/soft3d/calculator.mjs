// forge/hand/soft3d/calculator.mjs — a slate pocket calculator straight on: a pale green display with digits, three rows of raised white keys and an orange equals key. Roles: body c1, display c2, keys c3 tinted light, equals c4. Motion: display and keys type (wm-a).
const N = 'calculator'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1E2536')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls) => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, c, w, op = 1, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// run a point function over an absolute M L C Q A Z path (arcs keep their radii)
const map = (d, fn) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => {
  const n = s.trim().split(/[\s,]+/).map(Number), o = [], k = c === 'A' ? 5 : 0
  for (let i = 0; i < n.length; i += k + 2) o.push(...n.slice(i, i + k), ...fn(n[i + k], n[i + k + 1]).map(f))
  return c + o.join(' ')
})
const mv = (d, dx, dy) => map(d, (x, y) => [x + dx, y + dy])
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness to the lower right (colour + shade), the face, its light g, a thin rim
const blk = (d, c, { dx = 0.45, dy = 0.7, g = 0, rim = 0.25, cls, n = 3 } = {}) => {
  const W = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
  return [...(dx || dy ? [F(W, c, 1, cls), F(W, SH, 0.42, cls)] : []), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, SH, 0.35, rim, cls)] : [])]
}
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const BODY = v('c1', '#5D6B85'), LCD = v('c2', '#CFE8B8'), KEY = v('edge', '#F4F6FA'), EQ = v('c4', '#F58A2C'), INK = v('ink', '#2B3344')
const X = [6.5, 10.4, 14.3], Y = [10.4, 13.5, 16.6]
const KEYS = Y.flatMap((y, j) => X.filter((x, i) => i < 2 || j < 1).map(x => rr(x, y, 3.2, 2.3, 0.7))).join(''), BIG = rr(14.3, 13.5, 3.2, 5.4, 0.7)

export default function render() {
  return fin([
    ...ground(12.2, 21.9, 7.8),
    ...blk(rr(4.4, 2.2, 15.2, 18.6, 2.3), BODY, { dx: 0.5, dy: 0.7 }),
    F(rr(6.1, 4, 11.8, 4.8, 0.9), SH, 0.55), F(rr(6.5, 4.4, 11, 4, 0.6), LCD, 1, 'wm-a'), F(rr(6.5, 4.4, 11, 4, 0.6), u(0), 1, 'wm-a'),
    S('M12.2 5.6L13.2 5.6L12.6 7.3M15 5.6L16.1 5.6L16.1 7.3L15 7.3Z', INK, 0.55, 0.9, 'wm-a'),
    F(mv(KEYS, 0.15, 0.55), SH, 0.6, 'wm-a'), F(KEYS, KEY, 1, 'wm-a'),
    F(mv(BIG, 0.15, 0.55), SH, 0.6, 'wm-a'), F(BIG, EQ, 1, 'wm-a'), F(BIG, u(0), 1, 'wm-a'), S('M15.2 15.6L16.6 15.6M15.2 16.9L16.6 16.9', SH, 0.95, 0.5, 'wm-a'), S('M15.2 15.6L16.6 15.6M15.2 16.9L16.6 16.9', SN, 0.55, 1, 'wm-a'),
    S('M6.6 3.05L12.6 3.05', SN, 0.55, 0.75, 'wm-shine'), S('M5.2 5L5.2 16.6', SN, 0.4, 0.4, 'wm-shine'),
  ])
}
