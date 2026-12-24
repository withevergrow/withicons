// forge/hand/brutal/cursor.mjs: the classic pointer with its stem, one solid shape
import { brutal, p, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('P', [p(po('4.6 2.8 4.6 18.8 8.6 15.4 11.4 21.4 15 19.8 12.2 13.9 17.8 13.4', [0.8, 0.8, 0.2, 0.9, 0.9, 0.2, 0.8]), 'P')])
}
