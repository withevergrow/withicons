// forge/hand/brutal/save-all.mjs: two floppy disks, one behind the other
import { draw, s, i, l, b, A, r } from '../../styles/_brutal-hand-4.mjs'

export default () => {
  const disk = (x, y) => `M${x + 1.5} ${y}H${x + 10.4}L${x + 14} ${y + 3.6}V${y + 12.5}A1.5 1.5 0 0 1 ${x + 12.5} ${y + 14}H${x + 1.5}A1.5 1.5 0 0 1 ${x} ${y + 12.5}V${y + 1.5}A1.5 1.5 0 0 1 ${x + 1.5} ${y}Z`
  return draw([
    A(s(disk(7.4, 2.4), 'T')), s(disk(2.6, 7.2), 'B'), i(r(5.4, 7.2, 6.6, 4, 0.3), 'K', 1.2), b(r(9.2, 8.4, 1.1, 1.9, 0.2)),
    i('M5.2 21.2V16.2A0.8 0.8 0 0 1 6 15.4H13.2A0.8 0.8 0 0 1 14 16.2V21.2Z', 'W', 1.2), l('M7.6 18.3H11.6', 1),
  ], { c: 'BTKW' })
}
