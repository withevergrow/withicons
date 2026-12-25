// forge/hand/brutal/signal-high.mjs — three full bars and one empty
import { brutal, p, rr } from '../../styles/_brutal-hand-1.mjs'

export default () => brutal('GK', [[3, 15.6], [7.8, 11.6], [12.6, 7.4], [17.4, 3.2]].map(([x, y], i) => p(rr(x, y, 3.3, 20.8 - y, 0.7), i < 3 ? 'G' : 'K', 1.35)))
