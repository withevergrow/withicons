import { at, icon, INK } from '../../tools/hero-kit.mjs'

// Two messages, each in a tone that fits and one that does not: a routine reminder (calm teal vs alarm red) and an
// emergency notice (red, a warning sign and a number vs a quiet grey note). Every card says in words what it is.
// The cross marks are dark, never red, and no icon here contains a medical cross.
const TEAL = '#0B6F66', RED = '#B4231F'
const msg = (tone, n, kind, title, line) => `<div class="ca ca--${tone}"><span class="ca-ic">${icon(n, 'solid', 92)}</span><div><span class="ca-k">${kind}</span><b>${title}</b><span class="ca-l">${line}</span></div></div>`
const X = [80, 830], Y = [268, 656], W = 690, H = 264
const head = (n, t, bg, x) => at(`<span class="ca-h" style="background:${bg}">${icon(n, 'line', 44, '#fff')}${t}</span>`, { x, y: 80 })
const lab = (t, y) => at(`<b class="ca-row">${t}</b>`, { x: X[0], y })

export default {
  alt: 'Four health messages in two columns. Fits: a check-up reminder in calm teal with a calendar, and an emergency notice in red with a warning sign and the words call 112 or 911 now. Does not fit: the same reminder in alarming red, and the emergency notice as a quiet grey note with no number',
  bg: '#EEF3F4',
  art: () => [
    head('check', 'Tone fits', TEAL, X[0]), head('close', 'Tone does not fit', '#4A5060', X[1]),
    lab('A routine reminder', 210), lab('A real emergency', 598),
    at(msg('calm', 'calendar-check', 'Reminder', 'Check-up on Tuesday', '10:30, main clinic'), { x: X[0], y: Y[0], w: W, h: H }),
    at(msg('alarm', 'alert-triangle', 'Reminder', 'Check-up on Tuesday', '10:30, main clinic'), { x: X[1], y: Y[0], w: W, h: H }),
    at(msg('alarm', 'alert-triangle', 'Emergency', 'Trouble breathing?', 'Call 112 or 911 now'), { x: X[0], y: Y[1], w: W, h: H }),
    at(msg('quiet', 'info-circle', 'Emergency', 'Trouble breathing?', 'See our contact page'), { x: X[1], y: Y[1], w: W, h: H }),
  ].join(''),
  css: `
.ca-h { display: inline-flex; align-items: center; gap: 14px; padding: 16px 32px 16px 22px; border-radius: 999px; color: #fff; font: 800 44px/1 var(--font-display); letter-spacing: -.02em; white-space: nowrap; }
.ca { box-sizing: border-box; height: 100%; padding: 0 36px; border-radius: 40px; display: flex; align-items: center; gap: 32px; color: ${INK}; background: #fff; box-shadow: 0 30px 60px -36px rgba(17,40,50,.5); }
.ca-row { font: 700 38px/1 var(--font-display); color: #3D4350; letter-spacing: -.02em; }
.ca-ic { flex: none; display: grid; place-items: center; width: 150px; height: 150px; border-radius: 40px; }
.ca-k { display: block; font: 700 34px/1 var(--font-display); }
.ca b { display: block; margin: 14px 0 14px; font: 800 45px/1.04 var(--font-display); letter-spacing: -.035em; white-space: nowrap; }
.ca-l { display: block; font: 600 37px/1.1 var(--font-display); }
.ca--calm .ca-ic { background: #DDF3EE; color: ${TEAL}; } .ca--calm .ca-k { color: ${TEAL}; }
.ca--alarm { background: ${RED}; color: #fff; } .ca--alarm .ca-ic { background: rgba(255,255,255,.16); }
.ca--quiet .ca-ic { background: #EDEFF3; color: #5A606D; } .ca--quiet { color: #4A5060; }
`,
}
