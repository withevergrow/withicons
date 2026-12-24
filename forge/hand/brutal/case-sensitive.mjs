// forge/hand/brutal/case-sensitive.mjs: capital A beside a lowercase a, both with open counters
import { draw, t, A, c, bigA } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([t(bigA(2.8, 4.6, 9, 14.6), 'V', 4.2), A(t(c(16.9, 15.2, 3.6) + 'M20.6 11.2V19.2', 'P', 3.9, { w: 1.1 }))])
