// forge/hand/brutal/burger.mjs — a stacked hamburger: seeded bun, lettuce, tomato, melting cheese, patty, heel
import { P, C, draw, box, ell, turn } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([
    P('O', 'M3.2 17.2H20.8V18.4A3.2 3.2 0 0 1 17.6 21.6H6.4A3.2 3.2 0 0 1 3.2 18.4Z'),
    P('N', box(2.1, 13.8, 19.8, 3.9, 1.9)),
    P('Y', 'M3 12.4H21L17.6 13.9L14.8 16.4L11.6 13.9H4.6Z'),
    P('G', 'M2.9 9.6H21.1C22.4 10.6 22 12.8 20.4 12.8C19.1 12.8 19 11.9 17.8 11.9C16.6 11.9 16.4 13 15 13C13.6 13 13.4 11.9 12 11.9C10.6 11.9 10.4 13 9 13C7.6 13 7.4 11.9 6.2 11.9C5 11.9 4.9 12.8 3.6 12.8C2 12.8 1.6 10.6 2.9 9.6Z', { cls: 'wm-a' }),
    P('O', 'M2.8 9C2.8 5 6.8 2.4 12 2.4C17.2 2.4 21.2 5 21.2 9A1 1 0 0 1 20.2 10H3.8A1 1 0 0 1 2.8 9Z', { in: [
      C('W', turn(ell(7.6, 6.4, 1.05, 0.62), -35, 7.6, 6.4)), C('W', ell(12, 4.9, 1.05, 0.62)), C('W', turn(ell(16.4, 6.4, 1.05, 0.62), 35, 16.4, 6.4)), C('W', ell(12, 7.7, 1.05, 0.62))] }),
  ], { w: 1.3 })
}
