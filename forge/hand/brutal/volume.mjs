// forge/hand/brutal/volume.mjs: a speaker with a cone and two sound waves
import { brutal, a, p, t, l, c } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('YBO', [a(t('M15.6 8.6C17.4 10.6 17.4 13.4 15.6 15.4M18.6 5.2C22 9 22 15 18.6 18.8', 'B', 1.9, 1.15)), p('M3 9.4Q3 8.2 4.2 8.2L7 8.2L11 4.6Q12.6 3.6 12.6 5.4L12.6 18.6Q12.6 20.4 11 19.4L7 15.8L4.2 15.8Q3 15.8 3 14.6Z', 'Y'), c('M3.75 9.6Q3.75 8.95 4.4 8.95L6.7 8.95L6.7 15.05L4.4 15.05Q3.75 15.05 3.75 14.4Z', 'O'), l('M7.2 8.6V15.4', 1.2)])
}
