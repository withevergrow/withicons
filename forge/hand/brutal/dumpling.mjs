// forge/hand/brutal/dumpling.mjs — a half-moon jiaozi with a crimped golden crest, sitting in a blue dish.
import { P, C, join, draw } from '../../styles/_brutal-hand-3.mjs'

const crest = Array.from({ length: 9 }, (_, k) => { const a = Math.PI * (1.02 + 0.96 * k / 8); return C(12 + 8.3 * Math.cos(a), 14.6 + 8.6 * Math.sin(a), 1.9) }).flat()
export default () => draw('CBH', [
  { s: P('M1.9 16.4H22.1C21.4 19.8 18.4 21.8 15 21.8H9C5.6 21.8 2.6 19.8 1.9 16.4Z'), c: 'B' },
  { s: join(crest, P('M3.8 14.8C3.8 9.6 7.4 6 12 6C16.6 6 20.2 9.6 20.2 14.8C20.2 17.6 3.8 17.6 3.8 14.8Z')), c: 'H' },
  { s: P('M4.2 15.4C4.2 10.8 7.8 8.4 12 8.4C16.2 8.4 19.8 10.8 19.8 15.4C19.8 18.4 4.2 18.4 4.2 15.4Z'), c: 'C' },
  { i: P('M7.4 10.2L8.4 12.4M10.5 8.8L10.9 11.6M13.5 8.8L13.1 11.6M16.6 10.2L15.6 12.4'), w: 1.05 },
], { w: 1.25, hex: { H: '#F4C67C' } })
