// forge/hand/coquette/avatar-person-wheelchair.mjs — a seated person in the avatars' satin: a skin head with a hair
// cap, a cream-clothed torso and leg, one large red wheel and a footrest; replaces the dark thin figure.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { recolor } from '../../styles/_coquette-people.mjs'

export default function render(icon) {
  const head = k.disc(10, 4.6, 2.6)
  return recolor(paint([[
    { f: k.ring(9.4, 15.6, 5.2, 1.9), mat: 'bowp', plate: 'A', ow: 0.5 },
    { f: k.tube('M10 9.4 V13.6 H15 L17.2 18.2', 3), mat: 'cloth', plate: 'A', ow: 0.6 },
    { f: k.tube('M10.4 10.8 L13.4 11.6', 1.9), mat: 'cloth', plate: 'A', ow: 0.55 },
    { f: k.pill(15.6, 18.6, 20.6, 20.2), mat: 'bowp', plate: 'A', ow: 0.45 },
    { f: head, mat: 'skin', plate: 'K', ow: 0.6 },
    { f: k.cut(k.inter(k.grow(head, 0.25), k.rect(0, 0, 24, 5.4)), k.ellipse(10.9, 6.3, 2.5, 2.3)), mat: 'hair', plate: 'K', ow: 0.55 },
  ]].flat(Infinity).filter(Boolean), { cast: 'ink' }), icon)
}
