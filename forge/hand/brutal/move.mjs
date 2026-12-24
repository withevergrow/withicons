// forge/hand/brutal/move.mjs: a cross with four solid arrowheads, one continuous shape
import { brutal, p, t, c, rot, sc, map, po, rr } from '../../styles/_brutal-hand-1.mjs'

const heads = [0, 90, 180, 270].map(d => rot(po('12 2.4 16 7 8 7', 0.8), d))

export default function render() {
  return brutal('B', [...heads.map(d => p(d, 'B', 1.5)), p(rr(7.6, 7.6, 8.8, 8.8, 0), 'I', 0.6), t('M12 5V19M5 12H19', 'B', 2.5), ...heads.map(d => c(sc(d, 0.95), 'B'))])
}
