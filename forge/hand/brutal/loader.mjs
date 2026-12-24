// forge/hand/brutal/loader.mjs: eight spokes fading round the ring, so the turn is visible
import { brutal, t, rot } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BTL', ['B', 'B', 'B', 'T', 'T', 'L', 'L', 'L'].map((q, i) => t(rot('M12 6.8V3.8', -i * 45), q, 2.2, 1.15)))
}
