// forge/hand/brutal/music-note.mjs: a solid quaver with a filled flag
import { brutal, p, rot, ci } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VP', [p('M10.6 3.4L13.2 3.4C13.6 6.6 19.4 7.2 19.4 12C19.4 13.8 18.8 15 18 15.8C18 12.4 15.4 11.2 13.2 10.8L13.2 17.6L10.6 17.6Z', 'P', 1.4), p(rot(ci(9, 17.8, 4.3, 3.4), -18, 9, 17.8), 'V')])
}
