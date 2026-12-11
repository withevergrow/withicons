// forge/hand/kawaii/surfboard.mjs: a wide peach surfboard at 45 degrees (pointed nose up-right, round tail down-left)
// with a pink nose band, a centre stringer (wm-a), a little fin at the tail and a white shine; fill is ~5u wide.
import { intersectSets, normalize } from '../../kernel/bool.mjs'
import { parsePath, setD } from '../../kernel/geom.mjs'
const BOARD = 'var(--with-kawaii-fill-2, #FF9A66)'
const BAND = 'var(--with-kawaii-fill-1, #FF6FA5)'
const FIN = 'var(--with-kawaii-fill-5, #5AB4FF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const WAVE = 'var(--with-kawaii-fill-5, #5AB4FF)'
const r2 = n => Math.round(n * 100) / 100
// local (u along the board, v across) -> grid, board axis pointing up-right
const P = (u, v) => `${r2(12 + (u + v) * 0.7071)} ${r2(12 + (v - u) * 0.7071)}`
const BOARD_D = `M${P(-10.6, 0)}C${P(-10.6, -4.3)} ${P(-6, -4.5)} ${P(-0.5, -4.5)}C${P(5, -4.5)} ${P(9.4, -2.6)} ${P(11.6, 0)}C${P(9.4, 2.6)} ${P(5, 4.5)} ${P(-0.5, 4.5)}C${P(-6, 4.5)} ${P(-10.6, 4.3)} ${P(-10.6, 0)}Z`
const FIN_D = `M${P(-9.2, 3.6)}Q${P(-8.6, 6.6)} ${P(-6.6, 6.8)}L${P(-6, 4.3)}`
const STRINGER = `M${P(-9.2, 0)}L${P(9.6, 0)}`

export default function render() {
  const board = normalize(parsePath(BOARD_D)[0].pts)
  const band = intersectSets(board, normalize([[3.6, -5], [5.6, -5], [5.6, 5], [3.6, 5]].map(([u, v]) => [12 + (u + v) * 0.7071, 12 + (v - u) * 0.7071])))
  return [
    ['path', { d: FIN_D + 'Z', fill: FIN, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: BOARD_D, fill: BOARD, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: setD(band, 0.03), fill: BAND, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: `M${P(-7, -2.6)}Q${P(-3, -3.3)} ${P(1, -3.2)}`, stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: FIN_D, 'stroke-width': 1.6, class: 'wm-k' }],
    ['path', { d: BOARD_D, 'stroke-width': 2, class: 'wm-k' }],
    ['path', { d: STRINGER, 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: 'M15.4 21.2Q16.6 19.8 17.8 21.2T20.2 21.2T22.6 21.2', stroke: WAVE, 'stroke-width': 1.3, class: 'wm-deco' }],
  ]
}
