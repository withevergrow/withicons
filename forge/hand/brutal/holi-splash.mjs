// forge/hand/brutal/holi-splash.mjs — a burst of pink colour with rounded splashes and loose yellow and blue drops.
import { P, C, sm, draw } from '../../styles/_brutal-hand-3.mjs'

// peaks (angle, reach) with valleys halfway between them: a paint splat, not a star
const peaks = [[-88, 9.6], [-48, 7.2], [-12, 9.8], [30, 7.4], [66, 9.4], [108, 7.2], [150, 9.8], [190, 7.4], [228, 9.6]]
const pt = (a, r) => [11.4 + r * Math.cos(a * Math.PI / 180), 12 + r * Math.sin(a * Math.PI / 180)]
const blob = sm(peaks.flatMap(([a, r], i) => { const b = i + 1 < peaks.length ? peaks[i + 1][0] : 272; return [pt(a - 7, r - 0.5), pt(a, r), pt(a + 7, r - 0.5), pt((a + b) / 2, 5.4)] }))
export default () => draw('PYBW', [
  { s: blob, c: 'P' },
  { t: P('M8.2 11.6C8.4 9.8 9.4 8.8 11.2 8.6'), w: 1.2, c: 'W', bare: true },
  { s: C(19.6, 4.6, 2), c: 'Y', g: 'a' }, { s: C(20.4, 18.4, 1.9), c: 'B', g: 'a' }, { s: C(3.2, 20.2, 1.7), c: 'Y', g: 'a' },
], { w: 1.35 })
