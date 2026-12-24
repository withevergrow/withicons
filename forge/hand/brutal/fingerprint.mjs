// forge/hand/brutal/fingerprint.mjs — a violet fingertip pad with bold, evenly spaced ridges.
import { P, sm, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('V', [
  { s: P('M12 1.9C17.4 1.9 20.6 5.8 20.6 11V13.4C20.6 18.8 17.2 22 12 22C6.8 22 3.4 18.8 3.4 13.4V11C3.4 5.8 6.6 1.9 12 1.9Z'), c: 'V' },
  { i: P('M6.3 15.6V11C6.3 7.2 8.6 4.8 12 4.8C15.4 4.8 17.7 7.2 17.7 11V14.6M9.2 18.6C8.9 17.4 9.1 13.8 9.1 11.2C9.1 9 10.2 7.6 12 7.6C13.8 7.6 14.9 9 14.9 11.2V14.4C14.9 16.4 14.7 17.8 14.2 19M12 10.8V14.6C12 16.4 11.9 17.8 11.7 19.2'), w: 1.2, out: true, flat: true, g: 'a' },
], { w: 1.35 })
