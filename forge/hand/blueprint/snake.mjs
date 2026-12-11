// forge/hand/blueprint/snake.mjs — the drafted snake: one clean S-curved body that tapers from the neck to a pointed tail, a small rounded head with an eye and a forked tongue (replaces a heavy boxy S with mid-body pattern dashes).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const f = v => Math.round(v * 100) / 100
const s = p => `${f(p[0])} ${f(p[1])}`

// centre line: cubic segments from the neck (top right) to the tail tip (bottom left)
const SEG = [
  [[15.25, 5.25], [10.5, 5.25], [5, 5], [5, 8.75]],
  [[5, 8.75], [5, 12.25], [9.5, 12.25], [13.25, 12.5]],
  [[13.25, 12.5], [17.25, 12.75], [20.25, 13.5], [20.25, 16.25]],
  [[20.25, 16.25], [20.25, 19.75], [10, 20], [2.75, 17.5]],
]
const bez = (q, t) => { const m = 1 - t; return [0, 1].map(i => m * m * m * q[0][i] + 3 * m * m * t * q[1][i] + 3 * m * t * t * q[2][i] + t * t * t * q[3][i]) }

export default function render() {
  const pts = []
  SEG.forEach((q, k) => { for (let i = k ? 1 : 0; i <= 16; i++) pts.push(bez(q, i / 16)) })
  const n = pts.length, L = [], Rt = []
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
    const w = 1.95 * (1 - Math.pow(i / (n - 1), 3.5)) + 0.05   // half width, tapering to the tail
    L.push([pts[i][0] - dy / l * w, pts[i][1] + dx / l * w]); Rt.push([pts[i][0] + dy / l * w, pts[i][1] - dx / l * w])
  }
  const body = 'M' + L.map(s).join('L') + 'L' + Rt.reverse().map(s).join('L')
    + 'C17 8.25 19.25 8.25 20.25 7C21.25 5.75 21.25 4.5 20.25 3.5C19.25 2.25 17 2.25 15.25 3.3Z'
  return [
    ['path', { d: 'M3 22.2H21M3 21.5V22.8M21 21.5V22.8', ...con(0.5) }],
    ['path', { d: 'M2.35 22.85L3.65 21.55M20.35 22.85L21.65 21.55', ...tick }],
    ['path', { d: body, class: 'wm-k' }],
    // eye and forked tongue
    ['circle', { cx: 18.25, cy: 4.5, r: 0.8, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M21.25 5.25H22L22.75 4.5M22 5.25L22.75 6', 'stroke-width': 0.75, class: 'wm-a' }],
  ]
}
