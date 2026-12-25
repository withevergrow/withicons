// forge/hand/brutal/sidebar.mjs: a window with a coloured side panel and its rows
import { brutal, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WBY', [p(rr(2.6, 3.6, 18.8, 16.8, 2.2), 'W'), c('M4.8 4.35L9.4 4.35L9.4 19.65L4.8 19.65Q3.35 19.65 3.35 18.2L3.35 5.8Q3.35 4.35 4.8 4.35Z', 'B'), l('M9.8 4V20', 1.5), l('M5.6 8H6.8M5.6 11H6.8M5.6 14H6.8', 1.2, 'W'), p(rr(12.6, 7, 6, 3.6, 0.5), 'Y', 1.2), l('M12.6 13.6H18.4M12.6 16.4H16', 1.2)])
}
