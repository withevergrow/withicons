// forge/hand/anime/roller-coaster.mjs - a sakura ladder track (two rails and ties) running hill, dip, hill over sky
// support posts on a leaf ground rail, with a little gold cart cresting the first hill (the cart nudges along).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const bez = (p0, p1, p2, p3, n = 18) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n, u = 1 - t
  return [0, 1].map(a => u * u * u * p0[a] + 3 * u * u * t * p1[a] + 3 * u * t * t * p2[a] + t * t * t * p3[a])
})
export default function render(icon) {
  const top = [...bez([1.4, 16.4], [4.4, 16.4], [4.6, 7.6], [8.6, 7.6]), ...bez([8.6, 7.6], [12.6, 7.6], [12.2, 16.6], [16, 16.6]).slice(1), ...bez([16, 16.6], [19.2, 16.6], [19.6, 10.6], [22.6, 10.6]).slice(1)]
  const nrm = i => { const a = top[Math.max(0, i - 1)], b = top[Math.min(top.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l] }
  const D = 2.3
  const low = top.map((p, i) => { const n = nrm(i); return [p[0] + n[0] * D, p[1] + n[1] * D] })
  const ties = []
  for (let i = 1; i < top.length - 1; i += 2) ties.push([top[i], low[i]])
  const yAt = x => { for (let i = 1; i < low.length; i++) if (low[i][0] >= x) { const [a, b] = [low[i - 1], low[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]) } return 12 }
  const posts = [4.6, 8.6, 13.4, 19.8].map(x => [[x, yAt(x)], [x, 20.2]])
  const band = k.stroke(top.map((p, i) => [(p[0] + low[i][0]) / 2, (p[1] + low[i][1]) / 2]), D)
  return compose([
    k.tube(posts, 'c1', { w: 1.2, ol: 0.42 }),
    k.tube([[[4.6, 15.4], [8.6, 12.4]], [[13.4, 18.6], [19.8, 15.6]]], 'c1', { w: 0.8, ol: 0.34, shade: 0 }),
    k.surf(k.rr(1.6, 19.8, 22.4, 21.6, 0.9), 'c4', { shine: 'none', ol: 0.45 }),
    k.paint(band, 'tint'),
    k.ink(ties, { w: 0.55, taper: false, shift: 0 }),
    k.tube([top, low], 'c2', { w: 0.8, ol: 0.32, shade: 0 }),
    k.surf(k.join(k.circle(6.8, 6.6, 0.85), k.circle(10.4, 6.6, 0.85)), 'ink', { part: 's', shine: 'none', ol: 0.3 }),
    k.surf(k.path('M5.4 3.4 H10.4 L12.4 2.6 C12.8 2.5 13 2.8 12.9 3.2 L12.2 5.4 C12.1 5.9 11.7 6.2 11.2 6.2 H6.2 C5.6 6.2 5.2 5.8 5.1 5.2 L4.8 4.1 C4.7 3.7 5 3.4 5.4 3.4 Z'), 'c3', { part: 's', shineSize: 0.6 }),
    k.paint(k.rr(6, 4.4, 11.4, 5, 0.3), 'accent', { part: 's', op: 0.85 }),
  ], { seed: icon.name })
}
