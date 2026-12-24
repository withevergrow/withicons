// forge/hand/brutal/rocket.mjs — a white rocket climbing: red nose and fins, porthole, two-tone flame
import { P, C, I, draw, ell, move } from '../../styles/_brutal-hand-2.mjs'
const t = d => move(d, { rot: 45, k: 0.92, x: -0.3, y: 0.3 })
export default function render() {
  return draw([
    P('O', t('M9 18.4C8.6 20.6 10.4 22.4 12 24.6C13.6 22.4 15.4 20.6 15 18.4Z'), { w: 1.3, cls: 'wm-a', in: [C('Y', t('M10.6 18.4C10.4 19.8 11.2 20.8 12 22C12.8 20.8 13.6 19.8 13.4 18.4Z'))] }),
    P('R', t('M8.4 11.6L4.6 15.6V20L9.4 17.6Z')), P('R', t('M15.6 11.6L19.4 15.6V20L14.6 17.6Z')),
    P('W', t('M12 -0.9C15.6 2 17 6.4 16.8 10.4C16.7 13.4 16 16 15 18.4H9C8 16 7.3 13.4 7.2 10.4C7 6.4 8.4 2 12 -0.9Z'), { w: 1.5, in: [C('R', t('M12 -0.9C13.9 0.7 15.2 2.6 16 4.8H8C8.8 2.6 10.1 0.7 12 -0.9Z')), I(t('M8 4.8H16M8.4 15.4H15.6'), { w: 1.2 })] }),
    P('T', t(ell(12, 9.6, 2.4)), { w: 1.3, inner: true }),
  ], { order: 'WROTY', x: 0.2, y: -0.1 })
}
