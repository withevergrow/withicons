// forge/hand/line/kayak.mjs — a kayak from the side: a slim pointed hull with a paddler in the cockpit and a separate
// double-bladed paddle held across (replaces the tangle of hull, paddle and blades at the centre).
export default function render() {
  return [
    ['path', { d: 'M2 14C8 13 16 13 22 14C18 18 6 18 2 14Z' }],
    ['path', { d: 'M9.5 13.25V11.25C9.5 9.75 10.5 9 12 9C13.5 9 14.5 9.75 14.5 11.25V13.25' }],
    ['circle', { cx: 12, cy: 5, r: 1.75 }],
    ['path', { d: 'M6 6L18 10.5', class: 'wm-a' }],
    ['path', { d: 'M2.25 4.6A2 1 20.56 0 1 6 6A2 1 20.56 0 1 2.25 4.6Z M18 10.5A2 1 20.56 0 1 21.75 11.9A2 1 20.56 0 1 18 10.5Z', class: 'wm-a' }],
  ]
}
