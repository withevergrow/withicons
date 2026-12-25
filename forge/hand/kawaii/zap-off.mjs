// forge/hand/kawaii/zap-off.mjs: the golden bolt of zap, whole, under a red slash
// Painted back to front; overlaps are already cut away, so the translucent pastels never show a line through.
const NODES = [
  ['path', {d: 'M10.14 15.15c-.05-.43 .05-.06-.04-.35-.09-.25-.33-.48-.6-.52l-5.02-.64c-.62-.08-.69-.63-.33-1.04l3.1-3.58 7.58 7.58-5.23 6.08c-.06 .07-.12 .14-.19 .2-.54 .46 .07-.03-.35 .17-.13-.34-.1 .27-.12-.32-.01-.11 .01-.23 .03-.34l1.17-7.24zM14.29 9.07c-.11-.05-.24-.07-.34-.14-.25-.17-.37-.51-.33-.81l.83-6.46c.09-.73-.4-.49-.71-.13l-4.85 5.6 7.57 7.57 3.4-3.95c.3-.36 .32-.94-.27-1.01l-5.3-.67z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'fill-rule': 'evenodd', stroke: 'none'}],
  ['path', {d: 'M12.6 4.9L10 7.9', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 1, 'stroke-opacity': 0.9, class: 'wm-shine'}],
  ['path', {d: 'M16.48 14.68l3.36-3.9c.2-.24 .39-.68 .06-.9-.1-.07-.22-.14-.34-.15l-5.24-.66c-.42-.05-.76-.48-.7-.9l.82-6.39c.03-.29-.03-.33-.09-.58l-.1-.04c-.16 .1-.33 .16-.47 .32l-4.86 5.62M7.23 9.04l-3.09 3.57c-.33 .39-.28 .95 .31 1.02l5.02 .65c.12 .01 .23 .06 .33 .12 .27 .15 .38 .49 .34 .78l-1.18 7.27c-.05 .29 .02 .34 .06 .58l.1 .03c.13-.09 .28-.16 .4-.29l5.28-6.13', 'stroke-width': 1.5, class: 'wm-k'}],
  ['path', {d: 'M3.94 2.18c-.25-.16-.49-.32-.8-.33-1.09-.03-1.71 1.34-.94 2.12l17.82 17.81c.85 .86 2.3 .09 2.09-1.1-.05-.26-.13-.47-.33-.66l-17.84-17.84z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'stroke-width': 1.25, class: 'wm-s'}],
]
export default function render() {
  return NODES.map(([tag, attrs]) => [tag, { ...attrs }])
}
