// forge/hand/brutal/square-split-horizontal.mjs — a square cut into two halves by a divider
import { art, P, T } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.5, [
  P('T', 'M9.6 4 H5 Q2.8 4 2.8 6.2 V17.8 Q2.8 20 5 20 H9.6 Z'),
  P('P', 'M14.4 4 H19 Q21.2 4 21.2 6.2 V17.8 Q21.2 20 19 20 H14.4 Z'),
  T('B', 'M12 2.8 V21.2', 2.7),
], 'TPB')
