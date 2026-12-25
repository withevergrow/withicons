// forge/hand/brutal/christmas-tree.mjs — a three-tier fir with baubles, a brown trunk and a gold star.
import { P, C, R, star, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('GYNRB', [
  { s: R(9.8, 18, 4.4, 4.2, 0.8), c: 'N' },
  { s: P('M12 9L21.4 18.4C21.8 19 21.4 19.6 20.8 19.6H3.2C2.6 19.6 2.2 19 2.6 18.4Z'), c: 'G' },
  { s: P('M12 6L19 13.6C19.4 14.2 19 14.8 18.4 14.8H5.6C5 14.8 4.6 14.2 5 13.6Z'), c: 'G' },
  { s: P('M12 4L16.8 8.8C17.2 9.4 16.8 10 16.2 10H7.8C7.2 10 6.8 9.4 7.2 8.8Z'), c: 'G' },
  { s: C(9.6, 12.6, 1.35), c: 'R' }, { s: C(14.6, 17.2, 1.35), c: 'Y' }, { s: C(7.6, 17.4, 1.35), c: 'B' }, { s: C(15, 12.4, 1.35), c: 'B' },
  { s: star(12, 4.9, 3.5, 1.7), c: 'Y', g: 'a' },
], { w: 1.2 })
