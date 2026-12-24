// forge/hand/brutal/shopping-cart.mjs: a basket on a joined frame with two wheels
import { brutal, p, t, l, ci, po } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('OKT', [t('M2.8 4.2H4.8L7.8 17H18.4', 'K', 1.7, 1.15), p(po('5.6 6.6 21.2 6.6 19 14.4 7.4 14.4', [0.6, 1.2, 1.2, 0.8]), 'O'), l('M10.8 7V14M15.4 7V14', 1.2), p(ci(9.2, 19.6, 1.9), 'T', 1.4), p(ci(17, 19.6, 1.9), 'T', 1.4)])
}
