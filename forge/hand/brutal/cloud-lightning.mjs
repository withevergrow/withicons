// forge/hand/brutal/cloud-lightning.mjs — a storm cloud split by one fat yellow bolt.
import { P, sc, mv, draw } from '../../styles/_brutal-hand-3.mjs'

const cloud = P('M6.6 13.8A4.1 4.1 0 0 1 6 5.7A5.9 5.9 0 0 1 17.4 5.9A4 4 0 0 1 17.6 13.8Z')

export default () => draw('KY', [
  { s: mv(sc(cloud, 1.04), 0, 1), c: 'K' },
  { s: P('M13.6 8.4L7.6 16.2H11.2L9.6 22L16.8 13.6H12.9L15.4 8.4Z'), c: 'Y', g: 'a', o: 1.25 },
], { w: 1.4 })
