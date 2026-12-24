// forge/hand/coquette/scan-eye.mjs — a lashed eye with a rose iris inside rose scan corners; the old pupil was an empty ring
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.tube('M2.8 7.4 V5 A2.2 2.2 0 0 1 5 2.8 H7.4 M16.6 2.8 H19 A2.2 2.2 0 0 1 21.2 5 V7.4 M21.2 16.6 V19 A2.2 2.2 0 0 1 19 21.2 H16.6 M7.4 21.2 H5 A2.2 2.2 0 0 1 2.8 19 V16.6', 2.2), { plate: 'K' }),
    k.ink('M7.4 9.2 L6.2 7.4 M12 7.8 V5.6 M16.6 9.2 L17.8 7.4', 0.95, { plate: 'A' }),
    k.cream(k.path('M3.8 12.8 C6.2 9 9 7.4 12 7.4 C15 7.4 17.8 9 20.2 12.8 C17.8 16.4 15 18 12 18 C9 18 6.2 16.4 3.8 12.8 Z'), { plate: 'A' }),
    k.rose(k.disc(12, 12.6, 3.6), { ow: 0.45 }),
    k.fill(k.disc(12, 12.6, 1.7), 'ink', { plate: 'A' }), k.fill(k.disc(11.1, 11.6, 0.75), 'edge', { plate: 'A' }),
  ].flat(Infinity).filter(Boolean))
}
