// forge/hand/coquette/avatar-man-turban.mjs — the man in a turban without the hair bow; coquette stays in the palette and a small
// ribbon-red bow tie at the collar.
import { people, recolor } from '../../styles/_coquette-people.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import * as K from '../../styles/_coquette-kit.mjs'

export default function render(icon) {
  const parts = people(icon).filter(p => !(p.mat === 'bowp' && p.plate === 'deco'))
  parts.push(K.ink('M11.4 7 C10 5.7 8.2 5.9 6.6 7.6 M12.6 7 C14 5.7 15.8 5.9 17.4 7.6', 0.6, { plate: 'A' }), { f: K.disc(12, 7, 1), mat: 'bowp', plate: 'A', ow: 0.35 })
  parts.push(...K.bow(12, 18.9, 0.5, 0, { mat: 'bowp' }))
  return recolor(paint(parts, { cast: 'ink' }), icon)
}
