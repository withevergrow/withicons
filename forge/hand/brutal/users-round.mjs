// forge/hand/brutal/users-round.mjs — two round people, the second standing behind
import { brutal, a, p, ci } from '../../styles/_brutal-hand-1.mjs'


const one = (x, y, k, shirt, skin) => [
  p(`M${x - 7 * k} ${y}C${x - 7 * k} ${y - 11 * k} ${x + 7 * k} ${y - 11 * k} ${x + 7 * k} ${y}Q${x + 7 * k} ${y + 1.2 * k} ${x + 5.8 * k} ${y + 1.2 * k}H${x - 5.8 * k}Q${x - 7 * k} ${y + 1.2 * k} ${x - 7 * k} ${y}Z`, shirt),
  p(ci(x, y - 12 * k, 4.7 * k), skin),
]

export default () => brutal('BFON', [a(...one(16, 18.4, 0.84, 'O', 'N')), ...one(8.7, 20, 0.98, 'B', 'F')])
