// forge/hand/brutal/user-cog.mjs — a whole person with a steel gear at the shoulder
import { P, draw, ell, cog, person } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([person(), P('K', cog(17, 16.6, 5), { w: 1.2, cls: 'wm-s' }), P('W', ell(17, 16.6, 1.6), { w: 1.1, cls: 'wm-s', inner: true })])
}
