// forge/hand/brutal/cloud-fog.mjs — a cloud resting on two soft bars of fog.
import { P, mv, draw } from '../../styles/_brutal-hand-3.mjs'

const cloud = P('M6.6 13.8A4.1 4.1 0 0 1 6 5.7A5.9 5.9 0 0 1 17.4 5.9A4 4 0 0 1 17.6 13.8Z')

export default () => draw('TK', [
  { s: mv(cloud, 0, 0.2), c: 'T' },
  { t: P('M3.6 17H15.4M7 20.9H20.4'), w: 3.9, c: 'K', o: 1.05, g: 'a' },
], { w: 1.4 })
