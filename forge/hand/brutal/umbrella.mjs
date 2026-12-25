// forge/hand/brutal/umbrella.mjs — an open umbrella with alternating panels and a wooden crook handle
import { P, T, C, I, draw } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    T('N', 'M12 11V18.6A2.5 2.5 0 0 0 17 18.6', { t: 3.3, cls: 'wm-a' }),
    I('M12 2.4V4', { w: 1.8, sil: true }),
    P('R', 'M2.2 12.4C2.2 7 6.4 3.4 12 3.4C17.6 3.4 21.8 7 21.8 12.4C20 10.6 17.4 10.6 15.6 12.4C13.6 10.6 10.4 10.6 8.4 12.4C6.6 10.6 4 10.6 2.2 12.4Z', { in: [
      C('Y', 'M12 3.4C9.6 5.4 8.4 8.6 8.4 12.4C10.4 10.6 13.6 10.6 15.6 12.4C15.6 8.6 14.4 5.4 12 3.4Z'), I('M12 3.4C9.6 5.4 8.4 8.6 8.4 12.4M12 3.4C14.4 5.4 15.6 8.6 15.6 12.4', { w: 1.1 })] }),
  ], { w: 1.5, order: 'RYN' })
}
