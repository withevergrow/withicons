// forge/hand/gothic/avatar-person-wheelchair.mjs — a person seated in a wheelchair as a window: skin glass head under
// a hair cap, a clothing-glass body and leg, a gilt seat and footrest, a stone frame and a big stone wheel with leaded
// spokes and a gilt hub plus a small caster, glazed like the other avatar-* people (the generated one was brown line art).
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint, setDefaults } from '../../styles/_gothic-paint.mjs'
import { tones } from '../../styles/_people.mjs'

export default function render(icon) {
  const t = tones(icon)
  setDefaults({ c1: t.c1, c2: t.c2, c3: t.c3, c4: t.c4 })
  try {
    const head = g.circle(12, 4.4, 2.6)
    const hair = g.inter(g.circle(12, 4.4, 2.6), g.path('M8.8 1 H15.2 V4.2 C14 3.4 12.6 3.3 11.4 3.6 C10.6 3.9 9.8 4.6 9.4 5.4 L8.8 5.4 Z'))
    const body = g.union(g.stroke([[12, 8.6], [12, 12.6], [15.6, 12.6], [17.4, 17.4]], 3), g.circle(12, 9.6, 1.9))
    const arm = g.stroke([[11.4, 9.4], [9.6, 12], [11.2, 13.4]], 1.7)
    const wheel = [9.2, 16.4, 4.9]
    const spokes = []
    for (let k = 0; k < 4; k++) { const a = (k * 45 + 22.5) * Math.PI / 180, r = 3.8; spokes.push([[wheel[0] - r * Math.cos(a), wheel[1] - r * Math.sin(a)], [wheel[0] + r * Math.cos(a), wheel[1] + r * Math.sin(a)]]) }
    return paint([
      g.stone(g.union(g.seg(8.6, 7.2, 8.6, 13.6, 1.6), g.seg(14.2, 16, 17.8, 20, 1.5), g.seg(13.6, 19.8, 18.4, 19.8, 1.5)), { thin: true, plate: 'A' }),
      g.stone(g.ring(...wheel, 1.9), { thin: true, plate: 'A' }),
      g.lead(spokes, { w: 0.5, plate: 'A' }),
      g.gilt(g.circle(wheel[0], wheel[1], 1.2), { thin: true, glint: false, plate: 'A' }),
      g.glass(body, 'c4', { tracery: 'none', outline: 0.42, dark: 0.3, plate: 'A' }),
      g.glass(arm, 'c4', { tracery: 'none', outline: 0.36, dark: 0.2, plate: 'A' }),
      g.gilt(g.rr(8.4, 13.2, 16, 14.8, 0.7), { thin: true, plate: 'A' }),
      g.gilt(g.rr(16.2, 17.4, 20.2, 18.6, 0.5), { thin: true, glint: false, plate: 'A' }),
      g.stone(g.ring(19.6, 20.2, 1.35, 1.2), { thin: true, plate: 'A' }),
      g.glass(head, 'c1', { tracery: 'none', glow: 0.22, dark: 0.26 }),
      g.glass(hair, 'c2', { tracery: 'none', dark: 0.3, outline: 0.3 }),
    ].flat(Infinity).filter(Boolean))
  } finally { setDefaults(null) }
}
