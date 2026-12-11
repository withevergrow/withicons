// forge/hand/solid/shankh.mjs — solid shankh lying on its side: a round whorled end on the right with a spiral knocked out, a body tapering to a pointed tip on the left with two ridge cuts, and a lip flaring out below.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { normalize, unionSets, differenceSets, roundStrokeSet } from '../../kernel/bool.mjs'
const pts = d => parsePath(d, 0.15)[0].pts
export default function render() {
  const shell = normalize(pts('M1.75 14.25C4.5 12 8 6.75 13 5.25C17.5 3.75 21.75 6.5 21.75 11C21.75 15 18.75 17.5 15.5 17.5C13 17.5 11.5 18.25 10 19.75C8.5 21.25 6 20.5 5.75 18.25C5.6 16.75 4 15.75 1.75 14.25Z'))
  const spiral = []
  for (let i = 0; i <= 60; i++) {
    const t = i / 60, a = -Math.PI / 2 + t * 2.5 * Math.PI, rr = 1 + 3.1 * t
    spiral.push([15.75 + rr * Math.cos(a), 11.25 + rr * Math.sin(a)])
  }
  const cuts = unionSets([
    roundStrokeSet(spiral, 1.25),
    roundStrokeSet(pts('M7.25 10.5Q6.5 12.75 7.5 15.25'), 1.25),
    roundStrokeSet(pts('M10.25 8.25Q9.25 11.5 10.5 15.25'), 1.25),
  ])
  return [['path', { d: setD(differenceSets(shell, cuts)), 'fill-rule': 'evenodd', class: 'wm-k' }]]
}
