// forge/hand/brutal/user-search.mjs — a whole person with a magnifier at the shoulder
import { P, T, I, draw, ell, person } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([person(), T('O', 'M19 18.8L21.2 21', { t: 3, cls: 'wm-s' }), P('T', ell(16.6, 16.2, 3.7), { w: 1.4, cls: 'wm-s' }), I('M14.9 16A1.8 1.8 0 0 1 16.4 14.5', { w: 0.8, cls: 'wm-s' })])
}
