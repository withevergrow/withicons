import { at, icon, card, glow, INK } from '../tools/hero-kit.mjs'

// Pure artwork: a calm teal-to-mint backdrop. A white clinic-app card on the right confirms an appointment (calendar
// check, "Tue 10:30") with three quick actions underneath; friendly soft 3D health icons float on the left, around a
// green plus tile (the calm, non-emblem way to say "health").
const TEAL = '#0E8C7F', MINT = '#DDF5EF'
const act = (n, label) => `<div class="md-act"><span>${icon(n, 'duo', 54, TEAL)}</span><b>${label}</b></div>`

export default {
  alt: 'Artwork of a calm teal background with floating 3D stethoscope, pill, tooth, syringe and heart pulse icons around a green plus tile, and a white clinic app card confirming an appointment on Tuesday at 10:30',
  bg: `radial-gradient(55% 65% at 25% 35%, #FFFFFF 0%, transparent 70%), linear-gradient(160deg, ${MINT} 0%, #C9EDE6 50%, #B7E3EC 100%)`,
  art: () => [
    glow({ cx: 420, cy: 400, r: 230, color: '#7FD8C6', blur: 100, opacity: 0.45 }),
    at(`<div class="md-plus"><svg viewBox="0 0 180 180" width="180" height="180"><path d="M67 30h46v37h37v46h-37v37H67v-37H30V67h37z" fill="#fff"/></svg></div>`, { x: 330, y: 300 }),
    at(icon('stethoscope', 'soft3d', 210), { x: 170, y: 140, rot: -8 }),
    at(icon('pill', 'soft3d', 150), { x: 520, y: 150, rot: 14 }),
    at(icon('tooth', 'soft3d', 140), { x: 560, y: 420 }),
    at(icon('heart-pulse', 'soft3d', 150), { x: 180, y: 420, rot: 6 }),
    at(icon('syringe', 'soft3d', 110), { x: 385, y: 150, rot: -12 }),
    card(`<div class="md">
      <div class="md-top"><span class="md-cal">${icon('calendar-check', 'duo', 72, TEAL)}</span><div><span>Booked</span><b>Tue 10:30</b><i>Check-up</i></div></div>
      <div class="md-row">${act('stethoscope', 'Doctor')}${act('pill-bottle', 'Refill')}${act('phone-call', 'Call')}</div>
    </div>`, { x: 800, y: 220, w: 600, pad: 48, radius: 48 }),
  ].join(''),
  css: `
.md-plus { width: 180px; height: 180px; border-radius: 48px; background: #2FB36E; box-shadow: 0 30px 60px -24px rgba(20,90,60,.55);
  display: grid; place-items: center; }
.md { display: flex; flex-direction: column; gap: 40px; color: ${INK}; }
.md-top { display: flex; align-items: center; gap: 30px; }
.md-cal { display: grid !important; place-items: center; width: 124px; height: 124px; border-radius: 34px; background: ${MINT}; }
.md-top div span { display: block; font: 700 30px/1 var(--font-display); color: ${TEAL}; }
.md-top b { display: block; margin: 10px 0 8px; font: 800 76px/1 var(--font-display); letter-spacing: -.04em; }
.md-top i { font: 600 30px/1 var(--font-display); font-style: normal; opacity: .6; }
.md-row { display: flex; justify-content: space-between; padding-top: 32px; border-top: 2px solid rgba(17,19,24,.08); }
.md-act { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.md-act span { display: grid; place-items: center; width: 104px; height: 104px; border-radius: 30px; background: ${MINT}; }
.md-act b { font: 700 28px/1 var(--font-display); }
`,
}
