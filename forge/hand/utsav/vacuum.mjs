// utsav vacuum: a canister vacuum cleaner, a marigold canister on a big rani-pink wheel, a ribbed teal hose arching up to a straight wand with a pink grip, ending in a wide floor nozzle.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_utsav-sfield.mjs'
import { C, U, loopsD, discD, num } from '../../styles/_utsav-core.mjs'

const INK = { stroke: C.ink, 'stroke-width': U.INK, 'stroke-linejoin': 'round' }
const r2 = v => Math.round(v * 100) / 100
// the rings of a path set `k` inward (anything thinner than 2 * U.GOLD_MIN dropped)
function inset(d, k) {
  const M = F.region(parsePath(d, 0.1).map(s => s.pts), k + 1.5)
  for (let i = 0; i < M.length; i++) M[i] += k
  return F.trace(F.open(M, U.GOLD_MIN), 0.04, 0.6)
}
// the style's fine gold double line inside a broad shape
function trim(d, cls = 'wm-shine') {
  const g = inset(d, U.GOLD_IN)
  return g.length ? [['path', { d: loopsD(g), fill: 'none', stroke: C.edge, 'stroke-width': U.GOLD_W, 'stroke-linejoin': 'round', class: cls }]] : []
}
const grad = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]
// a two-layer rod: ink under a coloured core
const rod = (d, col, w, cls) => [['path', { d, stroke: C.ink, 'stroke-width': r2(w + 2 * U.INK), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }], ['path', { d, stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]]
const BODY = 'M2.5 17.5V14.25C2.5 11.75 4.25 10.75 6.75 10.75H8.75C10.75 10.75 11.75 12 11.75 14V17.5A1.5 1.5 0 0 1 10.25 19H4A1.5 1.5 0 0 1 2.5 17.5Z'
const HOSE = 'M10.75 12.25C11.75 6.5 13.25 4.25 15.25 5.25'
const WAND = 'M15.25 5.25L18.75 17.5'
const NOZZLE = 'M16 17.25H21A1.25 1.25 0 0 1 22.25 18.5V19.25A1 1 0 0 1 21.25 20.25H15.25A1 1 0 0 1 14.25 19.25V19A1.75 1.75 0 0 1 16 17.25Z'

export default function render(icon) {
  const n = (icon && icon.name) || 'vacuum'
  const g = `wg-utsav-${n}-0`
  return [
    ['defs', {}, [grad(g, 5, 10.5, 9, 19.5)]],
    ...rod(HOSE, C.c4, 1.5, 'wm-a'),
    ['path', { d: 'M11.1 9.9L12.15 10.2M11.75 8.1L12.75 8.55M12.6 6.55L13.45 7.2M13.75 5.4L14.35 6.25', stroke: C.ink, 'stroke-width': 0.4, 'stroke-linecap': 'round', class: 'wm-a' }],
    ...rod(WAND, C.accent, 1.2, 'wm-a'),
    ...rod('M14.9 4.05L15.75 7', C.c3, 1.5, 'wm-a'),
    ['path', { d: NOZZLE, fill: C.c3, ...INK, class: 'wm-a' }],
    ['path', { d: BODY, fill: `url(#${g})`, ...INK, class: 'wm-k' }],
    ...trim(BODY, 'wm-shine'),
    ['circle', { cx: 6, cy: 18.75, r: 2.5, fill: C.c3, ...INK, class: 'wm-k' }],
    ['circle', { cx: 6, cy: 18.75, r: 0.9, fill: C.accent, ...INK, class: 'wm-k' }],
    ['circle', { cx: 10.75, cy: 12.25, r: 0.95, fill: C.c4, ...INK, class: 'wm-k' }],
  ]
}
