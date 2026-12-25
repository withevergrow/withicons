// forge/hand/brutal/party-popper.mjs — a striped party cone bursting with streamers and confetti
import { P, T, C, I, draw, ell, star, turn } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('Y', 'M6 9.2L2.5 20.4Q2.2 21.8 3.6 21.5L14.8 18Z', { in: [C('P', 'M5 12.4L11.6 19L8 20.1L3.9 16Z'), I('M5 12.4L11.6 19M3.9 16L8 20.1', { w: 1 })] }),
    P('R', turn(ell(10.4, 13.6, 6.2, 2.4), 45, 10.4, 13.6)),
    T('B', 'M10.4 11.8C8.4 9.8 11.8 8 10 5.8C9.2 4.8 9.4 3.6 10.4 2.8', { t: 3, p: 0.85, cls: 'wm-a' }),
    T('G', 'M12.2 13.6C14.2 15.6 16 12.2 18.2 14C19.2 14.8 20.4 14.6 21.2 13.6', { t: 3, p: 0.85, cls: 'wm-a' }),
    P('P', star(17.4, 6.6, 4, 0.52, 5, 0.6), { w: 1.15, cls: 'wm-a' }),
  ], { w: 1.25 })
}
