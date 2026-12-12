// forge/hand/pastel/firecracker.mjs — the pastel firecracker: an upright blush stick with butter end caps and a butter band, a short ink fuse curling off its top (A) into a bold four-point butter spark with short rays, so it reads as a cracker about to pop, not a wand.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: deeper(names), glint }) }

export default function render(icon) {
  const { rr, stroke, poly, star, circle, seg2 } = Prim
  const stick = rr(6.5, 9.5, 13.5, 21.75, 1.6)
  const bands = [rr(6.5, 14.5, 13.5, 16.75, 0.4)]
  const fuse = stroke('M10 9.75 C10 7.5 11.5 6.5 13.75 6.75', 1.5)
  const burst = poly(star(17.25, 5.5, 5, 1.85, 4, -90), 0.9)
  const E = entriesOf([
    ['blush@K', stick],
    ['butter.flat@K', bands],
    ['ink@A', fuse],
        ['butter@A', burst],
    ['butter.flat@deco', circle(21.75, 10.5, 0.9), circle(22, 1.5, 0.75)],
  ], icon)
  return finish(E, ['blush', 'butter', 'peach'])
}
