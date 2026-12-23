import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// One app screen with five person icons, each pointed out by a callout with the icon's name and its job:
// users and address-book in the sidebar, user-circle in the header, user-plus on the button, user on a single row.
const B = C.line
const WX = 370, WY = 110, WW = 860, WH = 780
const nav = (n, label, on) => `<div class="nv${on ? ' is-on' : ''}">${icon(n, on ? 'solid' : 'line', 48)}<b>${label}</b></div>`
const row = (pic, name, sub) => `<div class="rw">${pic}<b>${name}</b><span>${sub}</span></div>`
const ini = (t, bg) => `<i class="av" style="background:${bg}">${t}</i>`
// callout: side 'l' or 'r', y = centre of the thing it points at, to = x of that thing's edge
const call = (side, y, name, job, to, cls = '') => {
  const w = 270, x = side === 'l' ? 64 : 1536 - w
  const from = side === 'l' ? x + w : to, width = side === 'l' ? to - from : x - to
  return at(`<i class="ld ld--${side} ${cls}"></i>`, { x: from, y: y - 3, w: width, h: 6, z: 3 }) +
    at(`<div class="co"><b>${name}</b><span>${job}</span></div>`, { x, y: y - 62, w, h: 124, z: 4 })
}

export default {
  alt: 'An app screen called Team with callouts naming each person icon: users for the team link and address-book for the contacts link in the sidebar, user-circle for the account menu in the top corner, user-plus on the Add person button, and user for one person in the list',
  bg: `linear-gradient(155deg, #F7F9FF 0%, #E3EAFF 100%)`,
  art: () => [
    at(`<div class="ap">
      <div class="ap__bar"><i></i><i></i><i></i><span class="ac">${icon('user-circle', 'line', 60, B.text)}</span></div>
      <div class="ap__side">${nav('home', 'Home')}${nav('users', 'Team', true)}${nav('address-book', 'Contacts')}</div>
      <div class="ap__main">
        <div class="hd"><b>Team</b><span class="bt">${icon('user-plus', 'line', 44)}Add person</span></div>
        ${row(ini('AK', '#6A4BF0'), 'Ana Kim', 'Owner')}
        ${row(ini('BO', '#0B7A5B'), 'Ben Osei', 'Editor')}
        ${row(`<i class="av av--u">${icon('user', 'line', 50)}</i>`, 'New member', '')}
      </div>
    </div>`, { x: WX, y: WY, w: WW, h: WH }),
    call('l', 436, 'users', 'A team', 392),
    call('l', 576, 'address-book', 'Contacts list', 392),
    call('r', 170, 'user-circle', 'Account menu', 1212),
    call('r', 318, 'user-plus', 'Add a person', 1200),
    at('<i class="vl"></i>', { x: 735, y: 779, w: 6, h: 56, z: 3 }),
    call('r', 832, 'user', 'One person', 738, 'is-elbow'),
  ].join(''),
  css: `
.ap { position: relative; height: 100%; border-radius: 36px; background: #fff; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -44px rgba(20,40,120,.55); overflow: hidden; }
.ap__bar { box-sizing: border-box; display: flex; align-items: center; gap: 14px; height: 120px; padding: 0 28px 0 34px; border-bottom: 2px solid ${rgba(INK, 0.08)}; }
.ap__bar > i { width: 18px; height: 18px; border-radius: 50%; background: ${rgba(INK, 0.15)}; }
.ac { margin-left: auto; display: grid; place-items: center; width: 84px; height: 84px; border-radius: 50%; background: ${B.soft}; }
.ap__side { box-sizing: border-box; position: absolute; left: 0; top: 120px; bottom: 0; width: 290px; padding: 26px 22px; background: #F6F7FB; border-right: 2px solid ${rgba(INK, 0.06)}; display: grid; gap: 60px; align-content: start; }
.nv { box-sizing: border-box; display: flex; align-items: center; gap: 16px; height: 80px; padding: 0 18px; border-radius: 22px; color: #4A505D; }
.nv b { font: 700 36px/1 var(--font-display); letter-spacing: -.02em; }
.nv.is-on { background: ${B.soft}; color: ${B.text}; }
.ap__main { position: absolute; left: 290px; right: 0; top: 120px; bottom: 0; padding: 40px 48px 0 36px; }
.hd { display: flex; align-items: center; justify-content: space-between; height: 96px; margin-bottom: 40px; }
.hd > b { font: 800 60px/1 var(--font-display); letter-spacing: -.035em; }
.bt { display: inline-flex; align-items: center; gap: 14px; height: 88px; padding: 0 28px; border-radius: 26px; background: ${B.text}; color: #fff; font: 700 36px/1 var(--font-display); letter-spacing: -.02em; }
.rw { box-sizing: border-box; display: flex; align-items: center; gap: 22px; height: 132px; border-top: 2px solid ${rgba(INK, 0.08)}; }
.rw b { font: 700 38px/1 var(--font-display); letter-spacing: -.02em; }
.rw span:not([class]) { margin-left: auto; padding-right: 8px; font: 600 32px/1 var(--font-display); color: #5A606D; }
.av { flex: none; display: grid; place-items: center; width: 84px; height: 84px; border-radius: 50%; color: #fff; font: 800 36px/1 var(--font-display); font-style: normal; }
.av--u { background: #E9ECF2; color: #4A505D; }
.co { box-sizing: border-box; height: 100%; padding: 0 22px; border-radius: 26px; background: ${INK}; display: flex; flex-direction: column; justify-content: center; gap: 12px; box-shadow: 0 24px 44px -22px rgba(17,19,24,.7); }
.co b { font: 700 34px/1 var(--font-display); color: #fff; letter-spacing: -.01em; white-space: nowrap; }
.co span { font: 600 32px/1 var(--font-display); color: #FFD23F; white-space: nowrap; }
.ld { position: relative; display: block; width: 100%; height: 6px; background: ${INK}; }
.ld::after { content: ''; position: absolute; top: -9px; width: 24px; height: 24px; border-radius: 50%; background: ${INK}; box-shadow: 0 0 0 5px #fff; }
.ld.is-elbow::after { display: none; }
.vl { position: relative; display: block; height: 100%; background: ${INK}; }
.vl::after { content: ''; position: absolute; left: -9px; top: -12px; width: 24px; height: 24px; border-radius: 50%; background: ${INK}; box-shadow: 0 0 0 5px #fff; }
.ld--l::after { right: -12px; } .ld--r::after { left: -12px; }
`,
}
