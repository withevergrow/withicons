// forge/hand/brutal/choco-strawberry.mjs — a strawberry dipped in chocolate with a cream drizzle and a leafy crown.
import { P, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('RDGYC', [
  { s: P('M12 5.4C16.4 3.4 21.2 5.6 20.8 10.6C20.2 15.8 15.8 20.6 12 22C8.2 20.6 3.8 15.8 3.2 10.6C2.8 5.6 7.6 3.4 12 5.4Z'), c: 'R' },
  { t: P('M6.8 8.6V9.4M10.2 8.8V9.6M13.8 8.8V9.6M17.2 8.6V9.4'), w: 1, c: 'Y', bare: true },
  { s: P('M0 12.6C4 10.4 5.6 13.6 8.4 13C10.8 12.4 11.4 10.8 13.6 12C16 13.4 18.4 12.6 20 11.2L26 12V26H0Z'), c: 'D', in: true, o: 1.2 },
  { t: P('M7.6 16.8L16.6 14.6M9.8 19.2L14.6 17.8'), w: 1.05, c: 'C', bare: true },
  { s: join(P('M12 7.4C9.6 8.4 6.8 7.4 5.6 4.6C8 3.4 10.8 4 12 6Z'), P('M12 7.4C14.4 8.4 17.2 7.4 18.4 4.6C16 3.4 13.2 4 12 6Z'), P('M12 7.6C9.8 5.8 9.8 3.4 12 1.6C14.2 3.4 14.2 5.8 12 7.6Z')), c: 'G' },
], { w: 1.4 })
