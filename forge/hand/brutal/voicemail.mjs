// forge/hand/brutal/voicemail.mjs — the tape-reel sign as one continuous fat violet tube.
import { P, C, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('V', [
  { t: join(C(6.4, 11.4, 3.9), C(17.6, 11.4, 3.9), P('M6.4 15.3H17.6')), w: 3.9, c: 'V' },
], { w: 1.25, at: [0.96, 0, 0] })
