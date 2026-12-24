// forge/hand/brutal/hourglass.mjs: two wooden caps, glass bulbs and falling sand
import { brutal, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('LYN', [p('M6.4 4.6L17.6 4.6L17.6 6.6C17.6 9.6 13.6 10.6 13.6 12C13.6 13.4 17.6 14.4 17.6 17.4L17.6 19.4L6.4 19.4L6.4 17.4C6.4 14.4 10.4 13.4 10.4 12C10.4 10.6 6.4 9.6 6.4 6.6Z', 'L'), c('M8 7.6L16 7.6C15.2 9.2 12.6 10 12 11.6C11.4 10 8.8 9.2 8 7.6ZM7.15 18.6C7.6 16.6 9.6 15.4 12 14.6C14.4 15.4 16.4 16.6 16.85 18.6Z', 'Y'), l('M12 10.6V15', 0.9, 'Y'), p(rr(4.2, 2.6, 15.6, 3.2, 1), 'N'), p(rr(4.2, 18.2, 15.6, 3.2, 1), 'N')])
}
