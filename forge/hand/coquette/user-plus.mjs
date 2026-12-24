// forge/hand/coquette/user-plus.mjs: the family person (hair bow, pearl necklace) with the red plus badge of its check, minus and x siblings
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base, badge } from '../../styles/_coquette-family.mjs'

export default function render() {
  return paint([
    base.person(k),
    badge(k, 'plus', 18.2, 16.8, 4.3),
  ].flat(Infinity).filter(Boolean))
}
