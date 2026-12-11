// forge/hand/gothic/hand-helping.mjs: a carved stone hand held palm-up under a ruby glass heart in a gilt bezel: raised
// thumb on the left, four finger seams running out to the right, a sapphire glass cuff at the wrist.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { cut as sub } from '../../styles/_gothic-prim.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const HAND = 'M5 14.6 H8.2 C8.8 13.4 9.4 12 10.4 11.6 C11.4 11.2 12.2 11.9 11.9 12.9 L11.2 15 H19.8 C20.8 15 21.6 15.8 21.6 16.8 C21.6 17.6 21 18.2 20.2 18.4 C20.8 18.8 21 19.4 20.8 20 C20.6 20.6 20 21 19.4 21 H9.6 C7.6 21 6.4 20.4 5 19.6 Z'
const HEART = 'M15 12.6 C15 12.6 10.2 9.9 10.2 6.6 C10.2 5.1 11.3 4 12.8 4 C13.8 4 14.5 4.5 15 5.4 C15.5 4.5 16.2 4 17.2 4 C18.7 4 19.8 5.1 19.8 6.6 C19.8 9.9 15 12.6 15 12.6 Z'

export default function render() {
  const seams = g.union(g.stroke([[11.4, 18.4], [20.1, 18.4]], 0.5), g.stroke([[9.6, 15.2], [11.2, 16.4]], 0.5))
  return paint([
    g.stone(sub(g.path(HAND), seams)),
    g.glass(g.rr(1.6, 13.8, 5.6, 21.6, 1), 'c2', { outline: 0.42, tracery: [[[1.4, 17.7], [5.8, 17.7]]], glint: false }),
    g.gilt(g.path(HEART), { plate: 'A' }),
    g.glass(g.shrink(g.path(HEART), 0.65), 'c1', { outline: 0.22, glow: 0.3 , plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
