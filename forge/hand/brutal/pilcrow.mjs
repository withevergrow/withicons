// forge/hand/brutal/pilcrow.mjs — the paragraph sign as one solid letterform
import { P, draw, poly } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('V', poly([[9.6, 2.6, 0], [20.4, 2.6], [20.4, 6.2], [18.8, 6.2], [18.8, 21.4], [15.4, 21.4], [15.4, 6.2], [14, 6.2], [14, 21.4], [10.6, 21.4], [10.6, 13.8]], 0.5).replace(/Z$/, 'L9.6 13.8A5.6 5.6 0 0 1 9.6 2.6Z'), { w: 1.5 })])
}
