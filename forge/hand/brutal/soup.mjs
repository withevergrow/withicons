// forge/hand/brutal/soup.mjs — a bowl of soup with noodles, carrot, herbs and a spoon, gently steaming
import { P, T, C, I, draw, ell } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    T('K', 'M16.6 11L20.6 4.4', { t: 3.1 }),
    T('T', 'M7.4 7C6.2 5.8 8.4 4.8 7.4 3M11.8 7C10.6 5.8 12.8 4.8 11.8 3', { t: 2.4, p: 0.8, cls: 'wm-a' }),
    P('R', 'M2.2 11.8C2.2 16 4.4 18.9 7.8 20.1V21.4H16.2V20.1C19.6 18.9 21.8 16 21.8 11.8Z', { w: 1.5, in: [C('W', 'M3 14.2H21L20 16.4H4Z')] }),
    P('Y', ell(12, 11.8, 9.8, 2.9), { w: 1.5, in: [P('O', ell(7.8, 11.8, 1.7, 0.9), { w: 0.8, inner: true }), C('G', ell(12, 10.8, 1.1, 0.55)), C('G', ell(15.8, 12.7, 1.1, 0.55)), I('M10.4 13C11.2 12.2 12 13.6 13 12.8', { w: 0.9 })] }),
  ], { order: 'RYOKTG' })
}
