// forge/hand/brutal/podcast.mjs — a broadcast disc with one ring of sound around a speaker.
import { P, C, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('VWY', [
  { s: C(12, 11.8, 9.8), c: 'V' },
  { t: P('M7.9 16.2A6 6 0 1 1 16.1 16.2'), w: 3.5, c: 'W', o: 1.05, g: 'a', flat: true },
  { s: P('M8.9 15.6Q8.9 13.9 10.6 13.9H13.4Q15.1 13.9 15.1 15.6L14.2 20.8Q14 22.1 12.8 22.1H11.2Q10 22.1 9.8 20.8Z'), c: 'Y', g: 's', flat: true },
  { s: C(12, 10.7, 2.2), c: 'Y', g: 's', flat: true },
], { w: 1.3 })
