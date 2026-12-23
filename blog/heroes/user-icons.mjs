import { at, tile, icon, C, rgba, INK } from '../tools/hero-kit.mjs'

// Pure artwork: an app window on a soft blue background. Its header holds the account button (user-circle), and an
// open account menu shows the three ways to show a person: a chosen avatar, initials and the neutral placeholder.
// Badged user tiles float on the left.
const B = C.line
const row = (pic, name, sub) => `<div class="um__row">${pic}<div><b>${name}</b><span>${sub}</span></div></div>`
const initials = `<span class="um__ini">AK</span>`
const ph = `<span class="um__ph">${icon('user', 'solid', 46, '#8A90A0')}</span>`
const av = `<span class="um__av">${icon('avatar-person', 'kawaii', 72)}</span>`

export default {
  alt: 'Artwork of an app window with an account button in its header and an open account menu showing a chosen avatar, initials and a neutral user placeholder, with user, add-user and team icon tiles floating beside it',
  bg: `radial-gradient(60% 70% at 70% 40%, ${rgba(B.soft, 0.95)} 0%, transparent 70%), linear-gradient(150deg, #F7F9FF 0%, #E6ECFF 100%)`,
  art: () => [
    tile('users', 'soft3d', { x: 210, y: 170, size: 170, tone: 'card', rot: -7 }),
    tile('user-plus', 'duo', { x: 420, y: 330, size: 130, tone: 'soft', rot: 6 }),
    tile('user-check', 'solid', { x: 230, y: 420, size: 120, tone: 'card', rot: 3 }),
    at(`<div class="uw">
      <div class="uw__bar"><i></i><i></i><i></i><span class="uw__logo"></span><span class="uw__nav"></span><span class="uw__nav"></span>
        <span class="uw__btn">${icon('user-circle', 'line', 54, B.c)}</span></div>
      <div class="uw__body"><span class="uw__line w1"></span><span class="uw__line w2"></span><span class="uw__line w3"></span></div>
      <div class="um">
        ${row(av, 'Avatar', 'chosen')}
        ${row(initials, 'Initials', 'no photo')}
        ${row(ph, 'Guest', 'placeholder')}
      </div>
    </div>`, { x: 730, y: 150 }),
  ].join(''),
  css: `
.uw { position: relative; width: 710px; height: 690px; border-radius: 36px; background: #fff; box-shadow: 0 50px 90px -40px rgba(20,40,120,.55), inset 0 0 0 2px rgba(17,19,24,.05); overflow: visible; }
.uw__bar { display: flex; align-items: center; gap: 14px; height: 110px; padding: 0 34px; border-bottom: 2px solid ${rgba(INK, 0.07)}; }
.uw__bar i { width: 16px; height: 16px; border-radius: 50%; background: ${rgba(INK, 0.14)}; }
.uw__logo { width: 120px; height: 26px; margin-left: 20px; border-radius: 13px; background: ${rgba(INK, 0.85)}; }
.uw__nav { width: 80px; height: 18px; border-radius: 9px; background: ${rgba(INK, 0.12)}; }
.uw__btn { margin-left: auto; display: grid; place-items: center; width: 84px; height: 84px; border-radius: 50%; background: ${B.soft}; box-shadow: 0 0 0 5px #fff, 0 0 0 9px ${B.c}; }
.uw__body { padding: 50px 40px; display: grid; gap: 22px; }
.uw__line { height: 26px; border-radius: 13px; background: ${rgba(INK, 0.07)}; }
.uw__line.w1 { width: 46%; height: 40px; background: ${rgba(INK, 0.12)}; } .uw__line.w2 { width: 38%; } .uw__line.w3 { width: 30%; }
.um { position: absolute; right: 30px; top: 132px; width: 410px; padding: 18px; border-radius: 28px; background: #fff; box-shadow: 0 34px 60px -24px rgba(20,40,120,.5), inset 0 0 0 2px rgba(17,19,24,.06); }
.um::before { content: ''; position: absolute; right: 44px; top: -12px; width: 26px; height: 26px; background: #fff; rotate: 45deg; border-radius: 4px; }
.um__row { position: relative; display: flex; align-items: center; gap: 22px; padding: 18px 16px; border-radius: 20px; }
.um__row:first-child { background: ${B.soft}; }
.um__row b { display: block; font: 800 34px/1.1 var(--font-display); color: ${INK}; letter-spacing: -.02em; }
.um__row span:not([class]) { font: 600 24px/1.3 var(--font-mono); color: #6B7080; }
.um__av, .um__ini, .um__ph { flex: none; display: grid; place-items: center; width: 92px; height: 92px; border-radius: 50%; }
.um__av { background: #FFF1E0; }
.um__ini { background: #7A5CFF; color: #fff; font: 800 36px/1 var(--font-display); letter-spacing: -.02em; }
.um__ph { background: #E9ECF2; }
`,
}
