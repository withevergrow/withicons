// forge/hand/pastel/globe-lock.mjs — the pastel secure globe: a clear sky globe with a soft grid (meridian, axis, equator and two latitudes) and a small peach padlock (S) tucked on the lower right behind a moat.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { circle, ellipse, cut, seg2, unite, clip, rr, arc } = Prim
  const C = [11, 11], R = 8.75, w = 1.1
  const meridian = cut(ellipse(11, 11, 4 + w / 2, R - 0.3 + w / 2), ellipse(11, 11, 4 - w / 2, R - 0.3 - w / 2))
  const grid = clip(unite(meridian, seg2(11, 2, 11, 20, w), seg2(1, 11, 21, 11, w), seg2(1, 6.5, 21, 6.5, w), seg2(1, 15.5, 21, 15.5, w)), circle(11, 11, R - 0.9))
  const body = rr(14.5, 16.25, 21.5, 21.75, 1.5)
  const shackle = arc(18, 16.25, 2.1, 180, 360, 1.6)
  const moat = unite(rr(13.25, 15, 22.75, 23, 2.6), arc(18, 16.25, 2.1, 180, 360, 1.6 + 2.5))
  const E = entriesOf([
    ['sky@K', circle(...C, R)],
    ['ink@A', grid],
    ['cut', moat],
    ['peach.flat@S', shackle],
    ['peach@S', body],
    ['ink@S', circle(18, 18.6, 0.85), seg2(18, 18.6, 18, 20, 0.9)],
  ], icon)
  return finish(E, ['sky', 'peach']).map(([tag, a, ...rest]) =>
    a && a.class === 'wm-a' && typeof a.fill === 'string' && a.fill.startsWith('var(--with-pastel-ink')
      ? [tag, { ...a, fill: 'var(--with-pastel-edge, #7DAEEA)' }, ...rest] : [tag, a, ...rest])
}
