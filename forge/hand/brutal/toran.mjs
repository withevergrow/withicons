// forge/hand/brutal/toran.mjs — a door garland: mango leaves and strings of marigolds under an orange band.
import { P, mv, C, R, draw } from '../../styles/_brutal-hand-3.mjs'

const leaf = P('M12 5C8.9 9 8.9 14 12 19.4C15.1 14 15.1 9 12 5Z')
export default () => draw('OGYP', [
  ...[[-7.6, 1], [7.6, 1], [0, 2.4]].flatMap(([x, y]) => [{ s: mv(leaf, x, y), c: 'G' }, { i: mv(P('M12 8V14'), x, y), w: 0.9 }]),
  ...[8.2, 15.8].flatMap(x => [{ s: C(x, 14.6, 1.9), c: 'P' }, { s: C(x, 11.4, 2.1), c: 'Y' }, { s: C(x, 8, 2.3), c: 'O' }]),
  { s: R(1.7, 2.3, 20.6, 4.4, 2), c: 'O' },
  { i: P('M6 4.5h.01M10 4.5h.01M14 4.5h.01M18 4.5h.01'), dot: 0.6 },
], { w: 1.2 })
