// forge/hand/line/snake.mjs — a snake in an S coil: one outline whose body tapers to a pointed tail, a diamond head with an
// eye and a forked tongue (replaces the even ribbon with a round blob head that read as a hose).
export default function render() {
  return [
    ['path', { d: 'M14.46 6C13.57 6.05 10.83 5.75 9.12 6.3C7.41 6.85 4.76 7.91 4.19 9.28C3.61 10.64 4.48 13.47 5.68 14.51C6.88 15.54 9.69 15.31 11.4 15.5C13.1 15.68 14.93 15.36 15.91 15.63C16.89 15.9 17.32 16.56 17.25 17.14C17.19 17.72 16.75 18.61 15.54 19.09C14.34 19.58 11.95 19.89 10.02 20.04C8.1 20.19 5 20.01 4 20C5 20.24 7.9 21.23 9.98 21.46C12.05 21.7 14.75 22.09 16.46 21.41C18.17 20.72 20.14 18.78 20.25 17.36C20.35 15.94 18.53 13.68 17.09 12.87C15.65 12.06 13.23 12.65 11.6 12.5C9.97 12.36 8.12 12.29 7.32 11.99C6.52 11.7 6.39 11.19 6.81 10.72C7.24 10.26 8.59 9.49 9.88 9.2C11.17 8.91 13.77 9.03 14.54 9L16.5 10.75L20.5 7.5L16.5 4.25Z' }],
    ['circle', { cx: 17, cy: 7.5, r: 0.75, fill: 'currentColor', stroke: 'none' }],
    ['path', { d: 'M20.5 7.5H21.75M21.75 7.5L22.5 6.75M21.75 7.5L22.5 8.25', class: 'wm-a' }],
  ]
}
