// forge/hand/coquette/avatar-older-man.mjs: the older man keeps his silver side hair and moustache; the ribbon is now his bow tie
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { people, recolor } from '../../styles/_coquette-people.mjs'

const parts = icon => {
  return [people(icon).slice(0, -3), k.bow(12, 17.6, 0.55, 0, { mat: 'bowp' })]
}
export default function render(icon) {
  return recolor(paint(parts(icon).flat(Infinity).filter(Boolean), { cast: 'ink' }), icon)
}
