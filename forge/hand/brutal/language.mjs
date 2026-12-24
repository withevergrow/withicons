// forge/hand/brutal/language.mjs: a speech bubble in one script answered in another
import { brutal, a, p, l } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('PBW', [p('M4.2 2.8L12.6 2.8Q14.2 2.8 14.2 4.4L14.2 12Q14.2 13.6 12.6 13.6L7.8 13.6L4.4 16.8L4.4 13.6Q2.6 13.6 2.6 12L2.6 4.4Q2.6 2.8 4.2 2.8Z', 'P', 1.4), l('M5.2 6.4H11.6M8.4 5V6.4M10.4 6.4C9.8 8.8 7.8 10.6 5.4 11.2M6.6 6.6C7.2 8.8 9 10.6 11.4 11.2', 1.1), a(p('M12 8.6L19.8 8.6Q21.4 8.6 21.4 10.2L21.4 16.8Q21.4 18.4 19.8 18.4L19.6 18.4L19.6 21.4L16.2 18.4L12 18.4Q10.4 18.4 10.4 16.8L10.4 10.2Q10.4 8.6 12 8.6Z', 'B', 1.4), l('M13.4 16L15.9 10.9L18.4 16M14.3 14.4H17.5', 1.25, 'W'))])
}
