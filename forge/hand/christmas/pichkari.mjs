// forge/hand/christmas/pichkari.mjs — a big brass-and-cranberry pichkari (syringe water gun) on the diagonal: a T plunger
// handle at the lower left, a cream rod, a fat cranberry barrel with gold bands, a gold nozzle at the upper
// right and a burst of pine, gold and cranberry colour drops (they flicker) and a gold sparkle. Fills the frame; replaces a small light sprig.
import { C, num } from '../../styles/_christmas-core.mjs'

const N = 'pichkari'
const id = k => `wg-christmas-${N}-${k}`, url = k => `url(#${id(k)})`
const st = (o, c, op) => ['stop', op === undefined ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const INK = { stroke: C.ink, 'stroke-width': 0.6, 'stroke-linejoin': 'round' }
const P = (a, b) => `${num(a)} ${num(b)}`
const poly = pts => 'M' + pts.map(([x, y]) => P(x, y)).join('L') + 'Z'
const sparkle = (x, y, r) => { const q = r * 0.22; return `M${P(x, y - r)}Q${P(x + q, y - q)} ${P(x + r, y)}Q${P(x + q, y + q)} ${P(x, y + r)}Q${P(x - q, y + q)} ${P(x - r, y)}Q${P(x - q, y - q)} ${P(x, y - r)}z` }

// local frame: u runs along the gun from the handle (lower left) to the nozzle (upper right), v across it
const O = [2.5, 21.5], K = Math.SQRT1_2
const W = (u, v) => [O[0] + (u + v) * K, O[1] + (v - u) * K]
// a rounded rectangle in the local frame, u0..u1 by v0..v1
function rr(u0, u1, v0, v1, r) {
  const pts = [], arc = (cu, cv, a0) => { for (let k = 0; k <= 6; k++) { const a = a0 + k / 6 * Math.PI / 2; pts.push(W(cu + r * Math.cos(a), cv + r * Math.sin(a))) } }
  arc(u1 - r, v1 - r, 0); arc(u0 + r, v1 - r, Math.PI / 2); arc(u0 + r, v0 + r, Math.PI); arc(u1 - r, v0 + r, Math.PI * 1.5)
  return poly(pts)
}
// a colour drop: round end at c, tail pointing back along -dir
function drop(cx, cy, r, dx, dy) {
  const L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, d = r * 1.7, th = Math.acos(r / d)
  const tail = [cx - ux * d, cy - uy * d], rot = (a) => [cx + r * (-ux * Math.cos(a) + uy * Math.sin(a)), cy + r * (-uy * Math.cos(a) - ux * Math.sin(a))]
  const p1 = rot(th), p2 = rot(-th)
  return `M${P(...tail)}L${P(...p1)}A${num(r)} ${num(r)} 0 1 1 ${P(...p2)}Z`
}

export default function render() {
  const HANDLE = rr(0, 1.7, -3.4, 3.4, 0.75)
  const ROD = rr(1.5, 5, -0.85, 0.85, 0.3)
  const BARREL = rr(4.8, 14.8, -3.5, 3.5, 1.2)
  const BANDS = rr(5.7, 6.8, -3.5, 3.5, 0.2) + rr(12.8, 13.9, -3.5, 3.5, 0.2)
  const NOZ = poly([W(14.6, -2.1), W(17.2, -0.8), W(18.8, -0.6), W(18.8, 0.6), W(17.2, 0.8), W(14.6, 2.1)])
  const dir = [K, -K]
  const DROPS = [
    [drop(19.7, 4.7, 1.35, ...dir), C.c3],
    [drop(21.7, 8.6, 1.05, 1, -0.25), C.c1],
    [drop(21.6, 1.9, 0.9, 0.5, -1), C.c2],
    [drop(17.4, 2.4, 0.75, 0.1, -1), C.c1],
  ]
  return [
    ['defs', {}, [
      ['linearGradient', { id: id(0), x1: 3, y1: 4, x2: 14, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, C.shine, 0.34), st(0.42, C.shine, 0), st(0.58, C.shadow, 0), st(1, C.shadow, 0.42)]],
    ]],
    ['path', { d: ROD, fill: C.c4, ...INK, class: 'wm-k' }],
    ['path', { d: HANDLE, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: NOZ, fill: C.c3, ...INK, class: 'wm-k' }],
    ['path', { d: BARREL, fill: C.c1, ...INK, 'stroke-width': 0.7, class: 'wm-k' }],
    ['path', { d: BANDS, fill: C.c3, ...INK, 'stroke-width': 0.45, class: 'wm-k' }],
    ['path', { d: BARREL + HANDLE + NOZ, fill: url(0), class: 'wm-shine' }],
    ['path', { d: 'M' + P(...W(7.8, -2.3)) + 'L' + P(...W(11.6, -2.3)), stroke: C.shine, 'stroke-opacity': 0.6, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ...DROPS.map(([d, c]) => ['path', { d, fill: c, ...INK, 'stroke-width': 0.5, class: 'wm-s' }]),
    ['path', { d: DROPS.map(([d]) => d).join(''), fill: url(0), class: 'wm-s' }],
    ['path', { d: sparkle(19.2, 18.4, 1.5), fill: C.accent, stroke: C.ink, 'stroke-width': 0.28, 'stroke-linejoin': 'round', class: 'wm-deco' }],
  ]
}
