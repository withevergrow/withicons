// forge/hand/brutal/regex.mjs — dot and star, the match-anything pattern
import { brutal, a, p, t, ci } from '../../styles/_brutal-hand-1.mjs'


export default () => brutal('PY', [
  t('M14.4 3.4V15.4M9.2 6.4L19.6 12.4M19.6 6.4L9.2 12.4', 'P', 2.3, 1.35),
  a(p(ci(5.6, 18.4, 2.5), 'Y')),
])
