// forge/hand/sketch/avatar-dino.mjs: a friendly side-view dino in pencil: round head with an eye, long curved neck,
// three clean back plates, two stubby legs and a tapering tail, hatched only on the belly.
const R = v => Math.round(v * 100) / 100
const jit = (d, s, a) => { let i = 0; return d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (m, x, y) => { i++; const n = s + i * 1.7; return `${R(+x + Math.sin(n * 2.3) * a)} ${R(+y + Math.cos(n * 3.1) * a)}` }) }
const BODY = 'M2 18.75 C4.5 18.5 6.5 14 10 13.25 C12.75 12.75 13.75 11 14 8.5 C14.25 5.25 15.75 3.5 18 3.5 C20.25 3.5 21.5 4.75 21.5 6.25 C21.5 7.75 20.5 8.5 19 8.5 L18.25 8.5 C17.25 8.5 17 9.25 17 10.25 C17 12.25 17.5 14.5 17 16.25 C16.75 17.25 16.25 17.75 16 18 L16 21 L13.75 21 L13.75 18.75 C12.5 19 11 19 9.75 18.75 L9.75 21 L7.5 21 L7.5 18.25 C5.75 18.75 3.75 19 2 18.75 Z'
export default function render() {
  return [
    ['path', { d: 'M10.3 18.2l3.4-3.2M12.9 18.3l3-2.8M14.6 15.1l1.6-1.5', 'stroke-width': 0.8, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: jit(BODY, 3, 0.1), class: 'wm-k' }],
    ['path', { d: 'M6.75 15.25L6.6 12.6L8.6 13.95M9.6 13.4L10.25 10.75L11.75 12.75M12.5 12L13.75 9.6L14.1 11.2', class: 'wm-k' }],
    ['path', { d: 'M18.5 5.6l.01.01', 'stroke-width': 1.9, class: 'wm-k' }],
    ['path', { d: 'M20.2 7.1Q20.9 7.2 21.3 6.8', 'stroke-width': 0.8, class: 'wm-k' }],
  ]
}
