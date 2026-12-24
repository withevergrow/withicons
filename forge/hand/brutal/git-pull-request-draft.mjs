// forge/hand/brutal/git-pull-request-draft.mjs: a merged branch and a second one still drawn in dots
import { draw, s, t, A, c } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([t('M5.8 6V18', 'K', 3.6), s(c(5.8, 5.4, 2.8), 'G'), s(c(5.8, 18.6, 2.8), 'G'), s(c(18.2, 18.6, 2.8), 'G'), A(s(c(18.2, 4.6, 1.9), 'Y')), A(s(c(18.2, 11.2, 1.9), 'Y'))], { c: 'GKY' })
