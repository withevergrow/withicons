// forge/hand/brutal/user-x.mjs: a person with a red cross badge
import { brutal, badge, person } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BF', [...person(10, 20.8, 0.95), badge('x', 18.4, 9, 3.7)])
}
