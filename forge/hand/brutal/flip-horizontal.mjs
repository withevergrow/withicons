// forge/hand/brutal/flip-horizontal.mjs: two mirrored triangles either side of a dashed axis
import { draw, s, t } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  s('M8.4 3.6V20.2H1.6Z', 'V'), s('M15.6 3.6V20.2H22.2Z', 'T'),
  t('M12 3.2V5M12 10.8V13M12 18.8V20.6', 'P', 3.1, { w: 0.9 }),
], { w: 1.3 })
