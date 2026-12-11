// forge/hand/sketch/crutch.mjs — a forearm crutch leaning 15 degrees: straight shaft, open C arm cuff set back from the
// shaft, a pill hand grip sticking forward and a hatched rubber foot, replacing the goblet-like generated cluster.
const r2 = n => Math.round(n * 100) / 100
const map = (d, f) => d.replace(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g, (_, x, y) => { const [a, b] = f(+x, +y); return `${r2(a)} ${r2(b)}` })
// drawn upright, then leaned 15 degrees about (12, 12)
const C = Math.cos(15 * Math.PI / 180), S = Math.sin(15 * Math.PI / 180)
const lean = d => map(d, (x, y) => [12 + (x - 12) * C - (y - 12) * S, 12 + (x - 12) * S + (y - 12) * C])
const ghost = (d, dx, dy) => map(d, (x, y) => [x + dx + (y - 12) * 0.012, y + dy - (x - 12) * 0.012])
const SHAFT = 'M12 18.4Q12.1 13.5 12 9.6Q11.7 7.9 11.2 6.9'
const CUFF = 'M12.6 1.9Q10.2 1.2 8.9 2.9Q8 4.6 9.2 5.9Q10.6 7.1 12.6 6.3'
const GRIP = 'M12.6 9.1Q15 9 16.6 9.15Q17.6 9.5 17.6 10.2Q17.5 10.9 16.6 11.1Q15 11.2 12.4 11.05'
const FOOT = 'M10.9 18.5Q12 18.3 13.1 18.5Q13.35 20 13.2 21.2Q12 21.55 10.8 21.25Q10.65 20 10.9 18.5'
const BODY = lean(SHAFT + CUFF + GRIP + FOOT)
export default function render() {
  return [
    ['path', { d: lean('M11.5 21L12.7 19.6M12 21.3L13 20.1'), 'stroke-width': 0.8, 'stroke-opacity': 0.5 }],
    ['path', { d: ghost(BODY, 0.3, -0.3), 'stroke-width': 0.5, 'stroke-opacity': 0.5, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
  ]
}
