// forge/hand/coquette/octopus.mjs — a round blush octopus head with two ink eyes, four short rose tentacles curling out at the ends with cream suckers, and a small bow on the side of the head; replaces a dome with a centred bow and gold legs that read as a jellyfish.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const HEAD = 'M12 2.8 C16 2.8 18.6 5.8 18.6 9.6 C18.6 12.6 17.2 14.6 12 14.6 C6.8 14.6 5.4 12.6 5.4 9.6 C5.4 5.8 8 2.8 12 2.8 Z'
const ARMS = [
  'M7.4 13 C5.8 15.2 3.4 15.4 3.2 17.8 C3 19.8 5.4 20.4 6.2 18.8',
  'M10 14 C9.8 16.6 8.4 18.2 9 20 C9.6 21.6 11.6 21.2 11.2 19.8',
  'M14 14 C14.2 16.6 15.6 18.2 15 20 C14.4 21.6 12.4 21.2 12.8 19.8',
  'M16.6 13 C18.2 15.2 20.6 15.4 20.8 17.8 C21 19.8 18.6 20.4 17.8 18.8',
]
const SUCKERS = [[4.4, 16.6], [3.9, 18.6], [8.8, 17.8], [15.2, 17.8], [19.6, 16.6], [20.1, 18.6]]

export default function render() {
  return paint([[
    k.rose(k.tube(ARMS.join(' '), 2.3), { plate: 'A' }),
    k.fill(k.union(SUCKERS.map(([x, y]) => k.disc(x, y, 0.42))), 'c4', { plate: 'A' }),
    k.body(k.path(HEAD)),
    k.fill(k.union(k.ellipse(9.6, 9.8, 0.95, 1.3), k.ellipse(14.4, 9.8, 0.95, 1.3)), 'ink'),
    k.fill(k.union(k.disc(9.9, 9.3, 0.3), k.disc(14.7, 9.3, 0.3)), 'shine'),
    k.bow(17.4, 4.4, 0.48, 25),
  ]].flat(Infinity).filter(Boolean))
}
