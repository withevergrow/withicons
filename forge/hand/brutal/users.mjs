// forge/hand/brutal/users.mjs: a second person standing behind the first
import { brutal, a, person } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('BFPN', [a(...person(15.6, 19.2, 0.82, 'P', 'N')), ...person(8.8, 21, 0.86)])
}
