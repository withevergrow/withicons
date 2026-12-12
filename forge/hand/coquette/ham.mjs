// forge/hand/coquette/ham.mjs — a ham leg: a plump blush leg tapering to a cream bone with a knobbed end at the top-right,
// a cream fat-rimmed rose cut face at the big end with a marbling streak, and a small bow tied on the shank.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const leg = k.path('M16.4 7.4 C18 8.8 17.9 11.4 16.9 13.6 C15.4 17.4 11.8 21 7.8 21 C4.6 21 2.6 18.4 3 15 C3.4 11.2 7 8.2 10.8 7 C12.9 6.4 15 6.2 16.4 7.4 Z')
  const bone = k.union(k.seg(14.6, 9.4, 18.8, 5.2, 2.3), k.disc(18.9, 3.6, 1.55), k.disc(20.4, 5.1, 1.55))
  const face = k.ellipse(7.6, 15.9, 3.9, 4.6, 40)
  return paint([
    k.cream(bone, { plate: 'K', ow: 0.5 }),
    k.body(leg),
    k.cream(face, { plate: 'K', ow: 0.5 }),
    k.rose(k.inset(face, 1.1), { plate: 'K', ow: 0 }),
    k.fill(k.tube('M5.8 16.8 Q7.4 15.2 9.2 15.6', 0.9), 'edge'),
    k.bow(16.6, 8.2, 0.46, 45, { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
