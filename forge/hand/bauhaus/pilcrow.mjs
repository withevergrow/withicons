// forge/hand/bauhaus/pilcrow.mjs — pilcrow: a red half-disc bowl hung from a black top bar that carries two even black stems; replaces an off-balance red bowl with two mismatched bars.
import { half, rr } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })

export default function render() {
  return [
    ...tag('wm-a', [['c1', half(11, 8.5, 5.5, 'w')]]),
    ...tag('wm-k', [
      ['ink', rr(11, 3, 18.75, 5.5, [0, 1.25, 0, 0]), rr(11, 3, 13.5, 21, [0, 0, 1.25, 1.25]), rr(16.25, 3, 18.75, 21, [0, 1.25, 1.25, 1.25])],
    ]),
  ]
}
