// forge/hand/line/puja-thali.mjs — an aarti plate: a wide oval thali with a lip, one diya at its centre with a tall
// flame and three kumkum dots around it (was a crowded dish with blobs).
export default function render() {
  return [
    ['path', { d: 'M2 15.5A10 4 0 0 1 8.25 11.79M15.75 11.79A10 4 0 0 1 22 15.5A10 4 0 0 1 2 15.5', class: 'wm-k' }],
    ['path', { d: 'M3.5 18.75C6 20.5 9 21.25 12 21.25C15 21.25 18 20.5 20.5 18.75', class: 'wm-k' }],
    ['path', { d: 'M8.5 11H15.5C15.25 13.25 13.75 14.5 12 14.5C10.25 14.5 8.75 13.25 8.5 11Z', class: 'wm-k' }],
    ['path', { d: 'M12 9C10.75 9 10 8 10.25 6.75C10.5 5.5 11.25 4.5 12 3C12.75 4.5 13.5 5.5 13.75 6.75C14 8 13.25 9 12 9Z', class: 'wm-a' }],
    ['path', { d: 'M5.75 15.25V15.35M18.25 15.25V15.35M12 17.25V17.35', 'stroke-width': 2.5 }],
  ]
}
