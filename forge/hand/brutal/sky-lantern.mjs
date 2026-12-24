// forge/hand/brutal/sky-lantern.mjs — a Diwali akash kandil: faceted paper lantern in orange, yellow and pink with fluttering tails.
import { P, both, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('OYPB', [
  { s: P('M8.8 2.2H15.2V5.6H8.8Z'), c: 'B' },
  { s: P('M7.6 5.4H16.4L20.8 9H3.2Z'), c: 'Y' },
  { s: P('M3.2 13.4H20.8L16.4 17H7.6Z'), c: 'Y' },
  { s: P('M3.2 8.8H20.8V13.6H3.2Z'), c: 'O' },
  { s: P('M12 8.6L15.4 11.2L12 13.8L8.6 11.2Z'), c: 'P', o: 1.05 },
  { i: both(P('M9.8 5.4L7.8 8.8V13.6L9.8 17')), w: 0.95 },
  { s: P('M7.4 16.8H10.4L9.8 21.4L8.4 20.2L6.8 21.4ZM16.6 16.8H13.6L14.2 21.4L15.6 20.2L17.2 21.4Z'), c: 'P', o: 1.05, g: 'a' },
  { s: P('M10.5 16.8H13.5V22.2L12 21L10.5 22.2Z'), c: 'B', o: 1.05, g: 'a' },
], { w: 1.1 })
