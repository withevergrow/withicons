// forge/hand/gothic/tornado.mjs — a solid stone funnel, wide at the top and twisting to a narrow tip, ringed by gilt
// swirl bands (the swaying part), so it has a body and a silhouette instead of loose strokes.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const BODY = 'M2.4 4.4 C2.4 2.6 21.6 2.6 21.6 4.4 C21.6 6.8 18.4 8.4 16.8 10.4 C15.4 12.2 15.8 14.2 14.4 16.2 C13.4 17.8 12.2 19.2 12.8 21.6 C10.4 20.4 10 18.2 10.6 16.2 C11.2 14.2 9.8 12.6 8.2 11 C6 8.8 2.4 6.8 2.4 4.4 Z'

export default function render() {
  const B = g.path(BODY)
  const bands = g.inter(g.stroke([
    'M2.6 5.2 Q12 8.6 21.4 5.2',
    'M6 9.6 Q12 12.2 17.6 9.6',
    'M9.4 14.2 Q12.6 15.8 15.8 13.6',
    'M10.6 18.4 Q12.4 19.4 13.8 17.8',
  ].join(' '), 1.5), g.grow(B, 0.5))
  return paint([
    g.stone(B, { ticks: [] }),
    g.gilt(bands, { plate: 'A', thin: true }),
  ].flat(Infinity).filter(Boolean))
}
