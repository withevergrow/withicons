// forge/hand/duo/sky-lantern.mjs: a sky lantern: a tinted paper lantern, wide and rounded at the top and narrowing to an open base, an accent flame glowing inside at the base; no dangling strings, which made it read as a chair or a lamp post.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M7.5 3 H16.5 A3 3 0 0 1 19.45 6.5 L17.25 20 H6.75 L4.55 6.5 A3 3 0 0 1 7.5 3 Z'
const FLAME = 'M12 12.25 C13.5 13.75 14 15 14 16 A2 2 0 0 1 10 16 C10 15 10.5 13.75 12 12.25 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE }],
    ['path', { d: BODY }],
    ['path', { d: FLAME, ...TONE, class: 'wm-a' }],
    ['path', { d: FLAME, stroke: ACC, class: 'wm-a' }],
  ]
}
