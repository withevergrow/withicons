// forge/hand/brutal/feather.mjs: broad blue quill with a notched vane and a bare tip
import { draw, s, t, l } from '../../styles/_brutal-hand-4.mjs'

export default () => draw([
  t('M8 15.8L3 20.8', 'K', 3), s('M21 3C15 2 9.2 4.2 7 9C5.8 11.8 5.8 14.6 6.4 17.6C9.6 18.2 12.4 18 15 16.6L13.8 14.6L17.6 14.2C19 13 19.8 11.6 20.3 10L18.2 9L21 7.6C21.3 6 21.3 4.6 21 3Z', 'T'),
  l('M6.6 17.4L17 7M9.4 14.4V10.6M12.8 11V7.4', 1.15),
], { c: 'TK' })
