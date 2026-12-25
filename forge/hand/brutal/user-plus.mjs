// forge/hand/brutal/user-plus.mjs: a person with a green plus badge
import { brutal, badge, person } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BF', [...person(10, 20.8, 0.95), badge('plus', 18.4, 9, 3.7)])
}
