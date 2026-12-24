// forge/hand/brutal/git-pull-request-closed.mjs: two branches; a red cross shuts the incoming one
import { draw, s, t, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([t('M5.8 6V18M18.2 12V18', 'K', 3.6), s(c(5.8, 5.4, 2.8), 'G'), s(c(5.8, 18.6, 2.8), 'G'), s(c(18.2, 18.6, 2.8), 'G')],
  { c: 'GKR', s: [t('M15.4 3.6L21 9.2M21 3.6L15.4 9.2', 'R', 3.9)] })
