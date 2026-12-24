// forge/hand/brutal/puzzle-piece.mjs — a single jigsaw piece with two knobs and one socket
import { P, draw, move } from '../../styles/_brutal-hand-2.mjs'
export default function render() {
  return draw([P('G', move('M4.4 8H8.2C9.2 8 9.3 7.2 8.8 6.5A3 3 0 1 1 13.8 6.5C13.3 7.2 13.4 8 14.4 8H16.4A1.4 1.4 0 0 1 17.8 9.4V11.2C17.8 12.2 18.4 12.3 19 11.9A2.9 2.9 0 1 1 19 16.7C18.4 16.3 17.8 16.4 17.8 17.4V19.8A1.4 1.4 0 0 1 16.4 21.2H4.4A1.4 1.4 0 0 1 3 19.8V16.9C3 16.1 3.6 16 4.2 16.4A2.4 2.4 0 1 0 4.2 12.4C3.6 12.8 3 12.7 3 11.9V9.4A1.4 1.4 0 0 1 4.4 8Z', { x: -0.9, y: 0.2, k: 0.94 }), { w: 1.55 })])
}
