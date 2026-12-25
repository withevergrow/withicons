// forge/hand/brutal/case-upper.mjs: capital A and B with open counters
import { draw, t, A, bigA } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([t(bigA(3.1, 4.2, 8.1, 15.4), 'V', 4.1), A(t('M14.8 4.2V19.6H17.2C19.6 19.6 20.9 18 20.9 15.7C20.9 13.4 19.6 11.8 17.2 11.8H14.8M14.8 4.2H16.8C19.2 4.2 20.6 5.8 20.6 8C20.6 10.3 19.2 11.8 16.8 11.8', 'P', 3.9, { w: 1.05 }))])
