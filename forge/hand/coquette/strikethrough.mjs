// forge/hand/coquette/strikethrough.mjs — a blush satin S crossed by a clear ribbon-red strike through its middle,
// with a small bow tied on the strike's end; replaces the pink S whose faint strike read as a heart doodle.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const S = 'M16.4 6.6 C15.5 4.9 13.9 4 12 4 C9.4 4 7.5 5.6 7.5 7.9 C7.5 10.4 9.8 11.3 12 12 C14.4 12.8 16.6 13.7 16.6 16.2 C16.6 18.5 14.6 20 12 20 C9.8 20 8.1 19 7.3 17.3'
export default function render() {
  return paint([[
    k.body(k.tube(S, 2.8)),
    k.satin(k.pill(2.6, 11, 18.4, 13), { plate: 'A', ow: 0.5 }),
    k.bow(19.4, 12, 0.46, 0, { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
