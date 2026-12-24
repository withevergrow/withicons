// forge/hand/brutal/black-cat.mjs — a sitting halloween cat: tall ears, slit yellow eyes and a hooked tail, all in one violet.
import { P, E, join, draw } from '../../styles/_brutal-hand-3.mjs'

export default () => draw('VYP', [
  { t: P('M15.6 19.4C20.6 19.6 21.4 16.4 19.8 13.8C18.8 12 19.2 10 20.8 9.4'), w: 3.8, c: 'V' },
  { s: P('M6 21.8C5 15 7.4 11 11.4 11C15.4 11 17.8 15 16.8 21.8Z'), c: 'V' }, { i: P('M11.4 17.6V21.6'), w: 1.2 },
  { s: P('M4.8 1.8L9 4.2C10.6 3.8 12.2 3.8 13.8 4.2L18 1.8L17.6 8.2C17.6 11.8 14.8 13.4 11.4 13.4C8 13.4 5.2 11.8 5.2 8.2Z'), c: 'V' },
  { s: join(E(8.7, 8.2, 1.4, 1.6), E(14.1, 8.2, 1.4, 1.6)), c: 'Y', bare: true }, { i: P('M8.7 7.6V8.8M14.1 7.6V8.8'), w: 0.8 },
  { s: P('M10.6 10.3H12.2L11.4 11.3Z'), c: 'P', bare: true },
], { w: 1.35 })
