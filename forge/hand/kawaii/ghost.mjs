// forge/hand/kawaii/ghost.mjs: a round little ghost with raised arms, a wavy hem and an open happy mouth.
const C5 = 'var(--with-kawaii-fill-5, #C4D4EC)'
const C6 = 'var(--with-kawaii-fill-6, #A98BFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const ACCENT = 'var(--with-kawaii-accent, #FF5C78)'

export default function render() {
  return [
    ['path', { d: 'M4.8 19.7V16.3C3.3 16.4 2.1 15.3 2.3 13.7C2.5 12.4 3.7 11.9 4.8 12.3V9.7C4.8 5.5 7.8 2.4 12 2.4C16.2 2.4 19.2 5.5 19.2 9.7V12.3C20.3 11.9 21.5 12.4 21.7 13.7C21.9 15.3 20.7 16.4 19.2 16.3V19.7C19.2 21.4 17.6 21.9 16.6 20.8C15.9 20 15 20 14.4 20.8C13.3 22.1 10.7 22.1 9.6 20.8C9 20 8.1 20 7.4 20.8C6.4 21.9 4.8 21.4 4.8 19.7Z', fill: C5, 'fill-opacity': 0.32, stroke: 'none' }],
    ['path', { d: 'M15.4 19.6c.54-1.19 .95-2.45 1.16-3.75l.16-1.01 .19-1.94 .04-1.93-.03-.99-.07-.95c-.08-1.03-.31-2.06-.65-3.03l2.8 1.87c.1 .56 .2 1.13 .2 1.71v10.24c0 .38-.16 .74-.35 1.05l-3.45-1.27z', fill: C6, 'fill-opacity': 0.22, stroke: 'none' }],
    ['path', { d: 'M7 9.2Q7.2 6.5 9.2 5.2', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M4.8 19.7V16.3C3.3 16.4 2.1 15.3 2.3 13.7C2.5 12.4 3.7 11.9 4.8 12.3V9.7C4.8 5.5 7.8 2.4 12 2.4C16.2 2.4 19.2 5.5 19.2 9.7V12.3C20.3 11.9 21.5 12.4 21.7 13.7C21.9 15.3 20.7 16.4 19.2 16.3V19.7C19.2 21.4 17.6 21.9 16.6 20.8C15.9 20 15 20 14.4 20.8C13.3 22.1 10.7 22.1 9.6 20.8C9 20 8.1 20 7.4 20.8C6.4 21.9 4.8 21.4 4.8 19.7Z', 'stroke-width': 1.65, class: 'wm-k' }],
    ['path', { d: 'M6.5 11.16A1.05 .64 0 1 1 8.6 11.16A1.05 .64 0 1 1 6.5 11.16ZM15.4 11.16A1.05 .64 0 1 1 17.51 11.16A1.05 .64 0 1 1 15.4 11.16Z', fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.98 10A1.16 1.16 0 1 1 10.3 10A1.16 1.16 0 1 1 7.98 10ZM13.7 10A1.16 1.16 0 1 1 16.02 10A1.16 1.16 0 1 1 13.7 10Z', fill: FACE, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M11.15 10.88H12.85C12.82 12.7 11.18 12.7 11.15 10.88Z', fill: ACCENT, stroke: FACE, 'stroke-width': 0.68 }],
    ['path', { d: 'M8.43 9.63A.39 .39 0 1 1 9.21 9.63A.39 .39 0 1 1 8.43 9.63ZM14.15 9.63A.39 .39 0 1 1 14.93 9.63A.39 .39 0 1 1 14.15 9.63Z', fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
