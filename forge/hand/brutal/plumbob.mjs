// forge/hand/brutal/plumbob.mjs — the green faceted crystal, lit from the upper left
import { art, pg, P } from '../../styles/_brutal-hand-5.mjs'

export default () => art(1.35, [
  P('G', pg('12,1.6 19,10 12,22.2 5,10', 0.4)),
  P('A', 'M12 1.6 L9.3 11.4 L5 10 Z', { in: 1, w: 1 }),
  P('D', 'M12 1.6 L15.4 11.2 L19 10 Z', { in: 1, w: 1 }),
  P('G', 'M5 10 L9.3 11.4 L12 22.2 Z', { in: 1, w: 1 }),
  P('D', 'M9.3 11.4 L15.4 11.2 L12 22.2 Z', { in: 1, w: 1 }),
], 'GAD')
