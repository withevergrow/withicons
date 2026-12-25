// forge/hand/brutal/ham.mjs — a glazed ham: scored skin, pink cut face with fat ring and bone
import { brutal, a, p, l, c, ci, rot } from '../../styles/_brutal-hand-1.mjs'


export default () => brutal('PNCW', [
  a(p('M15.6 9.2L17.4 5.2C16.6 3.2 18.6 1.8 20 3.2C21.8 3 22.6 5 21 6.2L18.6 10Z', 'W', 1.3)),
  p('M4.5 8.9C8.4 4.6 15.8 4.4 18.8 7.6C21.6 10.8 19.8 17 13.1 19.9Z', 'N', 1.45),
  l('M10.8 6.2L18 14.6M14.6 5.8L19.8 11.6M18.2 7.4L13.8 10.4M20 11L16 14.2', 0.95),
  p(rot(ci(8.8, 14.4, 5.4, 7), -38, 8.8, 14.4), 'C', 1.4),
  c(rot(ci(8.8, 14.4, 3.7, 5.2), -38, 8.8, 14.4), 'P'),
  p(ci(8.4, 13.6, 1.5), 'W', 1.1),
])
