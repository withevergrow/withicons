// forge/hand/brutal/coins.mjs: two stacks of gold coins with milled edges
import { brutal, a, p, l } from '../../styles/_brutal-hand-1.mjs'

const S = (x, y, n) => Array.from({ length: n }, (_, i) => { const b = y - i * 3; return p(`M${x - 5} ${b}A5 2.1 0 0 1 ${x + 5} ${b}L${x + 5} ${b + 2.6}A5 2.1 0 0 1 ${x - 5} ${b + 2.6}Z`, i === n - 1 ? 'Y' : 'O', 1.3) }).concat(l(`M${x - 5} ${y - 3 * n + 3}A5 2.1 0 0 0 ${x + 5} ${y - 3 * n + 3}`, 1.15))

export default function render() {
  return brutal('YO', [a(...S(7.8, 15, 4)), ...S(16.2, 17, 2)])
}
