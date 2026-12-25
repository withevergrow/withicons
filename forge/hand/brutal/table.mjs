// forge/hand/brutal/table.mjs: a grid with a coloured header row and first column
import { brutal, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WBT', [p(rr(2.8, 3, 18.4, 18, 2), 'W'), c('M4.8 3.75L19.2 3.75Q20.45 3.75 20.45 5L20.45 8.4L3.55 8.4L3.55 5Q3.55 3.75 4.8 3.75Z', 'B'), c('M3.55 8.4L9 8.4L9 20.25L4.8 20.25Q3.55 20.25 3.55 19Z', 'T'), l('M3.2 8.4H20.8M3.2 14.6H20.8M9 8.4V20.6M15 8.4V20.6', 1.25)])
}
