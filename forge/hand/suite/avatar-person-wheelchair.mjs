// forge/hand/suite/avatar-person-wheelchair.mjs — a person seated in a wheelchair, side view facing right, in bold filled planes: head with hair, a clothed torso and bent leg, an orange chair back and seat, a big wheel disc with a hub, a footrest and a front caster.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'avatar-person-wheelchair'

const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const v = (role, hex) => hex ? `var(--with-suite-${role}, ${hex})` : col(role)
const stp = (offset, c, op) => ['stop', op == null ? { offset, 'stop-color': c } : { offset, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, c) => lin(n, 0, -40, 0, 80, [stp(0, c), stp(1, col('shadow'))])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stp(0, col('shine'), 0.3), stp(0.5, col('shine'), 0), stp(0.5, col('shadow'), 0), stp(1, col('shadow'), 0.24)])
const r2 = x => Math.round(x * 100) / 100
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < n.length; i++) if (NY[c].includes(i % NN[c])) n[i] = r2(n[i] + dy)
  return c + n.join(' ')
})
const circ = (x, y, r) => `M${r2(x - r)} ${y}A${r} ${r} 0 1 1 ${r2(x + r)} ${y}A${r} ${r} 0 1 1 ${r2(x - r)} ${y}Z`
const ell = (x, y, rx, ry) => `M${r2(x - rx)} ${y}A${rx} ${ry} 0 1 1 ${r2(x + rx)} ${y}A${rx} ${ry} 0 1 1 ${r2(x - rx)} ${y}Z`
const rrect = (x0, y0, x1, y1, r) => `M${r2(x0 + r)} ${y0}H${r2(x1 - r)}A${r} ${r} 0 0 1 ${x1} ${r2(y0 + r)}V${r2(y1 - r)}A${r} ${r} 0 0 1 ${r2(x1 - r)} ${y1}H${r2(x0 + r)}A${r} ${r} 0 0 1 ${x0} ${r2(y1 - r)}V${r2(y0 + r)}A${r} ${r} 0 0 1 ${r2(x0 + r)} ${y0}Z`
const P = (d, attrs, cls = 'wm-k') => ['path', { d, ...attrs, class: cls }]
const ST = (c, w, op) => ({ stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) })

const SKIN = v('c1', '#EEBF98'), HAIR = v('c2', '#6E4428'), CLOTH = v('c4', '#22A495'), CHAIR = v('accent', '#FF7A3D')

export default function render() {
  const head = circ(10.6, 3.9, 2.4)
  const hair = 'M8.2 3.8C8.2 2.2 9.3 1.4 10.7 1.4C12 1.4 13.1 2.1 13 3.3C11.9 2.9 10.7 3.2 10.1 4C9.7 4.6 9.6 5.3 9.7 5.9C8.8 5.6 8.2 4.8 8.2 3.8Z'
  const body = 'M7.6 9.1A2.4 2.4 0 0 1 10 6.7H10.8A2.4 2.4 0 0 1 13.2 9.1V11.4H16.4A1.6 1.6 0 0 1 17.9 12.6L19.1 17.8A1.3 1.3 0 0 1 16.6 18.4L15.6 14.4H9.8A2.2 2.2 0 0 1 7.6 12.2Z'
  const chair = 'M4.8 6.6A1 1 0 0 1 6.8 6.6V12.9H15.8A1 1 0 0 1 15.8 14.9H5.8A1 1 0 0 1 4.8 13.9Z'
  const wheel = circ(9.3, 17.2, 4.8)
  return [
    ['defs', {}, [lipG(0, CHAIR), lipG(1, CLOTH), sheenG(2, 4, 6, 19, 22), lin(3, 8, 1.6, 13, 7, [stp(0, v('tint', '#FBE4D2')), stp(0.55, SKIN), stp(1, v('shadow', '#A9714C'))])]],
    // chair back + seat (behind the body)
    P(down(chair, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(chair, { fill: CHAIR }),
    P(chair, { fill: url(2) }),
    // body: torso, thigh, shin
    P(down(body, 0.5), { fill: url(1) }, 'wm-shadow'),
    P(body, { fill: CLOTH }),
    P(body, { fill: url(2) }),
    // head + hair
    P(head, { fill: url(3) }),
    P(hair, { fill: HAIR }),
    // footrest + caster
    P('M16.4 20.1H20.2', { ...ST(CHAIR, 1.5) }),
    P(circ(18, 20.9, 1.1), { fill: CHAIR }),
    // big wheel: thick ring + hub
    P(down(wheel, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(wheel + circ(9.3, 17.2, 2.7), { fill: CHAIR, 'fill-rule': 'evenodd' }),
    P(wheel + circ(9.3, 17.2, 2.7), { fill: url(2), 'fill-rule': 'evenodd' }),
    P(circ(9.3, 17.2, 1.3), { fill: CHAIR }),
    P('M5.9 15.2A4 4 0 0 1 8 13.1', { ...ST(col('shine'), 0.9, 0.6) }, 'wm-shine'),
  ]
}
