// forge/hand/brutal/columns.mjs: a panel split in two tones
import { brutal, a, p, l, c, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('TB', [p(rr(2.8, 3, 18.4, 18, 2.2), 'T'), a(c('M12 3.75L19 3.75Q20.45 3.75 20.45 5.2L20.45 18.8Q20.45 20.25 19 20.25L12 20.25Z', 'B'), l('M12 3.4V20.6', 1.5))])
}
