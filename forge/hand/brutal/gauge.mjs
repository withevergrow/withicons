// forge/hand/brutal/gauge.mjs — a dial with green, yellow and red zones and a needle past the middle
import { P, C, I, draw, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('W', 'M2.4 14.2A9.6 9.6 0 0 1 21.6 14.2V17.4A1.8 1.8 0 0 1 19.8 19.2H4.2A1.8 1.8 0 0 1 2.4 17.4Z', { w: 1.55, in: [
      C('G', 'M2.4 14.2A9.6 9.6 0 0 1 7.2 5.89L9.1 9.18A5.8 5.8 0 0 0 6.2 14.2Z'), C('Y', 'M7.2 5.89A9.6 9.6 0 0 1 16.8 5.89L14.9 9.18A5.8 5.8 0 0 0 9.1 9.18Z'), C('R', 'M16.8 5.89A9.6 9.6 0 0 1 21.6 14.2H17.8A5.8 5.8 0 0 0 14.9 9.18Z'),
      I('M2.4 14.2H6.2A5.8 5.8 0 0 1 17.8 14.2H21.6M7.2 5.89L9.1 9.18M16.8 5.89L14.9 9.18', { w: 1 })] }),
    I('M12 14.6L15.4 9.4', { w: 1.8, cls: 'wm-a' }), P('B', ell(12, 14.6, 1.7), { w: 1.2, inner: true }),
  ], { order: 'WRGYB' })
}
