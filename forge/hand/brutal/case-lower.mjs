// forge/hand/brutal/case-lower.mjs: lowercase a and b with open counters
import { draw, t, A, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([t(c(6.4, 14.8, 3.5) + 'M9.9 11V18.6', 'V', 3.8, { w: 1.1 }), A(t('M14.3 4V18.6' + c(17.8, 14.8, 3.5), 'P', 3.8, { w: 1.1 }))])
