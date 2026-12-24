// forge/hand/brutal/lotus.mjs — an open lotus: eight pink petals in two tones over a green pad.
import { P, rot, E, draw } from '../../styles/_brutal-hand-3.mjs'

const petal = (w, h) => P(`M12 19C${12 - w} 16 ${12 - w} ${19 - h * 0.55} 12 ${19 - h}C${12 + w} ${19 - h * 0.55} ${12 + w} 16 12 19Z`)
const at = (a, w, h, c) => ({ s: rot(petal(w, h), a, 12, 19), c })
export default () => draw('PLGY', [
  { s: E(12, 19.4, 9.6, 2.4), c: 'G' },
  at(-28, 4.4, 15.6, 'P'), at(28, 4.4, 15.6, 'P'),
  at(-72, 4, 11, 'P'), at(72, 4, 11, 'P'),
  at(0, 5, 16.6, 'L'),
  at(-48, 4.4, 12.6, 'L'), at(48, 4.4, 12.6, 'L'),
  at(-20, 3.8, 9.6, 'P'), at(20, 3.8, 9.6, 'P'),
], { w: 1.2, hex: { L: '#FFB3D1' } })
