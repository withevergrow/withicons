// forge/hand/coquette/avatar-man-cap.mjs — the man in a cap without the hair bow; coquette stays in the palette and a small
// ribbon-red bow tie at the collar.
import { people, recolor } from '../../styles/_coquette-people.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import * as K from '../../styles/_coquette-kit.mjs'

export default function render(icon) {
  const parts = people(icon).filter(p => !(p.mat === 'bowp' && p.plate === 'deco'))
  parts.push(K.ink('M12 5.6 C10.7 6.6 10.1 8 10.1 9.8 M12 5.6 C13.3 6.6 13.9 8 13.9 9.8', 0.5, { plate: 'A' }))
  parts.push(...K.bow(12, 18.9, 0.5, 0, { mat: 'bowp' }))
  return recolor(paint(parts, { cast: 'ink' }), icon)
}
