// forge/hand/coquette/scan-qr-code.mjs — a QR code inside four blush scan corners: three finder squares and red modules
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  const f = [[6, 6], [13, 6], [6, 13]]
  return paint([
    k.body(k.union(...[[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => { const X = v => 12 + a * (v - 12), Y = v => 12 + b * (v - 12); return k.tube(`M${X(2.9)} ${Y(7)} V${Y(4.9)} Q${X(2.9)} ${Y(2.9)} ${X(4.9)} ${Y(2.9)} H${X(7)}`, 2.3) }))),
    k.rose(k.union(...f.map(([x, y]) => k.rr(x, y, x + 5.2, y + 5.2, 1.3))), { plate: 'K' }),
    k.cream(k.union(...f.map(([x, y]) => k.rr(x + 1.5, y + 1.5, x + 3.7, y + 3.7, 0.5))), { ow: 0.4 }),
    k.satin(k.union(k.rr(13, 13, 15.1, 15.1, 0.5), k.rr(16.2, 16.2, 18.3, 18.3, 0.5), k.rr(16.4, 13, 18.3, 14.9, 0.5), k.rr(13, 16.4, 14.9, 18.3, 0.5)), { plate: 'K', ow: 0.45 }),
  ].flat(Infinity).filter(Boolean))
}
