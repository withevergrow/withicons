// forge/hand/brutal/radio-tower.mjs: red and white lattice mast sending blue waves both ways
import { draw, s, t, A, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M12 7.4L6.8 20.6M12 7.4L17.2 20.6M9.4 15.8H14.6', 'R', 3.6), s(c(12, 6.6, 2.4), 'Y'),
  A(t('M7.9 10A5.6 5.6 0 0 1 7.9 3.2M16.1 10A5.6 5.6 0 0 0 16.1 3.2M4.1 11.8A10.4 10.4 0 0 1 4.1 2.8M19.9 11.8A10.4 10.4 0 0 0 19.9 2.8', 'B', 3.2, { w: 0.95 })),
], { c: 'RBY' })
