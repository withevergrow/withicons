// forge/hand/brutal/rss.mjs: dot and two waves, colour wider than ink
import { brutal, p, t, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('OB', [t('M4.6 4.4C12.8 4.4 19.6 11.2 19.6 19.4M4.6 11.2C9.2 11.2 12.8 14.8 12.8 19.4', 'O', 2.4, 1.25), p(ci(5.8, 18.2, 2.2), 'O')])
}
