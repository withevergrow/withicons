// forge/hand/brutal/video-camera.mjs: a red camera with lens hood, tape window and record light
import { brutal, p, l, ci, po, rr } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('RKWY', [p(po('14.4 10.6 21.4 6.6 21.4 17.4 14.4 13.4', 0.8), 'K'), p(rr(2.6, 5, 13.6, 14, 2.2), 'R'), p(ci(6.4, 8.8, 1.2), 'Y', 1.1), l('M6 15.4H12.6', 1.3)])
}
