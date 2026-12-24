// forge/hand/brutal/chart-candlestick.mjs — three candles, green up, red down, green up, with clear wicks.
import { P, R, draw } from '../../styles/_brutal-hand-3.mjs'

const candle = (x, y0, y1, a, b, c) => [{ t: P(`M${x} ${y0}V${y1}`), w: 3.1, c: 'K' }, { s: R(x - 2.3, a, 4.6, b - a, 1), c }]
export default () => draw('GRK', [
  ...candle(5, 7, 19.6, 10, 16.4, 'G'), ...candle(12, 3.4, 16.4, 6, 12.8, 'R'), ...candle(19, 5, 20.4, 7.6, 17.4, 'G'),
], { w: 1.1 })
