// forge/hand/bauhaus/panel-left.mjs: a blue window frame holding a red left sidebar and a wide cream main area, the same layout as layout-panel-left; replaces a yellow frame with a red slot that read as a phone or battery.
import { rr } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-k', [
      ['c3', rr(2, 3, 22, 21, 3)],
      ['tint', rr(11.25, 5.25, 19.75, 18.75, 1.5)],
    ]),
    ...tag('wm-a', [
      ['c1', rr(4.25, 5.25, 9.5, 18.75, 1.5)],
    ]),
  ]
}
