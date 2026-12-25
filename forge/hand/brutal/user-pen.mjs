// forge/hand/brutal/user-pen.mjs — a whole person with a pencil at the shoulder
import { P, C, I, draw, turn, person } from '../../styles/_brutal-hand-2.mjs'
const t = d => turn(d, 45, 16.6, 16.4)
export default function render() {
  return draw([person(), P('Y', t('M14.8 11.4A1 1 0 0 1 15.8 10.4H17.4A1 1 0 0 1 18.4 11.4V19.2L16.6 22.6L14.8 19.2Z'), { w: 1.3, cls: 'wm-s', in: [C('P', t('M14.8 10.4H18.4V12.8H14.8Z')), C('C', t('M14.8 19.2H18.4L16.6 22.6Z')), I(t('M14.8 12.8H18.4M14.8 19.2H18.4'), { w: 1 })] })])
}
