// forge/hand/brutal/book-open.mjs — an open book: blue cover, two white pages with text lines, a red ribbon
import { P, I, draw, box } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('B', box(2, 5.4, 20, 15, 1.4), { w: 1.5 }),
    P('W', 'M12 6C10 4 7 3.4 4 3.6V17.4C7 17.2 10 17.8 12 19.6Z', { inner: true }), P('W', 'M12 6C14 4 17 3.4 20 3.6V17.4C17 17.2 14 17.8 12 19.6Z', { cls: 'wm-a' }),
    I('M6.4 7.6L9.4 8.4M6.4 10.8L9.4 11.6M6.4 14L9.4 14.8', { w: 1.1 }),
    P('R', 'M14.8 4.3L17.6 3.7V11L16.2 9.8L14.8 11.5Z', { w: 1, inner: true, cls: 'wm-a' }),
  ], { order: 'BWR' })
}
