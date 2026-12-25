// forge/hand/brutal/folders.mjs: an orange folder tucked behind a yellow one
import { draw, s, A, folder } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([A(s(folder(6.4, 3, 15, 12.4), 'O')), s(folder(2.6, 8, 15.4, 12.8), 'Y')], { c: 'YO' })
