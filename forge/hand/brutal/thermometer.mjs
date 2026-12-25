// forge/hand/brutal/thermometer.mjs — a glass thermometer with a full red bulb, a tall column and tick marks
import { P, T, C, I, draw, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('W', 'M6 12.8V5.4A3.4 3.4 0 0 1 12.8 5.4V12.8A5.2 5.2 0 1 1 6 12.8Z', { w: 1.55 }),
    P('R', 'M8.2 8A1.2 1.2 0 0 1 10.6 8V13.9A2.9 2.9 0 1 1 8.2 13.9Z', { w: 1, inner: true, cls: 'wm-a' }),
    C('W', ell(8.4, 16.2, 0.6, 0.7)),
    T('R', 'M17 5H20.4', { t: 2.9, cls: 'wm-a' }), T('O', 'M17 9.6H19.4', { t: 2.9, cls: 'wm-a' }), T('T', 'M17 14.2H20.4', { t: 2.9, cls: 'wm-a' }),
  ], { order: 'WR' })
}
