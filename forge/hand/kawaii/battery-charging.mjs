// forge/hand/kawaii/battery-charging.mjs: a mint battery with one big golden bolt
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M20.6 9.2H21.2C22.2 9.2 22.8 9.9 22.8 10.9V13.1C22.8 14.1 22.2 14.8 21.2 14.8H20.6Z', fill: 'var(--with-kawaii-fill-5, #8FA3BF)', 'fill-opacity': 0.5, 'stroke-width': 1.35, class: 'wm-k'}],
  ['path', {d: 'M5.32 5.4c-.48 .04-.95 .09-1.41 .25-1.08 .38-1.88 1.31-2.16 2.41-.06 .23-.13 .5-.13 .74v6.4c0 .15 .06 .34 .08 .49 .33 1.85 1.88 2.91 3.7 2.91h4.38l.64-3.92c.06-.38-.27-.71-.62-.75l-4.23-.53c-.59-.07-.49-.61-.2-.95l6.11-7.05h-6.16zM12.11 18.6l6.53-7.6c.29-.34 .38-.87-.21-.94l-4.42-.54c-.35-.04-.68-.37-.64-.75l.43-3.37h3.16c1.56 0 3.05 1.02 3.46 2.54 .07 .28 .16 .58 .16 .86v6.08c.02 1.62-.89 3.01-2.44 3.5-.34 .11-.73 .21-1.1 .21h-4.93z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'fill-rule': 'evenodd', stroke: 'none', class: 'wm-a'}],
  ['path', {d: 'M9.72 18.6h-4.37c-1.56 0-3.06-.88-3.53-2.42-.09-.29-.2-.62-.2-.93v-6.05c-.03-1.68 .92-3.23 2.62-3.64 .33-.08 .67-.16 1.01-.16h6.21M13.86 5.4h3.09c1.59 0 3.09 1.04 3.49 2.61 .07 .27 .15 .56 .15 .84v5.95c.01 1.71-.91 3.16-2.59 3.63-.32 .09-.67 .17-1 .17h-4.88', 'stroke-width': 1.6, class: 'wm-k'}],
  ['path', {d: 'M4.4 8H6.8', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M14.07 3.34C14.15 2.69 13.92 2.58 13.48 3.09L5.37 12.45C4.93 12.96 5.08 13.34 5.73 13.43L9.8 13.93C10.23 13.99 10.48 14.32 10.41 14.75L9.41 20.85C9.31 21.5 9.53 21.6 9.96 21.1L18.64 11C19.07 10.49 18.92 10.1 18.27 10.03L14.01 9.52C13.58 9.46 13.32 9.13 13.38 8.7Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.4, class: 'wm-s'}],
  ['path', {d: 'M12.4 5.6L10 8.5', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-s'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
