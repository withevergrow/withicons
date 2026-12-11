// forge/hand/duo/git-cherry-pick.mjs: git cherry-pick: a main line with two tinted commits, a branch curving off to a commit on the right and an accent arrow carrying that commit back down onto the main line.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const node = (x, y, r) => `M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`
const TOP = node(6, 5.5, 2.5), LOW = node(6, 18.5, 2.5), PICK = node(18, 6.5, 2.5)
export default function render() {
  return [
    ['path', { d: TOP, ...TONE, class: 'wm-k' }],
    ['path', { d: LOW, ...TONE, class: 'wm-a' }],
    ['path', { d: PICK, ...TONE, class: 'wm-s' }],
    ['path', { d: TOP, class: 'wm-k' }],
    ['path', { d: 'M6 8 V16', class: 'wm-k' }],
    ['path', { d: 'M6 13 C6 9.5 9.5 6.5 15.5 6.5 M18 2.5 V4', class: 'wm-k' }],
    ['path', { d: LOW, class: 'wm-a' }],
    ['path', { d: PICK, class: 'wm-s' }],
    ['path', { d: 'M18 9.75 V13 C18 16.25 15.75 18.5 11.25 18.5 M13.75 16 L11.25 18.5 L13.75 21', stroke: ACC, class: 'wm-s' }],
  ]
}
