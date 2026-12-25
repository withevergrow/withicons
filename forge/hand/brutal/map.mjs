// forge/hand/brutal/map.mjs: a folded map with shaded panels, a route and a red pin
import { brutal, p, l, c, s, ci, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('GTRW', [p(po('2.8 6 9 3.4 15 6 21.2 3.4 21.2 18 15 20.6 9 18 2.8 20.6', 0.4), 'G'), c(po('9 4.2 15 6.8 15 19.8 9 17.2'), 'T'), l('M9 4V17.6M15 6.4V20', 1.25), l('M5.4 15.4C6.4 13.4 7.8 14.8 9 14.4M10.6 14L12.4 13.4', 1.2, 'W'), s(p('M17 14.4C14.6 11.8 13.6 10.2 13.6 8.6A3.4 3.4 0 0 1 20.4 8.6C20.4 10.2 19.4 11.8 17 14.4Z', 'R', 1.3), c(ci(17, 8.5, 1.15), 'W'))])
}
