// forge/hand/brutal/volume-off.mjs: the speaker with a bold red cross, no waves behind it
import { brutal, p, t, l, c, s } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('YOR', [p('M3 9.4Q3 8.2 4.2 8.2L7 8.2L11 4.6Q12.6 3.6 12.6 5.4L12.6 18.6Q12.6 20.4 11 19.4L7 15.8L4.2 15.8Q3 15.8 3 14.6Z', 'Y'), c('M3.75 9.6Q3.75 8.95 4.4 8.95L6.7 8.95L6.7 15.05L4.4 15.05Q3.75 15.05 3.75 14.4Z', 'O'), l('M7.2 8.6V15.4', 1.2), s(t('M16.4 9.6L21 14.4M21 9.6L16.4 14.4', 'R', 1.9, 1.2))])
}
