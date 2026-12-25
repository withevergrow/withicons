// forge/hand/brutal/chart-line.mjs — a pink trend line with round points over steel axes
import { P, T, draw, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    T('K', 'M3.4 3V18.8A1.8 1.8 0 0 0 5.2 20.6H21', { t: 3.3 }),
    T('P', 'M7.6 14.4L11.6 9.4L15.4 12.6L20.4 5.6', { t: 3.2, cls: 'wm-a' }),
    P('Y', ell(11.6, 9.4, 1.8), { w: 1.2, cls: 'wm-a' }), P('Y', ell(15.4, 12.8, 1.8), { w: 1.2, cls: 'wm-a' }), P('Y', ell(20.2, 5.4, 1.8), { w: 1.2, cls: 'wm-a' }),
  ], { order: 'PKY' })
}
