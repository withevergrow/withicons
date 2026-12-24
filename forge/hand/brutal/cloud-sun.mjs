// forge/hand/brutal/cloud-sun.mjs — a chunky gold sun in an orange corona, rising behind a cloud
import { P, draw, ell, star, cloud } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('O', star(9.6, 9.4, 7.7, 0.74, 10, 0.5, -99), { cls: 'wm-a' }), P('Y', ell(9.6, 9.4, 4), { w: 1.3, cls: 'wm-a' }), P('T', cloud(14, 15.4, 0.84), { w: 1.5 })], { order: 'TYO', x: -0.35 })
}
