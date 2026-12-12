// forge/hand/duo/plumbob.mjs: a plumbob gem: a wide diamond with a short upper pyramid and a long lower point, the left facets tinted deeper, split by one centre line.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const GEM = 'M12 2.5 L19 9.5 L12 21.5 L5 9.5 Z'
export default function render() {
  return [
    ['path', { d: GEM, ...TONE, class: 'wm-k' }],
    ['path', { d: 'M12 2.5 L5 9.5 L12 21.5 Z', ...TONE, class: 'wm-k' }],
    ['path', { d: GEM, class: 'wm-k' }],
    ['path', { d: 'M12 2.5 V21.5', stroke: ACC, class: 'wm-k' }],
  ]
}
