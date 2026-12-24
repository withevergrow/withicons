// forge/hand/brutal/star-half.mjs — a star, its left half gold and its right half empty
import { P, C, I, draw, poly, star, polar } from '../../styles/_brutal-hand-2.mjs'
const half = [270, 234, 198, 162, 126, 90].map((a, i) => { const [x, y] = polar(12, 12.8, i % 2 ? 5.2 : 10.4, a); return [x, y, i && i < 5 ? 0.8 : 0] })
export default function render() {
  return draw([P('W', star(12, 12.8, 10.4, 0.5, 5, 0.8), { w: 1.55, in: [C('Y', poly(half, 0.8)), I('M12 4V17', { w: 1.2 })] })], { order: 'Y' })
}
