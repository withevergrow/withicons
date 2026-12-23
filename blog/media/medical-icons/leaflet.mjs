import { at, icon, INK } from '../../tools/hero-kit.mjs'

// One appointment leaflet, twice: a dense paragraph in clinic language, then the same four points as steps with one
// specific icon and a plain label each. The "before" mark is dark, never red, and no icon here contains a cross or plus.
const TEAL = '#0B6F66', MINT = '#DDF3EE'
const STEPS = [['clock', 'Come at 10:20', 'Your visit is at 10:30'], ['pill-bottle', 'Bring your medicines', 'Shop-bought ones too'], ['id-card', 'Bring photo ID', 'A passport or licence'], ['phone-call', 'Can’t come? Call us', 'As early as you can']]
const step = ([n, b, s]) => `<div class="lf-s"><span class="lf-ic">${icon(n, 'duo', 80, TEAL)}</span><div><b>${b}</b><span>${s}</span></div></div>`
const tag = (n, t, bg) => `<span class="lf-tag" style="background:${bg}">${icon(n, 'line', 38, '#fff')}${t}</span>`

export default {
  alt: 'The same appointment leaflet before and after. Before: one dense paragraph in formal clinic language. After: four steps with an icon and a plain label each: come at 10:20, bring your medicines, bring photo ID, and call us if you can’t come',
  bg: 'linear-gradient(160deg, #E6F5F1 0%, #CDE9E6 100%)',
  art: () => [
    at(`<div class="lf">${tag('close', 'Before', '#4A5060')}<h3>Appointment information</h3><p>Patients are requested to present at reception no later than ten minutes prior to the scheduled appointment time (10:30) and to have available all current pharmacotherapy, including non-prescription preparations, together with valid photographic identification. Individuals unable to attend should notify the department by telephone at the earliest opportunity.</p></div>`, { x: 80, y: 90, w: 690, h: 820 }),
    at(`<div class="lf">${tag('check', 'After', TEAL)}<h3>Your appointment</h3>${STEPS.map(step).join('')}</div>`, { x: 830, y: 90, w: 690, h: 820 }),
  ].join(''),
  css: `
.lf { box-sizing: border-box; height: 100%; padding: 48px 50px; border-radius: 32px; background: #fff; color: ${INK}; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 44px 80px -40px rgba(10,70,64,.5); }
.lf-tag { display: inline-flex; align-items: center; gap: 12px; padding: 12px 26px 12px 18px; border-radius: 999px; color: #fff; font: 700 36px/1 var(--font-display); }
.lf h3 { margin: 32px 0 26px; font: 800 50px/1.05 var(--font-display); letter-spacing: -.03em; }
.lf p { margin: 0; font: 400 35px/1.4 var(--font-display); color: #3D4350; }
.lf-s { display: flex; align-items: center; gap: 26px; margin-top: 26px; }
.lf-ic { flex: none; display: grid; place-items: center; width: 116px; height: 116px; border-radius: 32px; background: ${MINT}; }
.lf-s b { display: block; font: 800 42px/1.05 var(--font-display); letter-spacing: -.03em; }
.lf-s div span { display: block; margin-top: 10px; font: 500 32px/1.1 var(--font-display); color: #4A5060; }
`,
}
