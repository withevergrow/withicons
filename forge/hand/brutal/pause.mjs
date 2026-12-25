// forge/hand/brutal/pause.mjs: two solid bars
import { brutal, p, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('O', [p(rr(4.8, 4, 5.4, 16, 1.4), 'O'), p(rr(13.8, 4, 5.4, 16, 1.4), 'O')])
}
