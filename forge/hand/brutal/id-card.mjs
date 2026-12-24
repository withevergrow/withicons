// forge/hand/brutal/id-card.mjs: a badge card with a coloured band, photo and lines
import { brutal, p, l, c, rr, person } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WTBF', [p(rr(2.6, 4.4, 18.8, 15.2, 2), 'W'), c('M3.35 6.4Q3.35 5.15 4.6 5.15L19.4 5.15Q20.65 5.15 20.65 6.4L20.65 8L3.35 8Z', 'T'), l('M3.2 8.2H20.8', 1.2), ...person(8.4, 18.2, 0.5, 'B', 'F', 1.15), l('M14.4 12.2H18M14.4 15.6H16.8', 1.3)])
}
