// forge/hand/gothic/worm.mjs: a caterpillar-style worm crawling in a clean S: a row of emerald glass bead segments,
// each leaded, rising to a larger round head on the right with a bright eye and a small gilt smile; no dark blobs.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const SEG = [[3.4, 15.2, 1.9], [5.4, 17.4, 2.15], [8.2, 18.4, 2.35], [11, 17.6, 2.45], [13.2, 15.6, 2.5], [15.2, 13, 2.55]]

export default function render() {
  const parts = []
  for (const [x, y, r] of SEG) parts.push(g.glass(g.circle(x, y, r), 'c4', { outline: 0.4, glow: 0.3, glint: false }))
  parts.push(g.glass(g.circle(18.2, 9, 3.7), 'c4', { outline: 0.42, glow: 0.3 }))
  parts.push(g.stone(g.circle(19.3, 7.9, 1.3), { thin: true, outline: 0.32 }))
  parts.push(g.recess(g.circle(19.6, 8.1, 0.62), { outline: 0 }))
  parts.push(g.gilt(g.arc(18.8, 9.4, 2.1, 30, 95, 0.5), { thin: true, outline: 0.22, glint: false }))
  return paint(parts.flat(Infinity).filter(Boolean))
}
