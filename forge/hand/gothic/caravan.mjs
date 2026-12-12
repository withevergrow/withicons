// forge/hand/gothic/caravan.mjs: a touring caravan in the car's colours: a rounded ruby glass trailer in a stone
// frame with a sapphire window, a stone door with a little pane, a gold rose wheel and a stone hitch tongue with a gilt ball.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

export default function render() {
  const shell = g.path('M5.4 4.4 H15.4 C17.6 4.4 19 6 19 8.2 V16.4 C19 17 18.6 17.4 18 17.4 H3.4 C2.8 17.4 2.4 17 2.4 16.4 V7.4 C2.4 5.7 3.7 4.4 5.4 4.4 Z')
  return paint([
    g.stone(g.seg(18.6, 16, 21.6, 16, 1.2), { thin: true }),
    g.gilt(g.circle(21.8, 15.4, 0.9), { thin: true, outline: 0.3, glint: false }),
    ...g.pane(shell, 'c1', { frame: 1.2, tracery: [[[2, 13.2], [12, 13.2]]] }),
    g.glass(g.rr(4.6, 7, 9.8, 11, 0.8), 'c2', { outline: 0.4, tracery: [[[7.2, 6.8], [7.2, 11.2]]], glint: false }),
    g.stone(g.rr(12.2, 7, 16.4, 17.4, 0.8), { thin: true }),
    g.glass(g.rr(13.2, 8.2, 15.4, 11.2, 0.6), 'c2', { outline: 0.3, glint: false }),
    g.gilt(g.circle(15.6, 13.4, 0.45), { thin: true, outline: 0.2, glint: false }),
    ...g.rose(7.6, 17.6, 2.8, 'c3', { n: 6, frame: 0.9, plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
