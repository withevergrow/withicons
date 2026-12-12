// forge/hand/line/roller-coaster.mjs — one continuous coaster track climbing to a crest, plunging and rising again,
// standing on struts over a ground line, with a wedge-nosed cart riding the crest (was loose stilts under a box).
import { parsePath } from '../../kernel/geom.mjs'
const f = n => Math.round(n * 100) / 100
const TRACK = 'M2 20C5 20 5.5 9 9 9C12.5 9 13 16 16.5 16C19.5 16 20 12.5 22 12.5'
export default function render() {
  const pts = parsePath(TRACK, 0.05)[0].pts
  const yAt = x => pts.reduce((b, p) => (Math.abs(p[0] - x) < Math.abs(b[0] - x) ? p : b))[1]
  const strut = x => `M${x} ${f(yAt(x) + 0.25)}V20`
  return [
    ['path', { d: TRACK, class: 'wm-k' }],
    ['path', { d: `M2 20H22${strut(5.75)}${strut(12.25)}${strut(19.75)}`, class: 'wm-k' }],
    ['path', { d: 'M6.25 9V6.5C6.25 5.75 6.75 5.25 7.5 5.25H10.5L12.5 8.5', class: 'wm-s' }],
  ]
}
