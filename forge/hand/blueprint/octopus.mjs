// forge/hand/blueprint/octopus.mjs — the drafted octopus: a round mantle with a pair of eye dots over four wavy
// tentacles that curl outward at their tips (the generated drawing was a dome with four hooks and eye dashes, which read
// as a jellyfish or a bell). Construction is a keyline arc over the mantle and a dimension line under the arms.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })

export default function render() {
  return [
    ['path', { d: 'M2 22.75H22M2 22.1V23.4M22 22.1V23.4', ...con(0.5) }],
    ['path', { d: 'M1.35 23.4L2.65 22.1M21.35 23.4L22.65 22.1', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }],
    ['path', { d: 'M12 .75V2.25', ...con(0.5) }],
    // mantle
    ['path', { d: 'M6.25 12.75C5.5 11.75 5.25 10.25 5.25 9C5.25 5.25 8.25 2.75 12 2.75C15.75 2.75 18.75 5.25 18.75 9C18.75 10.25 18.5 11.75 17.75 12.75', class: 'wm-k' }],
    ['circle', { cx: 9.75, cy: 9.5, r: 0.9, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    ['circle', { cx: 14.25, cy: 9.5, r: 0.9, fill: 'currentColor', stroke: 'none', class: 'wm-k' }],
    // tentacles
    ['path', {
      d: 'M6.25 12.75C4.75 14 2.5 14.25 2.5 16.75C2.5 18.5 4.75 18.75 5 17.25'
        + 'M10 13.5C9.25 15.25 7.25 16.25 7.5 18.75C7.75 20.75 10.25 20.75 10.25 19'
        + 'M14 13.5C14.75 15.25 16.75 16.25 16.5 18.75C16.25 20.75 13.75 20.75 13.75 19'
        + 'M17.75 12.75C19.25 14 21.5 14.25 21.5 16.75C21.5 18.5 19.25 18.75 19 17.25'
        + 'M6.25 12.75C7.5 13.5 8.75 13.5 10 13.5M14 13.5C15.25 13.5 16.5 13.5 17.75 12.75M10 13.5Q12 14.75 14 13.5',
      class: 'wm-a',
    }],
  ]
}
