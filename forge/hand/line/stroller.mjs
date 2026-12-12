// forge/hand/line/stroller.mjs — a baby pram in profile: a deep rounded basket, a separate ribbed hood over its back
// half, a tall push handle with a grip and two wheels on short struts clear of the basket (was a merged quarter circle).
export default function render() {
  return [
    ['path', { d: 'M3 10H17.5C17.5 13.25 15 15 10.25 15C5.5 15 3 13.25 3 10Z', class: 'wm-k' }],
    ['path', { d: 'M3 10C3 6.25 5.75 3.25 9.75 3.25V10M3.75 6.75L9.75 10', class: 'wm-a' }],
    ['path', { d: 'M17.5 10L19.25 4.25H21.5' }],
    ['path', { d: 'M7 15L6.25 17M13.5 15L14.25 17' }],
    ['circle', { cx: 6, cy: 19, r: 2, class: 'wm-k' }],
    ['circle', { cx: 14.5, cy: 19, r: 2, class: 'wm-k' }],
  ]
}
