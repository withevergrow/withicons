// forge/hand/brutal/unlink.mjs: two links pulled apart with a red snap
import { brutal, t, s } from '../../styles/_brutal-hand-1.mjs'

export default function render() {
  return brutal('VTR', [t('M12.8 7.4L14.9 5.3A3.6 3.6 0 0 1 20 10.4L17.6 12.6', 'V', 2.3, 1.25), t('M11.2 16.6L9.1 18.7A3.6 3.6 0 0 1 4 13.6L6.4 11.4', 'T', 2.3, 1.25), s(t('M7.6 4L8.4 6.4M4 7.6L6.4 8.4M16.4 20L15.6 17.6M20 16.4L17.6 15.6', 'R', 1.5, 1.05))])
}
