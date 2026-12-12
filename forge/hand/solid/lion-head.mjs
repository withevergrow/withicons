// forge/hand/solid/lion-head.mjs — solid lion head: a ring of twelve scalloped mane lobes, then a clear gap around a round face with two round ears, two eyes, a broad nose and a split muzzle mouth knocked out.
import { circle, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, dilate, roundStrokeSet } from '../../kernel/bool.mjs'

const C = [12, 12.5]
const disc = (x, y, r) => normalize(circle(x, y, r, 0.15))
export default function render() {
  const lobes = []
  for (let i = 0; i < 12; i++) {
    const a = (-45 + i * 30) * Math.PI / 180
    lobes.push(disc(C[0] + 7.5 * Math.cos(a), C[1] + 7.5 * Math.sin(a), 2.4))
  }
  const ear = s => disc(C[0] + s * 3.71, C[1] - 3.71, 1.7)
  const head = unionSets([disc(C[0], C[1], 5.25), ear(-1), ear(1)])
  const mane = differenceSets(unionSets([disc(C[0], C[1], 7.5), ...lobes]), dilate(head, 1.25))
  const nose = normalize([[10.4, 13.4], [13.6, 13.4], [13.75, 13.6], [12.35, 15.1], [11.65, 15.1], [10.25, 13.6]])
  const mouth = unionSets([
    roundStrokeSet([[12, 14.6], [12, 15.6], [11.4, 16.3], [10.5, 16.45]], 1.1),
    roundStrokeSet([[12, 15.6], [12.6, 16.3], [13.5, 16.45]], 1.1),
  ])
  const face = differenceSets(head, unionSets([disc(9.9, 11.4, 0.95), disc(14.1, 11.4, 0.95), dilate(nose, 0.25), mouth]))
  return [
    ['path', { d: setD(mane), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['path', { d: setD(face), 'fill-rule': 'evenodd', class: 'wm-k' }],
  ]
}
