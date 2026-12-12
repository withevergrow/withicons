// skeuo / shankh: a cream-white conch held on the diagonal: a pointed spire at the top left wound in stepped whorls,
// a plump body and a flared pink lip opening along its lower side, tapering to the siphon at the bottom right.
// The generated purple blob had no conch silhouette and no spiral.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, contact, farBand, litBand, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const shape = d => F.exact(F.region(parsePath(d).map(s => s.pts), R), R)
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const join = (...G) => G.reduce((a, b) => F.union(a, b), F.field(R))

const n = x => +x.toFixed(2)
// local frame: u runs from the spire tip down the shell's axis, w across it (+ = upper right side)
const O = [3.1, 2.8], U = [0.78, 0.78], W = [0.78, -0.78]
const P = ([u, w]) => [n(O[0] + u * U[0] + w * W[0]), n(O[1] + u * U[1] + w * W[1])]
// a smooth closed curve through midpoints, each vertex a control point (sharp=true keeps the vertex as a corner)
const smooth = pts => {
  const q = pts.map(P), m = (a, b) => [n((a[0] + b[0]) / 2), n((a[1] + b[1]) / 2)]
  let d = `M${m(q.at(-1), q[0]).join(' ')}`
  for (let i = 0; i < q.length; i++) d += `Q${q[i].join(' ')} ${m(q[i], q[(i + 1) % q.length]).join(' ')}`
  return d + 'Z'
}
const SHELL = { c: '#FBF5E6', ink: '#7A6650', f: 'ceramic' }
const LIP = { c: '#F8BBD0', ink: '#8A3A55', f: 'gloss' }
const OUTLINE = [[-0.2, 0], [1.4, 1.1], [2.3, 0.9], [3.8, 2.3], [4.7, 2.1], [6.4, 3.9], [7.4, 3.8], [9.4, 5.8], [12.4, 6.6], [15.6, 5.6],
  [18.6, 3.4], [21.4, 1.1], [22.8, 0.1], [21.6, -1], [19.2, -3.2], [16.4, -6.6], [12.4, -8], [9, -7], [7.4, -3.9], [6.4, -3.9],
  [4.7, -2.1], [3.8, -2.3], [2.3, -0.9], [1.4, -1.1]]
const OPEN = [[8.9, -5.9], [12.4, -7.1], [16, -5.8], [18.8, -2.9], [20.6, -1], [17.6, -1.2], [13.4, -1.8], [10.2, -3.4]]
const SUTURES = [[2.3, 1.1], [4.7, 2.3], [7.4, 4]]

export default function render() {
  const out = new Out()
  const body = shape(smooth(OUTLINE)), mouth = shape(smooth(OPEN))
  out.cls = 'wm-shadow'
  castShadow(out, body, body)
  out.cls = 'wm-k'
  piece(out, body, 'c1', SHELL)
  // whorl sutures and two body ridges: debossed grooves with a lit lip
  const lines = [
    ...SUTURES.map(([u, w]) => { const a = P([u, w]), c = P([u + 0.9, 0]), b = P([u, -w]); return `M${a.join(' ')}Q${c.join(' ')} ${b.join(' ')}` }),
    `M${P([9.6, 4.6]).join(' ')}Q${P([14, 3.2]).join(' ')} ${P([19.4, 1.4]).join(' ')}`,
    `M${P([10.4, 1.6]).join(' ')}Q${P([14.4, 0.8]).join(' ')} ${P([18.4, -0.2]).join(' ')}`,
  ]
  const g = F.intersect(join(...lines.map(d => rod(d, 0.55))), F.offset(F.copy(body), 0.35))
  out.fill(g, v('ink', SHELL.ink), 0.5)
  const lip = F.intersect(F.subtract(F.move(g, -0.3, -0.3), g), F.copy(body))
  out.fill(lip, v('shine', '#FFFFFF'), 0.9)
  out.cls = 'wm-a'
  piece(out, mouth, 'c2', LIP, { noHot: true })
  out.fill(F.intersect(litBand(mouth, 1.1), F.offset(F.copy(mouth), 0.3)), v('shadow', '#15110D'), 0.22)
  return out.nodes
}
