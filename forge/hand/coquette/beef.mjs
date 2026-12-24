// forge/hand/coquette/beef.mjs — a T-bone steak: a cream rim of fat, ruby meat with fine marbling and the cream T of the bone
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const o = k.path('M2.4 10.6 C2.4 5.4 7.4 2.8 13 3 C18.8 3.2 22 6.4 21.8 11 C21.6 14.6 18.8 15.4 17 17.6 C15.4 19.6 14.4 21.4 11.8 21.2 C9 21 9 18 6.8 16.6 C4.4 15 2.4 13.8 2.4 10.6 Z')
  return paint([
    k.cream(o),
    k.satin(k.inset(o, 1.9), { plate: 'K', ow: 0.5 }),
    k.fill(k.union(k.tube('M5.9 12.4 Q7.4 12.4 8.2 14', 0.7), k.tube('M15.4 14.4 Q16.8 14 17.6 12.6', 0.7), k.tube('M16.8 5.9 Q18.6 6.8 18.9 8.4', 0.7)), 'c1'),
    k.cream(k.tube('M7.2 8.7 Q12 7.1 16.8 8.9 M12.2 8 Q12.8 12 11.7 16.4', 2.2), { ow: 0.5 }),
  ].flat(Infinity).filter(Boolean))
}
