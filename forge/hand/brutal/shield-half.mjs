// forge/hand/brutal/shield-half.mjs: shield with one blue half and one white half
import { draw, s, i } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([s('M12 2.4L20 5.4V11.4C20 16.4 16.8 19.9 12 21.7C7.2 19.9 4 16.4 4 11.4V5.4Z', 'W'), i('M12 2.4V21.7C7.2 19.9 4 16.4 4 11.4V5.4Z', 'B', 1.45)], { c: 'BW' })
