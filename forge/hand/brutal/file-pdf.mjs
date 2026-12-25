// forge/hand/brutal/file-pdf.mjs: a page with a bold red PDF label, its letter P knocked out
import { brutal, p, l, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('WR', [p(po('4.8 2.8 14.4 2.8 19.4 7.8 19.4 21.2 4.8 21.2', [2, 0.6, 0.6, 2, 2]), 'W'), p(po('14.2 2.8 19.4 8 14.2 8', [0, 0, 1]), 'R', 1.4), p(rr(2.8, 11, 13.4, 7.2, 1.2), 'R', 1.4), l('M5.2 16.2V13.1H5.9A0.9 0.9 0 0 1 5.9 14.9H5.2M8.6 13.1V16.1H9A1.5 1.5 0 0 0 9 13.1ZM12.2 16.2V13.1H14M12.2 14.7H13.6', 0.95, 'W')])
}
