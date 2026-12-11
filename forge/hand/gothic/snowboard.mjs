// forge/hand/gothic/snowboard.mjs: a snowboard from above on the diagonal: a ruby glass deck with a waisted sidecut and
// wide rounded nose and tail in a stone rim, two iron bindings with gilt straps (A) across it.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const A = -45 * Math.PI / 180, C = Math.cos(A), S = Math.sin(A)
const T = ([u, v]) => [+(12 + u * C - v * S).toFixed(2), +(12 + u * S + v * C).toFixed(2)]
const loc = pts => g.poly(pts.map(T))

function deck() {
  const L = 7.6, hw = u => 2.6 + 0.6 * (u / L) ** 2, R = hw(L), top = [], bot = []
  for (let k = 0; k <= 20; k++) { const u = -L + 2 * L * k / 20; top.push([u, -hw(u)]); bot.push([u, hw(u)]) }
  const capR = [], capL = []
  for (let k = 1; k < 16; k++) { const t = -Math.PI / 2 + Math.PI * k / 16; capR.push([L + Math.cos(t) * R * 0.9, Math.sin(t) * R]); capL.push([-L - Math.cos(t) * R * 0.9, -Math.sin(t) * R]) }
  return [...top, ...capR, ...bot.reverse(), ...capL]
}
const box = (u0, u1, v0, v1) => loc([[u0, v0], [u1, v0], [u1, v1], [u0, v1]])

export default function render() {
  return paint([
    ...g.pane(loc(deck()), 'c1', { frame: 1, tracery: 'none', glass: { glow: 0.3 } }),
    g.iron(g.union(box(-5.6, -2.4, -2.2, 2.2), box(2.4, 5.6, -2.2, 2.2)), { plate: 'A', outline: 0.35 }),
    g.gilt(g.union(box(-5.1, -4.2, -2.9, 2.9), box(-3.4, -2.5, -2.9, 2.9), box(3.0, 3.9, -2.9, 2.9), box(4.7, 5.6, -2.9, 2.9)), { plate: 'A', thin: true, outline: 0.3, glint: false }),
  ].flat(Infinity).filter(Boolean))
}
