// forge/hand/brutal/phone-missed.mjs — a handset with a red arrow bouncing off
import { P, T, draw } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('G', 'M4.2 3H7.6A1.6 1.6 0 0 1 9.2 4.3L9.8 7.4A1.7 1.7 0 0 1 9.1 9.1L7.6 10.2C8.8 12.9 11.1 15.2 13.8 16.4L14.9 14.9A1.7 1.7 0 0 1 16.6 14.2L19.7 14.8A1.6 1.6 0 0 1 21 16.4V19.8A1.6 1.6 0 0 1 19.3 21.4C10.4 20.9 3.1 13.6 2.6 4.7A1.6 1.6 0 0 1 4.2 3Z', { w: 1.55 }), T('R', 'M21.2 5.4L17.4 9.8L12.8 4.6M12.6 8.6V4.2H17', { t: 3, p: 0.85, cls: 'wm-s' })])
}
