// forge/hand/bauhaus/jalebi.mjs — jalebi: one orange syrup coil wound in two full turns, with a short tail, a cream
// shine on its outer turn and a red syrup drop; replaces a blue disc with a curl that read as a snail shell.
import { stroke, arc, circle } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const coil = stroke('M11.75 12.5A2 2 0 0 1 15.75 12.5A4 4 0 0 1 7.75 12.5A6 6 0 0 1 19.75 12.5A8 8 0 0 1 3.75 12.5C3.75 8.5 5.5 5.5 8.5 4.5', 2.5)
  return [
    ...tag('wm-k', [
      ['c4', coil],
      ['tint', arc(11.75, 12.5, 8, 200, 235, 1)],
    ]),
    ...tag('wm-deco', [['c1', circle(19.25, 4.75, 1.5)]]),
  ]
}
