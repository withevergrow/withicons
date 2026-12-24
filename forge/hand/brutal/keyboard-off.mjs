// forge/hand/brutal/keyboard-off.mjs — the keyboard struck out in red
import { brutal, p, rr, slash } from '../../styles/_brutal-hand-1.mjs'


const K = (x, y, w, q) => p(rr(x, y, w, 2.5, 0.5), q, 1.05)
const X = [4.9, 8.9, 12.9, 16.9]

export default () => brutal('KWPB', [p(rr(2.4, 5, 19.2, 14, 1.8), 'K'), ...X.map((x, i) => K(x, 7.2, 2.4, i ? 'W' : 'P')), ...X.map((x, i) => K(x, 10.8, 2.4, i > 2 ? 'B' : 'W')), K(7.4, 14.4, 9.2, 'W'), slash()])
