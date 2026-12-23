// forge/hand/soft3d/heart-balloon.mjs — a soft3d heart balloon: a full, round foil heart with a big glossy highlight
// and a soft rim light, a small tied knot under its point and a curly string trailing down. Replaces the thin tilted
// heart with a heavy dark knot. Roles (heart-balloon palettes): balloon c1, knot c4, string c3. Motion: the balloon
// and knot wm-k (floats, sways from the string end), the string wm-a.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { unionSets, differenceSets, setOf, roundStrokeSet } from '../../kernel/bool.mjs'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z` }
// region sets: union of closed paths / round tubes along a centreline
const toSet = s => typeof s === 'string' ? setOf(parsePath(s).map(p => p.pts)) : s
const U = (...ss) => setD(unionSets(ss.map(toSet)), 0.05)
const MINUS = (a, ...b) => setD(differenceSets(unionSets([toSet(a)]), unionSets(b.map(toSet))), 0.05)
const tubeSet = (d, w) => roundStrokeSet(parsePath(d)[0].pts, w)
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a soft solid: its thickness (a shaded copy dropped to the lower right), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0.3, dy = 0.6, g = 0, cls = 'wm-k', rim = 0.28, dark = 0.34 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
// a round tube: contact shade, body, dark lower core, lit ridge
const tube = (d, c, w, cls = 'wm-k', shine = 0.6) => [S(mv(d, 0.25, 0.4), SH, w + 0.2, 0.2, cls), S(d, c, w, 1, cls), S(mv(d, 0.18, 0.28), SH, w * 0.42, 0.22, cls), S(mv(d, -0.16, -0.26), SN, w * 0.26, shine, 'wm-shine')]
const N = 'heart-balloon'
const RED = v('c1', '#E5243F'), KNOT = v('c4', '#B3162F'), STR = v('c3', '#9AA1AC')
const HEART = 'M12 15.6C11.6 15.6 11.1 15.3 10.6 15C6.6 12.6 3.4 9.7 3.4 6.4C3.4 3.7 5.4 1.8 7.9 1.8C9.7 1.8 11.2 2.8 12 4.2' +
  'C12.8 2.8 14.3 1.8 16.1 1.8C18.6 1.8 20.6 3.7 20.6 6.4C20.6 9.7 17.4 12.6 13.4 15C12.9 15.3 12.4 15.6 12 15.6Z'
const KN = 'M12 15.4C12.5 15.4 13.4 16.6 13.3 17C13.2 17.3 10.8 17.3 10.7 17C10.6 16.6 11.5 15.4 12 15.4Z'
export default function render() {
  const n = [GRADS(), ...ground(12.4, 22.3, 4.2, 0.6)]
  // the curly string first, so the knot sits on top of it
  const STRING = 'M12 17.1C11 18 11.2 19 12.3 19.1C13.5 19.2 13.6 20.2 12.6 20.6C11.8 21 12.1 21.8 12.75 22'
  n.push(S(mv(STRING, 0.15, 0.25), SH, 0.75, 0.18, 'wm-a'), S(STRING, STR, 0.6, 1, 'wm-a'))
  n.push(...solid(HEART, RED, { dx: 0.3, dy: 0.55, rim: 0.2 }))
  // inner rim light along the right lobe and the bottom, and the big glossy highlight on the left lobe
  n.push(S('M17.6 3.4C19 4.2 19.6 5.6 19.4 7.2C19 9.4 17 11.4 14.4 13.1', SN, 0.5, 0.35, 'wm-shine'))
  n.push(F('M5.6 6.6C5.3 5 6.2 3.6 7.6 3.3C8.4 3.2 8.8 3.8 8.4 4.3C7.6 4.9 6.9 5.8 6.7 6.9C6.5 7.6 5.8 7.5 5.6 6.6Z', SN, 0.85, 'wm-shine'))
  n.push(F(ell(7.1, 8.4, 0.55), SN, 0.7, 'wm-shine'))
  n.push(...solid(KN, KNOT, { dx: 0.15, dy: 0.3, g: 1, rim: 0.2 }))
  return done(n)
}
