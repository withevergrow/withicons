// forge/hand/brutal/smartphone.mjs: a phone with a wallpaper screen, speaker and home bar
import { brutal, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KVPW', [p(rr(5.8, 2.4, 12.4, 19.2, 2.6), 'K'), p(rr(7.8, 5, 8.4, 12.8, 0.6), 'V', 1.2), c('M8.4 17.2L8.4 14.4C10.4 12.4 12 15 15.6 11.6L15.6 17.2Z', 'P'), l('M11 19.7H13', 1.1)])
}
