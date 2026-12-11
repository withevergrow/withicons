// forge/hand/bauhaus/banana.mjs — banana: a yellow crescent tilted like a smile, with a green stem and an orange tip; replaces a blue banana whose stray stem read as a hook.
import { path, rot, seg2, dot } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  const T = sh => rot(sh, -18, 12, 12.5)
  const body = T(path('M3.75 8A8.71 8.71 0 1 0 20.25 8A10.5 10.5 0 0 1 3.75 8Z'))
  return [
    ...tag('wm-k', [
      ['c2', body],
      ['accent', T(seg2(20.25, 8.75, 20.5, 5, 2.25))],
      ['c4', T(dot(4.4, 8.9, 1.25))],
    ]),
  ]
}
