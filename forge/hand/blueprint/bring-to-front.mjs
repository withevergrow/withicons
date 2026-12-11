// forge/hand/blueprint/bring-to-front.mjs — the drafted bring-to-front: a whole front square, hatched as a solid section, over a back square whose hidden corner is cut away short of the front edge (replaces overlapping outlines where it was unclear which one was in front).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const f = v => Math.round(v * 100) / 100

export default function render() {
  // 45-degree section hatching inside the front square (inset clear of its outline)
  const lo = 11.9, hi = 19.6
  let h = ''
  for (let c = 2 * lo + 1.6; c < 2 * hi - 0.5; c += 2.4) {
    const x0 = Math.max(lo, c - hi), x1 = Math.min(hi, c - lo)
    if (x1 - x0 > 0.4) h += `M${f(x0)} ${f(c - x0)}L${f(x1)} ${f(c - x1)}`
  }
  return [
    // back square, its hidden corner cut away
    ['path', { d: 'M14 8.25V4.75A1.75 1.75 0 0 0 12.25 3H4.75A1.75 1.75 0 0 0 3 4.75V12.25A1.75 1.75 0 0 0 4.75 14H8.25', class: 'wm-a' }],
    // front square
    ['path', { d: 'M11.75 10H19.25A1.75 1.75 0 0 1 21 11.75V19.25A1.75 1.75 0 0 1 19.25 21H11.75A1.75 1.75 0 0 1 10 19.25V11.75A1.75 1.75 0 0 1 11.75 10Z', class: 'wm-k' }],
    ['path', { d: h, 'stroke-width': 0.75, class: 'wm-k' }],
    // corner marks of the hidden outline
    ['path', { d: 'M14 9.25V8.75M9.25 14H8.75', ...con(0.5) }],
  ]
}
