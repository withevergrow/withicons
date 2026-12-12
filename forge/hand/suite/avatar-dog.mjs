// forge/hand/suite/avatar-dog.mjs — a puppy face: a round blue head with two long floppy ears set apart in violet, clear eyes with pupils, a light muzzle with a dark nose, a smile and a little tongue.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'avatar-dog'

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

const EAR = v('c2', '#7B61F0'), MUZ = v('c3', '#F2F7FF'), DARK = v('c4', '#0B1E5B'), TONGUE = v('accent', '#FF7A3D')

export default function render() {
  const head = 'M12 4C16.1 4 18.6 7.1 18.6 11.4V13.6C18.6 17.7 15.8 20.8 12 20.8C8.2 20.8 5.4 17.7 5.4 13.6V11.4C5.4 7.1 7.9 4 12 4Z'
  const earL = 'M7.2 5.2C4.6 4.4 2.2 6 1.8 9.2C1.5 11.8 2.2 14.6 3.6 15.6C4.6 16.3 5.6 15.6 5.8 14.2L6.4 9.6C6.6 8 7 6.6 7.2 5.2Z'
  const earR = 'M16.8 5.2C19.4 4.4 21.8 6 22.2 9.2C22.5 11.8 21.8 14.6 20.4 15.6C19.4 16.3 18.4 15.6 18.2 14.2L17.6 9.6C17.4 8 17 6.6 16.8 5.2Z'
  const ears = earL + earR
  const muzzle = ell(12, 16.4, 3.6, 2.9)
  return [
    ['defs', {}, [lipG(0, col('c1')), lipG(1, EAR), sheenG(2, 1.8, 4, 22.2, 20.8)]],
    P(down(ears, 0.6), { fill: url(1) }, 'wm-shadow'),
    P(ears, { fill: EAR }),
    P(ears, { fill: url(2) }),
    P(down(head, 0.6), { fill: url(0) }, 'wm-shadow'),
    P(head, { fill: col('c1') }),
    P(muzzle, { fill: MUZ }),
    P(head, { fill: url(2) }),
    // eyes
    P(circ(9.2, 11.3, 1.25) + circ(14.8, 11.3, 1.25), { fill: col('edge') }, 'wm-a'),
    P(circ(9.35, 11.45, 0.7) + circ(14.95, 11.45, 0.7), { fill: DARK }, 'wm-a'),
    // tongue, nose, mouth
    P('M11.1 17.9H12.9V19A0.9 0.9 0 0 1 11.1 19Z', { fill: TONGUE }),
    P('M10.6 14.2H13.4C13.9 14.2 14.1 14.7 13.8 15.1L12.6 16.2C12.25 16.5 11.75 16.5 11.4 16.2L10.2 15.1C9.9 14.7 10.1 14.2 10.6 14.2Z', { fill: DARK }),
    P('M12 16.3V17.1M9.9 17.2C10.6 18.1 11.4 18.1 12 17.3C12.6 18.1 13.4 18.1 14.1 17.2', { ...ST(DARK, 0.8, 0.85) }),
    P('M7.4 8.2A5 5 0 0 1 9.6 5.4', { ...ST(col('shine'), 1, 0.55) }, 'wm-shine'),
  ]
}
