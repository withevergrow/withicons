// forge/hand/brutal/repeat-1.mjs — two loop arrows round a clear figure one
import { T, draw } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    T('B', 'M3.6 11.4V9A3.8 3.8 0 0 1 7.4 5.2H19.4M16.6 2.4L19.6 5.2L16.6 8', { t: 3.2 }), T('B', 'M20.4 12.6V15A3.8 3.8 0 0 1 16.6 18.8H4.6M7.4 16L4.4 18.8L7.4 21.4', { t: 3.1 }),
    T('P', 'M10.8 10.8L12.4 9.8V14.4', { t: 3, cls: 'wm-a' }),
  ], { w: 1.4, y: -0.1 })
}
