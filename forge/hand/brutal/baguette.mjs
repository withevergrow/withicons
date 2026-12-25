// forge/hand/brutal/baguette.mjs — a crusty golden baguette with pale scored cuts opening along its back.
import { P, rot, draw } from '../../styles/_brutal-hand-3.mjs'

const q = s => rot(P(s), -45)
export default () => draw('NC', [
  { s: q('M-.6 12C-.6 9 2.6 7.4 6.6 7.4H17.4C21.4 7.4 24.6 9 24.6 12C24.6 15 21.4 16.6 17.4 16.6H6.6C2.6 16.6 -.6 15 -.6 12Z'), c: 'N' },
  { s: q('M2.8 13.6C3 11 4.6 9.2 7.2 9C7 11.6 5.4 13.4 2.8 13.6ZM7.8 13.6C8 11 9.6 9.2 12.2 9C12 11.6 10.4 13.4 7.8 13.6ZM12.8 13.6C13 11 14.6 9.2 17.2 9C17 11.6 15.4 13.4 12.8 13.6ZM17.8 13.6C18 11 19.4 9.4 21.6 9.4C21.6 11.6 20.2 13.4 17.8 13.6Z'), c: 'C', o: 1.05 },
], { w: 1.35, at: [0.93, 0, 0] })
