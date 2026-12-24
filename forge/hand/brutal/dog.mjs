// forge/hand/brutal/dog.mjs — a floppy-eared dog's face: cream coat, brown ears and eye patch, white muzzle, big nose and tongue
import { P, C, I, draw, ell, mir } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('C', 'M12 3.4C16.4 3.4 18.7 6 18.7 10C18.7 12 20.2 13.6 20.2 16.2C20.2 19.6 16.6 21.7 12 21.7C7.4 21.7 3.8 19.6 3.8 16.2C3.8 13.6 5.3 12 5.3 10C5.3 6 7.6 3.4 12 3.4Z', { in: [
      C('N', 'M12.9 3.2C17 3 19 6 18.8 10.4C18.6 12.6 17.2 14 15.6 14C13.6 14 12.4 12.2 12.4 9.6Z'),
      C('W', ell(12, 17.3, 5, 3.9)),
      P('P', 'M10.6 18.4H13.4V19.6A1.4 1.4 0 0 1 10.6 19.6Z', { w: 0.9, inner: true }),
      I('M12 15.4V17.2M8.6 17.1C9 18.9 11.7 18.9 12 17.2C12.3 18.9 15 18.9 15.4 17.1'),
      I(ell(12, 14.6, 2, 1.45), { f: 1 }), I(ell(8.8, 11, 1.15, 1.3), { f: 1, cls: 'wm-a' }), I(ell(15.2, 11, 1.15, 1.3), { f: 1, cls: 'wm-a' })] }),
    P('N', 'M8 4.5C5 2.6 1.9 5.2 1.9 9.6C1.9 13 2.9 15.6 4.7 15.6C6.9 15.6 6.7 12.4 7.1 9.6C7.3 7.6 7.8 6.2 8 4.5Z'),
    P('N', mir('M8 4.5C5 2.6 1.9 5.2 1.9 9.6C1.9 13 2.9 15.6 4.7 15.6C6.9 15.6 6.7 12.4 7.1 9.6C7.3 7.6 7.8 6.2 8 4.5Z')),
  ], { order: 'CN' })
}
