// forge/hand/kawaii/plumbob.mjs: a tall green floating crystal (taller upper pyramid, pointed both ends) seen slightly
// turned: lime lit left facets, deep green shadow facet, centre ridge and girdle in fine ink, chubby kawaii outline.
import { sparkleD } from '../../styles/_kawaii-face.mjs'
const MID = 'var(--with-kawaii-fill-4, #3CC84E)'
const LIGHT = 'var(--with-kawaii-fill-3, #B8F04A)'
const DEEP = 'var(--with-kawaii-fill-5, #178A35)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const SPARK = 'var(--with-kawaii-sparkle, #FFB627)'

// T top, L left girdle, F front girdle vertex (turned right of centre), R right girdle, B bottom
const T = '12 1.5', L = '6.6 13.6', F = '13.1 14.6', R = '17.4 13.4', B = '12 22.5'
const UL = `M${T}L${L}L${F}Z`, UR = `M${T}L${F}L${R}Z`, LL = `M${L}L${B}L${F}Z`, LR = `M${F}L${B}L${R}Z`

export default function render() {
  return [
    ['path', { d: UR + LL, fill: MID, 'fill-opacity': 0.92, stroke: 'none' }],
    ['path', { d: UL, fill: LIGHT, 'fill-opacity': 0.95, stroke: 'none' }],
    ['path', { d: LR, fill: DEEP, 'fill-opacity': 0.92, stroke: 'none' }],
    ['path', { d: 'M11.2 4.6L8.6 11.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: `M${T}L${F}L${B}M${L}L${F}L${R}`, 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: `M${T}L${R}L${B}L${L}Z`, 'stroke-width': 1.75, class: 'wm-k' }],
    ['path', { d: sparkleD(19.4, 5.2, 1.9) + sparkleD(4.6, 18.4, 1.2), fill: SPARK, stroke: 'none', class: 'wm-deco' }],
  ]
}
