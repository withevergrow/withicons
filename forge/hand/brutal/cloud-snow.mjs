// forge/hand/brutal/cloud-snow.mjs — a cloud dropping three white snowflakes
import { P, T, draw, cloud, polar } from '../../styles/_brutal-hand-2.mjs'
const flake = (x, y, r) => [0, 60, 120].map(a => { const p = polar(x, y, r, a + 30), q = polar(x, y, r, a + 210); return `M${p[0].toFixed(2)} ${p[1].toFixed(2)}L${q[0].toFixed(2)} ${q[1].toFixed(2)}` }).join('')
export default function render() {
  return draw([[[6, 17.2], [12, 19.4], [18, 17.2]].map(([x, y]) => T('W', flake(x, y, 1.7), { t: 2.5, p: 0.75, cls: 'wm-a' })), P('T', cloud(12, 7.8, 0.92), { w: 1.55 })], { order: 'T', y: 0.3 })
}
