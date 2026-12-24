// forge/hand/brutal/fire-extinguisher.mjs — a red cylinder with squeeze lever, hose and horn
import { brutal, a, p, t, c, l, rr } from '../../styles/_brutal-hand-1.mjs'


export default () => brutal('RKYO', [
  p('M12 6H18.6V13H12Z', 'I', 0.5), // closes the gap inside the hose
  a(t('M11.4 5.6H16Q19.4 5.6 19.4 9V12.4', 'K', 1.3, 1.15), p('M18.3 12H20.5L21.9 17.2H16.9Z', 'Y', 1.25)),
  t('M4.8 2.6L11 3.4', 'K', 1.4, 1.15), p(rr(8, 3.2, 4.4, 5.2, 0.7), 'K', 1.3),
  p('M4.4 11.8C4.4 9 6.4 7.6 8.6 7.6H11.8C14 7.6 16 9 16 11.8V20Q16 21.4 14.6 21.4H5.8Q4.4 21.4 4.4 20Z', 'R', 1.45),
  p('M4.4 12H16V18.2H4.4Z', 'W', 1.2),
  c('M10.4 12.9C10.8 14.2 12.4 14.6 12.3 16C12.2 17 11.3 17.5 10.2 17.5C9.1 17.5 8.2 16.9 8.2 15.8C8.2 15 8.7 14.6 9 14.1C9.4 14.4 9.4 14.7 9.5 14.9C10.1 14.4 10.4 13.7 10.4 12.9Z', 'O'),
])
