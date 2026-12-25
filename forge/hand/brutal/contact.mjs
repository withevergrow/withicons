// forge/hand/brutal/contact.mjs: address-book card on two rings with a person on it
import { draw, s, t, i, A, c, r } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s(r(3, 4.8, 18, 16.2, 2.2), 'Y'), A(i('M6.6 21C6.6 17.2 8.8 15.4 12 15.4C15.2 15.4 17.4 17.2 17.4 21Z', 'B', 1.3)), A(i(c(12, 11.4, 2.9), 'F', 1.3)), t('M7.6 3.4V6.2M16.4 3.4V6.2', 'K', 3.3)], { c: 'YBFK' })
