// forge/hand/soft3d/thumbs-down.mjs: a real thumbs-down hand: the thumbs-up hand turned over, lit from the same side, a red sleeve cuff.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, setOf } from '../../kernel/bool.mjs'
const N = 'thumbs-down'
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
const toSet = s => typeof s === 'string' ? setOf(parsePath(s, 0.08).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.012)
// a tapered limb: round joints [x, y, r] joined by their common tangents
const limb = (...js) => {
  const hull = ([ax, ay, ar], [bx, by, br]) => {
    const L = Math.hypot(bx - ax, by - ay), t = Math.atan2(by - ay, bx - ax), k = Math.acos((ar - br) / L), pts = [], n = 40
    for (let i = 0; i <= n; i++) { const a = t + k + (2 * Math.PI - 2 * k) * i / n; pts.push([ax + ar * Math.cos(a), ay + ar * Math.sin(a)]) }
    for (let i = 0; i <= n; i++) { const a = t - k + 2 * k * i / n; pts.push([bx + br * Math.cos(a), by + br * Math.sin(a)]) }
    return setOf([pts])
  }
  return unionSets(js.slice(1).map((j, i) => hull(js[i], j)))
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
// a soft solid: its thickness (a shaded copy dropped below), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0, dy = 0.75, g = 0, cls = 'wm-k', rim = 0.28, dark = 0.34 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
// a fist with the thumb out: four curled fingers stacked at the right, a sleeve cuff at the left; up = 1 thumb up, -1 thumb down
const THUMB = up => {
  const Y = y => up > 0 ? y : 24 - y, SKIN = v('c4', '#F2C29B'), DEEP = v('c3', '#C98563'), CUFF = v('c1', '#3D7EE0')
  const FI = [[9.7, 19.6], [12.3, 20.3], [14.9, 19.9], [17.5, 18.8]], box = (x, y, w, h, r) => rr(x, up > 0 ? y : 24 - y - h, w, h, r)
  const HAND = U(box(5.6, 10.4, 10, 9.8, 2.6), limb([9, Y(13.4), 3.2], [11.2, Y(8.6), 2.2], [11.7, Y(4.4), 1.75]), ...FI.map(([y, x]) => box(10, y, x - 10, 2.75, 1.37)))
  return [
    ...solid(HAND, SKIN, { dy: 0.7 }),
    // creases between the fingers, their curled tips and the thumb root
    S(FI.slice(1).map(([y, x]) => `M13.4 ${f(Y(y + 0.07))}H${f(x - 1.1)}`).join(''), DEEP, 0.5, 0.85),
    S(`M13.4 ${f(Y(9.6))}C13 ${f(Y(11.6))} 11.6 ${f(Y(12.6))} 10 ${f(Y(13))}`, DEEP, 0.5, 0.7),
    S(FI.map(([y, x]) => `M${f(x - 3.6)} ${f(Y(y + 1.37) - 0.6)}H${f(x - 1.4)}`).join(''), SN, 0.5, 0.6, 'wm-shine'),
    S(up > 0 ? 'M10.9 4.2C10.6 6.2 10 8 8.9 9.8' : 'M10.9 19.8C10.6 17.8 10 16 8.9 14.2', SN, 0.6, 0.6, 'wm-shine'),
    ...solid(box(2.6, 9.8, 4.4, 10.8, 1.4), CUFF, { cls: 'wm-a', g: 1 }),
    S(`M3.7 ${up > 0 ? '11.2V18.6' : '5V12.6'}`, SN, 0.55, 0.55, 'wm-shine'),
  ]
}
export default function render() { return done([GRADS(), ...ground(12, 22.2, 7, 0.8), ...THUMB(-1)]) }
