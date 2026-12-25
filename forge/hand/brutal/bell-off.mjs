// forge/hand/brutal/bell-off.mjs: the bell under one red slash
import { brutal, a, p, l, ci, slash } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('YOR', [a(p(ci(12, 19.4, 2.5), 'O', 1.4)), p(ci(12, 4, 1.6), 'O', 1.3), p('M12 4.4C15.8 4.4 18 7 18 10.6C18 14.4 18.8 15.6 20.4 17.2Q20.9 18.9 19.4 18.9L4.6 18.9Q3.1 18.9 3.6 17.2C5.2 15.6 6 14.4 6 10.6C6 7 8.2 4.4 12 4.4Z', 'Y'), l('M6.8 15.6H17.2', 1.2), slash('M3.4 3.4L20.8 20.8')])
}
