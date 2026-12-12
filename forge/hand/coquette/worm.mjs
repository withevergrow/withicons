// forge/hand/coquette/worm.mjs — a curving blush earthworm tapering to its tail, with wine ring lines, a rose saddle band, a rounded raised head with one small eye and a tiny bow tied on the tail; replaces a tilted blob under a bow that read as a sausage.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const SPINE = 'M4.4 18.4 C6.4 20.2 9.4 19.8 11 17.2 C12.6 14.6 15.4 14 17.2 15 C19.6 16.2 20.6 12.4 18.8 9.2'
export default function render() {
  const pts = k.along(SPINE, 0.4)
  const n = pts.length - 1
  const body = k.union(pts.map(([x, y], i) => k.disc(x, y, 1.45 + 1.05 * Math.pow(i / n, 0.5))))
  const ringAt = (f, w) => { const i = Math.round(n * f), [x, y] = pts[i], [a, b] = pts[i + 1], dx = a - x, dy = b - y, l = Math.hypot(dx, dy), nx = -dy / l * w, ny = dx / l * w; return 'M' + (x + nx).toFixed(2) + ' ' + (y + ny).toFixed(2) + ' L' + (x - nx).toFixed(2) + ' ' + (y - ny).toFixed(2) }
  const at = f => pts[Math.round(n * f)]
  const saddle = k.inter(k.union(k.disc(...at(0.6), 1.3), k.disc(...at(0.66), 1.3)), k.inset(body, 0.55))
  return paint([[
    k.body(body),
    k.fill(saddle, 'c2'),
    k.ink([ringAt(0.18, 1.8), ringAt(0.3, 2), ringAt(0.42, 2.2), ringAt(0.52, 2.2), ringAt(0.77, 2.4)].join(' '), 0.5),
    k.fill(k.disc(19.8, 9.4, 0.6), 'ink'),
    k.bow(4.2, 18.2, 0.42, -20),
  ]].flat(Infinity).filter(Boolean))
}
