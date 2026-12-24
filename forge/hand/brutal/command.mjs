// forge/hand/brutal/command.mjs — the looped square drawn as one continuous fat tube.
import { P, C, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('K', [
  { t: P('M9 9H15V15H9Z').concat(...[[5.8, 5.8], [18.2, 5.8], [5.8, 18.2], [18.2, 18.2]].map(([x, y]) => C(x, y, 3.2))), w: 3.05, c: 'K' },
], { w: 1 })
