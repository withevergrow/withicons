// forge/hand/brutal/toggle.mjs: a green switch with its knob on
import { brutal, a, p, l, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('GW', [p('M8.6 5.6L15.4 5.6A6.4 6.4 0 0 1 15.4 18.4L8.6 18.4A6.4 6.4 0 0 1 8.6 5.6Z', 'G'), a(p(ci(15.4, 12, 3.7), 'W', 1.4)), l('M7.6 10V14', 1.4)])
}
