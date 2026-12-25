// forge/hand/brutal/user-minus.mjs: a person with a red minus badge
import { brutal, badge, person } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BF', [...person(10, 20.8, 0.95), badge('minus', 18.4, 9, 3.7)])
}
