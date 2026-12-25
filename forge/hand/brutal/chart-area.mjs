// forge/hand/brutal/chart-area.mjs — a violet area with a lighter peak behind it over steel axes
import { P, T, draw } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('P', 'M4.4 19.6V10.4L9.6 5L14 9.4L20.6 3.6V19.6Z', { w: 1.35 }),
    P('V', 'M4.4 19.6V15.4L10 10.8L14.6 14.2L20.6 10V19.6Z', { w: 1.35, cls: 'wm-a', inner: true }),
    T('K', 'M3.4 3V18.8A1.8 1.8 0 0 0 5.2 20.6H21', { t: 3.3 }),
  ], { order: 'VPK' })
}
