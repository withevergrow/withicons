// forge/hand/brutal/sliders.mjs: three tracks with round knobs
import { brutal, a, p, t, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('KPYB', [t('M4 5.2H20M4 12H20M4 18.8H20', 'K', 1.3, 1.1), a(p(ci(15.6, 5.2, 2.3), 'P', 1.4), p(ci(8, 12, 2.3), 'Y', 1.4), p(ci(13.4, 18.8, 2.3), 'B', 1.4))])
}
