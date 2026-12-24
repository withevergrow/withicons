// forge/hand/brutal/gamepad.mjs: a controller with a cross pad and coloured buttons
import { brutal, a, p, t, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VYPW', [p('M7.6 5.6L16.4 5.6C19.4 5.6 20.6 8 21.1 11.4C21.6 15 21.8 19.4 19 19.4C16.6 19.4 16.2 15.6 14.2 15.6L9.8 15.6C7.8 15.6 7.4 19.4 5 19.4C2.2 19.4 2.4 15 2.9 11.4C3.4 8 4.6 5.6 7.6 5.6Z', 'V'), a(t('M8 8.8V12.4M6.2 10.6H9.8', 'W', 0.9, 0.95), p(ci(17.4, 9, 1.3), 'Y', 1.1), p(ci(14.6, 11.6, 1.3), 'P', 1.1))])
}
