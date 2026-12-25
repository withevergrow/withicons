// forge/hand/kawaii/chart-gantt.mjs: a project timeline: three staggered bars in pink, lemon and sky on a lilac axis.
const C6 = 'var(--with-kawaii-fill-6, #A98BFF)'
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M5.4 19.35c-.2-.02-.48-.12-.61-.13-.07-.23-.14-.37-.14-.62v-15.55c-.01-.13-.09-.3-.15-.42-.58-1.14-2.35-.72-2.35 .57v15.55c0 1.78 1.32 3.1 3.1 3.1h15.79c.65 0 1.21-.61 1.21-1.25 0-.64-.56-1.25-1.21-1.25h-15.64z', fill: C6, 'fill-opacity': 0.58, stroke: 'none' }],
    ['path', { d: 'M6.4 4.2Q6.4 2.8 7.8 2.8L13 2.8Q14.4 2.8 14.4 4.2L14.4 5.4Q14.4 6.8 13 6.8L7.8 6.8Q6.4 6.8 6.4 5.4Z', fill: C1, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M9.2 9.7Q9.2 8.3 10.6 8.3L16.8 8.3Q18.2 8.3 18.2 9.7L18.2 10.9Q18.2 12.3 16.8 12.3L10.6 12.3Q9.2 12.3 9.2 10.9Z', fill: C3, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M13.2 15.2Q13.2 13.8 14.6 13.8L20 13.8Q21.4 13.8 21.4 15.2L21.4 16.4Q21.4 17.8 20 17.8L14.6 17.8Q13.2 17.8 13.2 16.4Z', fill: C5, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M8.2 4.4H9.8M11 9.9H12.6M15 15.4H16.4', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M5.4 19.35c-.2-.02-.48-.12-.61-.13-.07-.23-.14-.37-.14-.62v-15.55c-.01-.13-.09-.3-.15-.42-.58-1.14-2.35-.72-2.35 .57v15.55c0 1.78 1.32 3.1 3.1 3.1h15.79c.65 0 1.21-.61 1.21-1.25 0-.64-.56-1.25-1.21-1.25h-15.64z', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M6.4 4.2Q6.4 2.8 7.8 2.8L13 2.8Q14.4 2.8 14.4 4.2L14.4 5.4Q14.4 6.8 13 6.8L7.8 6.8Q6.4 6.8 6.4 5.4ZM9.2 9.7Q9.2 8.3 10.6 8.3L16.8 8.3Q18.2 8.3 18.2 9.7L18.2 10.9Q18.2 12.3 16.8 12.3L10.6 12.3Q9.2 12.3 9.2 10.9ZM13.2 15.2Q13.2 13.8 14.6 13.8L20 13.8Q21.4 13.8 21.4 15.2L21.4 16.4Q21.4 17.8 20 17.8L14.6 17.8Q13.2 17.8 13.2 16.4Z', 'stroke-width': 1.6, class: 'wm-a' }],
  ]
}
