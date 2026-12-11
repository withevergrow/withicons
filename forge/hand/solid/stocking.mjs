// forge/hand/solid/stocking.mjs — solid Christmas stocking: a hanging loop on a wide cuff band set apart by a clear gap above an L-shaped leg whose foot ends in a big rounded toe, with the toe patch split off by a curved seam.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { normalize, differenceSets, strokeSet } from '../../kernel/bool.mjs'
export default function render() {
  const leg = normalize(parsePath('M6.5 7.75H14.5V12.25Q14.5 13.25 15.5 13.5L17.5 14Q20.75 14.75 20.75 17.75Q20.75 21.75 16.25 21.5L10 20.75Q6.5 20.25 6.5 16.5Z', 0.15)[0].pts)
  const seams = strokeSet(parsePath('M16.5 12.75Q18 17.5 16 22.5', 0.15)[0].pts, 1.25)
  return [
    ['path', { d: 'M5.5 3.25V2.25Q5.5 1 6.75 1Q8 1 8 2.25V3.25', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M6.75 2.5H14.25Q15.5 2.5 15.5 3.75V5.25Q15.5 6.5 14.25 6.5H6.75Q5.5 6.5 5.5 5.25V3.75Q5.5 2.5 6.75 2.5Z', class: 'wm-k' }],
    ['path', { d: setD(differenceSets(leg, seams)), 'fill-rule': 'evenodd', class: 'wm-k' }],
  ]
}
