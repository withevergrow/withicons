// forge/hand/coquette/paisley.mjs — a paisley teardrop: a round blush belly sweeping up to a curled tail, an inset cream
// paisley outlined inside with a rose heart, and a row of pearls round the belly; replaces the fat blob.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const OUT = 'M10.6 21.4 C6.6 21.4 3.6 18.4 3.6 14.4 C3.6 10.2 7.2 7.4 11 6.6 C14.4 5.9 16.2 4.6 16.8 2.8 C20.6 4 21 9.6 18.4 14 C16.6 18.4 14 21.4 10.6 21.4 Z'
export default function render() {
  const outer = k.path(OUT)
  return paint([[
    k.body(k.union(outer, k.tube('M16.8 2.8 C15.4 1.8 13.6 2.8 14.4 4.4', 1.8))),
    k.cream(k.path('M10.8 18.2 C8.6 18.2 7.2 16.4 7.2 14.4 C7.2 12 9.4 10.6 11.6 10.2 C13.6 9.8 15 8.8 15.8 7.6 C17 9.6 16.8 11.8 15.6 13.8 C14.6 16.4 13 18.2 10.8 18.2 Z'), { plate: 'A', ow: 0.5 }),
    k.heart(11.4, 14.6, 3.2, -18, { plate: 'A' }),
    k.pearls('M5.4 15.6 C5.8 18.4 8 19.8 10.6 19.8 C13.4 19.8 15.6 18 16.8 15', 0.6),
  ]].flat(Infinity).filter(Boolean))
}
