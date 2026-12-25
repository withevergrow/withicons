// forge/hand/kawaii/candy-bucket.mjs: a pumpkin trick-or-treat pail full of sweets: swirl lollipop, wrapped candy and a smiling face.
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const C2 = 'var(--with-kawaii-fill-2, #FF8A2B)'
const C5 = 'var(--with-kawaii-fill-5, #C4D4EC)'
const C2_2 = 'var(--with-kawaii-fill-2, #D9601A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const ACCENT = 'var(--with-kawaii-accent, #FF5C78)'

export default function render() {
  return [
    ['path', { d: 'M12.7 7.2A2.7 2.7 0 1 1 18.1 7.2A2.7 2.7 0 1 1 12.7 7.2Z', fill: C1, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M6.38 8.45l-.2 1.26 4.98-.7 .78 1.69h-5.91l.35-2.25z', fill: C3, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M6.53 7.44l3.67-.52 .96 2.09-4.98 .7 .35-2.27zM20.28 18.05l-.39 .92c-.68 1.59-2.41 2.72-4.13 2.72h-7.28c-3.55 .01-5.36-3.43-5.29-6.62 .01-.62 .13-1.2 .26-1.8 .12 .01 .23 .03 .35 .03h16.4c.12 0 .23-.02 .35-.03 .08 .33 .19 .67 .21 1.01l.05 1.01c.03 .58-.08 1.3-.25 1.85l-.28 .91zM2.6 11.9Q2.6 10.7 3.8 10.7L20.2 10.7Q21.4 10.7 21.4 11.9L21.4 12.1Q21.4 13.3 20.2 13.3L3.8 13.3Q2.6 13.3 2.6 12.1Z', fill: C2, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: 'M6.77 5.89c.11-.29 .19-.6 .4-.84 .68-.81 1.96-.45 2.37 .45l.66 1.42-3.67 .52 .24-1.55z', fill: C5, 'fill-opacity': 0.32, stroke: 'none' }],
    ['path', { d: 'M8.2 13.6C7.4 15.6 7.4 18.4 8.3 20.6M15.8 13.6C16.6 15.6 16.6 18.4 15.7 20.6', stroke: C2_2, 'stroke-width': 0.9 }],
    ['path', { d: 'M4.8 15.2V17', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M4.54 10.69v-.98l.09-.97c.09-1.09 .45-2.23 .96-3.19 .58-1.1 1.48-2.07 2.56-2.69 2.48-1.41 6-1.3 8.32 .4 1.67 1.24 2.73 3.42 2.9 5.48l.08 .97v.98M15.2 9.89c0 .27 0 .53 0 .79', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M12.7 7.2A2.7 2.7 0 1 1 18.1 7.2A2.7 2.7 0 1 1 12.7 7.2Z', 'stroke-width': 1.25, class: 'wm-a' }],
    ['path', { d: 'M15.2 7.3C15.5 6.5 16.5 7 16.2 7.9C15.8 9 13.9 8.6 13.9 7.1C13.9 6.2 14.6 5.6 15.3 5.6', 'stroke-width': 0.75, class: 'wm-a' }],
    ['path', { d: 'M8.04 4.61c.17 0 .33 .01 .5 .02M8.68 4.67c.13 .08 .27 .16 .4 .25M9.49 5.42l2.43 5.24M6.04 10.67c.04-.32 .09-.63 .14-.94M6.78 5.86c.14-.37 .27-.64 .51-.94M7.33 4.89c.22-.14 .4-.21 .65-.28', 'stroke-width': 1.25, class: 'wm-k' }],
    ['path', { d: 'M6.98 7.38L9.85 6.97M6.59 9.65L10.85 9.05', 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: 'M3.45 13.29c-.11 .48-.22 .96-.25 1.46-.12 2.06 .69 4.78 2.39 6.05 .85 .64 1.96 .9 3.01 .9h6.8c1.39 0 2.8-.47 3.72-1.56 .16-.2 .35-.41 .47-.64l.46-.88 .42-1.14 .25-1.11 .09-1.05-.05-1.02c-.01-.34-.13-.69-.21-1.01M2.6 11.9Q2.6 10.7 3.8 10.7L20.2 10.7Q21.4 10.7 21.4 11.9L21.4 12.1Q21.4 13.3 20.2 13.3L3.8 13.3Q2.6 13.3 2.6 12.1Z', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M6.85 17.5A1 .61 0 1 1 8.85 17.5A1 .61 0 1 1 6.85 17.5ZM15.15 17.5A1 .61 0 1 1 17.15 17.5A1 .61 0 1 1 15.15 17.5Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M8.38 16.4A1 1 0 1 1 10.38 16.4A1 1 0 1 1 8.38 16.4ZM13.63 16.4A1 1 0 1 1 15.63 16.4A1 1 0 1 1 13.63 16.4Z', fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.19 17.24H12.81C12.78 18.97 11.22 18.97 11.19 17.24Z', fill: ACCENT, stroke: FACE, 'stroke-width': 0.65 }],
    ['path', { d: 'M8.76 16.08A.34 .34 0 1 1 9.44 16.08A.34 .34 0 1 1 8.76 16.08ZM14.01 16.08A.34 .34 0 1 1 14.69 16.08A.34 .34 0 1 1 14.01 16.08Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
