// BRUTAL per-icon data (never in skeletons).
//
// COLORS: name (or a name's leading words: "calendar" covers calendar-plus) -> "body/tubes". Body letters colour the
// drawing's closed fields, tube letters its handles, legs, wheels and loose lines, both from the largest group of like
// parts to the smallest; the last letter repeats. The first letter is the c1 role (HEX in brutal.mjs):
//   Y yellow  P pink  B blue  G green  O orange  R red  V violet  T sky  N tan  K steel  W white  C cream  F peach
// "@X" sets the modifier badge's colour. FLAGS:
//   line drop the fills: line work  front lines that run along the body's edge are tubes on top (a roof)
//   base draw the modifier on this whole base icon  clear drop the base's inner drawing  hole cutouts are real holes
//   split leave a line's inner stretch as ink  over lines that leave the body lie on top of it  each no grouping, cycle the letters
//   nocut ignore the skeleton's cutouts  w ink weight  tube tube width  open keep closed rings hollow  fill never line-only  behind tubes stay behind
//   cut keep the skeleton's cut body  plain read the S plate as plain parts  whole never split a line leaving the body
const COLORS = `
chevron:B arrow:B arrow-big:Y circle-chevron:B circle-arrow:B chevrons:B close:R cursor:P/Y external-link:Y/B home:YB/R map-pin:RW menu:B
more:B search:T/O mouse-pointer-click:Y/P@P hand:F corner:B move:B refresh:G rotate:G swap:BP undo:O redo:O split:B rotate-3d:V
bookmark:R check:G clipboard:YKW/K copy:TW download:Y/B edit:YW eraser:PTB/K link:V minus:R minus-circle:R paste:YTW pen-tool:VYK pencil:YPNK/K
pin:R/K plus:G plus-circle:G save:BWK scissors:K/R settings:K settings-2:KY share:VB trash:TK/K unlink:V upload:Y/B square-plus:G square-minus:R square-x:R
list:V archive-restore:NYB filter:V flip-horizontal:VK/K grip:V replace:BP bring-to-front:PB send-to-back:PB scan:K/B spray-can:PKW/K@P
toggle:GW sliders:V/P alert-circle:R alert-triangle:Y badge:V ban:RW bell:YO/O check-circle:G check-square:G flag:R/K heart:R help-circle:B info-circle:B
loader:B star:Y thumbs-down:FB thumbs-up:FB x-circle:R check-check:G circle-dashed:B octagon-alert:R octagon-x:R badge-check:G badge-alert:R badge-info:B badge-x:R
circle-check-big:G/Y signal:G/K loader-pinwheel:VPY bluetooth:B
fast-forward:V film:VWK image:TGY microphone:PK/K music:V/V music-note:V/V pause:O play:G repeat:B rewind:V shuffle:BP skip:V stop:R video:RK
volume:Y/B circle-play:GW circle-pause:O circle-stop:RW captions:YK audio-lines:V radio:OKW/K podcast:V/V cast:TB/P disc:KVW clapperboard:YWK images:TGY
audio-waveform:P mic-vocal:KP/K guitar:ONK/N piano:WK aperture:VYT radio-tower:R/K@B switch-camera:B monitor-play:TB/K screen-share-off:TB/K cassette-tape:OWK
mic-2:KP violin:NOK/K trumpet:Y/O square-play:GW tv-minimal:TB/K
archive:NYB book:B cloud:T cloud-download:T/B cloud-upload:T/B file:WY folder:YO folders:YO files:WY paperclip:K sticky-note:YO notebook:PW/K newspaper:WPB library:RBG/N
notepad-text:YW/K scroll-text:CN file-archive:WYO file-code:WB file-image:WGY file-pdf:WR file-spreadsheet:WG file-text:WY file-video:WP file-audio:WV file-lock:WYO
notebook-pen:PY/K book-marked:BR book-open-text:WB save-all:BWK file-heart:WR file-chart:WBG file-terminal:WK
at-sign:V headset:VK/K inbox:TB mail:WY mail-open:YW megaphone:RWK/K message:T message-circle:G messages:TG phone:G reply:O forward:B rss:O send:TB video-call:BWT/K voicemail:V
mails:WY contact:YBP/K smartphone-message:BTG messages-square:TG walkie-talkie:YGK/K postcard:WRB
address-book:NW id-card:WBTP log-in:Y/G log-out:Y/R smile:Y user:BF users:BFFO user-circle:TBF handshake:FBN hand-heart:FR frown:B laugh:Y meh:Y angry:R
user-round:BF users-round:BFFO baby:F/N heart-handshake:RF worried:Y@T person-standing:B person-walking:G/G person-cycling:O/O person-dancing:P/P surprised:Y wink:Y contact-round:YBP hand-helping:F hand-metal:F
banknote:GY barcode:K/B calculator:KGB coins:Y credit-card:BYW dollar-sign:G gift:RY/Y landmark:YK/W package:NYO percent:O qr-code:B receipt:WP shopping-bag:P/K shopping-cart:O/K store:YRWB tag:O ticket:O
truck:RTY/K wallet:NGY shopping-basket:N/O euro:B pound-sterling:V indian-rupee:O piggy-bank:P/P hand-coins:FY/B badge-percent:R package-open:NOY warehouse:KYN factory:OKR/K badge-dollar-sign:G shirt:B bitcoin:O japanese-yen:R
contactless:V wallet-cards:NBP vault:KY/K circle-dollar-sign:Y cash-register:KGY/K wallet-minimal:NY banknote-arrow-up:GY forklift:YNK/K
alarm-clock:WR/R calendar:WR/K clock:WY history:G hourglass:TYY timer:WR/K calendar-heart:WPR/K
battery:KG/K battery-low:KR/K battery-charging:K/K@Y camera:KTB/K cpu:GK/K gamepad:VPY headphones:V/K keyboard:K laptop:BK microphone-off:PK/K monitor:BK/K mouse:KB plug:OK/K power:R printer:KWT server:BK smartphone:VT
tablet:OT tv:PTK/K watch:WNK wifi:B speaker:VKW hard-drive:KG usb:B router:KG/K webcam:KTB/K network:VBG/K plug-zap:OK/K@Y circuit-board:GY/G satellite-dish:KY/K screen-share:TB/K monitor-smartphone:TBP/K zap:Y sd-card:B ethernet-port:KY cable:BP/K
cctv:KT/K unplug:OK/K airplay:TB projector:KTW/K vr-headset:VT remote-control:KRY/B drone:KRY/K sim-card:YK monitor-speaker:TBK/K tablet-smartphone:OP
columns:TB crop:V drag-handle:V kanban:TPYB layers:VPY layout:YTP layout-grid:YPTG maximize:B minimize:B sidebar:BT sort:B table:TB toggle:GW zoom:T/O circle-dot:R text-cursor-input:WT/K panel:TB app-window:WB gallery-horizontal:PV/V picture-in-picture:TB
pipette:TRK/K component:VPYB lasso:O blocks:YPB ungroup:BP contrast:WK rows:TB grid:YPTG align-top:VP/K align-bottom:VP/K square-dashed:B table-of-contents:V square-split-horizontal:TB
align:B bold:V hash:P heading:V italic:V language:B/P quote:P strikethrough:R/B type:V underline:V/P indent:B/P subscript:V superscript:V highlighter:YP/P pilcrow:V/V remove-formatting:V@R wrap-text:B signature:B/N sigma:V case:V/V spell-check:V/V@G text-search:B
regex:P a:V text-cursor:B text-quote:B/P list-todo:G
anchor:B/B building:TYB car:RTY/K compass:WR crosshair:R globe:TB map:GYT mountain:KW navigation:R plane:T route:RG/B mosque:CGY/Y@Y map-pin:RW locate:R/K footprints:N church:CRN/Y traffic-light:KRYG mountain-snow:KW map-pinned:GRW map-pin-house:RWY
castle:KRB ferris-wheel:YPB/P roller-coaster:RY/B tram-front:YTR/K cable-car:RTK/K caravan:CTP/K tractor:RTK/K tickets-plane:OTB baggage-claim:NOB/K lighthouse:WRY/K volcano:NRO
bot:KTB/R braces:P brain:P bug:RK/K code:V git:B/O git-branch:O/K git-commit:O/K git-merge:V/K git-pull-request:G/K git-fork:O/K git-compare:B/K git-graph:P/K git-cherry-pick:R/K sparkles:YPB terminal:G wand:YP/V@V webhook:P/V wrench:K square-terminal:VG command:K api:B
variable:P database:TB/B binary:G/G parentheses:P square-code:V square-function:V container:OYK logs:Y/N folder-code:YO flask-round:TG/K server-crash:BK
eye:WB fingerprint:V key:Y lock:YK/K shield:BT unlock:YK/K scan-face:Y/B siren:RK/Y@Y scan-eye:WB/K key-round:Y rectangle-ellipsis:K spy:KNV door-lock:NYK
activity:R chart:BPY/K chart-area:VP/K chart-bar:BPY/K chart-line:P/K chart-pie:BPY gauge:WR trending-down:R trending-up:G trending-up-down:G chart-candlestick:GR/K chart-funnel:VPO chart-donut:BPY chart-spline:P/K chart-radar:BP/K chart-network:BPY/K chart-treemap:BPYG chart-gantt:BPY/K chart-scatter:P/K
cloud-lightning:KY/Y@Y cloud-rain:T/B@B cloud-snow:T/B@B cloud-sun:TY/Y droplet:B leaf:G/G moon:V snowflake:T sun:Y/O thermometer:WR/R umbrella:RYB/N wind:T rainbow:RYB sunrise:Y/O@O sunset:O/P@P sun-moon:YV/O cloud-fog:T/K cloud-drizzle:T/B@B droplets:B
cloud-moon:TV cloud-sun-rain:TY/Y@B cloud-hail:T/B@B tornado:K thermometer-sun:WYR/O waves:B moon-star:V@Y cloud-moon-rain:TV/B@B
award:YR/R book-open:WB briefcase:NYO/N circle:P coffee:OWN/K crown:YRP flame:OY graduation-cap:BY/Y hammer:KN/N heart-pulse:R hexagon:B lightbulb:YK/K paintbrush:NKP/P palette:CRBGYV pill:RW puzzle-piece:G rocket:WRTO/O ruler:Y square:G target:RWR triangle:O trophy:YNO/O
scale:Y/N party-popper:YRPB/G@P balloon:P/K gem:TVB infinity:V stamp:NRK gavel:NY/N life-buoy:RW shapes:RBY cube:TBV boxes:NOY shovel:KN/N hard-hat:YO dices:WR glasses:T/K bomb:KO/O feather:T/K flashlight:KYR/K@Y magnet:RK paint-roller:PK/K paint-bucket:KBR/K@B swords:K/N axe:KN/N
pickaxe:K/N drill:YKO/K toolbox:RYK/K screwdriver:OK/K bell-concierge:YNK/K glass-water:TB plumbob:G shoe:RW fire-extinguisher:RWK/K pinata:PYB/G
utensils:K/K chef-hat:WK pizza:YRN burger:OG/N salad:GOR soup:OWR/K egg:WY cooking-pot:RK/K cake:PWN/B ice-cream:PNW cookie:NO donut:PN apple:RG/N cup-soda:RWT/W beer:YW/K wine:VT/K popcorn:RWY bread:NC baguette:N croissant:Y wheat:Y/N oven:KTR/K rolling-pin:N/O
baby-bottle:WTP milk:WTB carrot:O/G cherry:RG/G banana:YN/N grape:VG/G citrus:OY beef:RWF drumstick:NW sandwich:NGR lollipop:PW/K candy:PV martini:TGO/O utensils-crossed:K cake-slice:PCR ice-cream-bowl:PTW egg-fried:WY ham:PW/W chili:R/G avocado:GNY watermelon:RG taco:YGR hot-dog:NRY french-fries:RY/Y
pretzel:N toaster:KNR/K pear:G/N peach:FG/N
stethoscope:K/B syringe:TKR/K hospital:WRT ambulance:WRTY/K bandage:FN briefcase-medical:RWK/K tooth:W accessibility:B dental-chair:TKB/K tooth-crown:WY pill-bottle:OW bone:W ear:F virus:G/G weight:KW face-mask:T/K lungs:P/K crutch:K hand-sanitizer:TWB/K hospital-bed:TWB/K
school:YRB/R backpack:RYO/K presentation:WBK/K microscope:KB/K flask-conical:TV/K atom:RY telescope:VKY/K dna:BP test-tube:TG/K playground:RYB/K crayon:RO pencil-ruler:YOT book-open-check:WB certificate:CRY book-heart:PRW drafting-compass:Y/K abacus:CRB/N
tree-pine:G/N flower:PYG/G sprout:G/G palm-tree:GN/N paw-print:N dog:NC cat:OP bird:TO/O fish:BO rabbit:WP turtle:GN/G butterfly:VP/K recycle:G tree-deciduous:G/N trees:G/N clover:G/G cactus:GP/G bee:YKT/K mushroom:RWC flower-2:PG/G leafy-green:G/G snail:NY/N worm:P squirrel:ONC rat:KP/P
snake:GY/R cow:WNP/N elephant:KP shrimp:O/O whale:BT/T dolphin:BT octopus:VP ladybug:RK/K ant:N/N
sofa:VP/N bed:BWT/N lamp:YN/N bath:TW/K door-open:NOY/K refrigerator:TK/K washing-machine:WTB toilet:WTK house-plus:YB/R door-closed:NY armchair:OR/N lamp-desk:YK/K fan:TB/K air-vent:WKB heater:KO/O microwave:KTR shower-head:K/B fence:NC house-wifi:YB/R potted-plant:OG/G lamp-floor:YK/N
lamp-ceiling:YO/K bed-double:BWT/N bed-single:BWT/N blinds:CK/K vacuum:RKT/K iron:B
luggage:ON/K hotel:CBY tent:OYN plane-takeoff:T/K plane-landing:T/K passport:BY binoculars:KT signpost:NY/N bus:YTR/K train:RTY/K ship:RWB/K taxi:YTK/K motorcycle:RK/K fuel:RTK/K parking:B traffic-cone:OW/O satellite:KB/Y car-front:RTY/K stroller:PV/K sailboat:RWN/N helicopter:RTY/K
dumbbell:K/K medal:YRB football:WK basketball:O volleyball:WYB tennis:G person-running:O/O bike:R/K baseball:WR golf:RG/K person-swimming:FB/B cricket:NR/N chess:K flag-checkered:WK/K hockey:N skateboard:RY/O snowboard:VY boxing-glove:R rugby:NW whistle:OK/K surfboard:T fishing-rod:NKR/N kayak:O/N
wand-sparkles:YPV/V brain-circuit:P/B workflow:BPY/K radar:G brain-cog:PK bot-message-square:V text-sparkles:V/B
diya:NO/Y rangoli-pattern:PYB kalash:YOG toran:GY/O marigold:OY lotus:PY/G sparkler:Y/O@Y firecracker:RY/O sky-lantern:OY mithai-box:PYO laddoo:YOK jalebi:O shankh:CP dhak:RY puja-thali:YOK/O pandal:RYB alpana:P pichkari:B gulal:PV/P holi-splash:P water-balloon:B thandai:CG dholak:NR rakhi:R
mehndi-hand:FN paisley:V peacock-feather:GB/G kite:RYBG/B christmas-tree:GYN santa-hat:RWW/W gingerbread-man:N candy-cane:RW sleigh:RY/Y reindeer:NRC/N bauble:RY/Y wreath:GR stocking:RWG mistletoe:GR/R north-star:YO gift-stack:RGY/Y jingle-bells:YR/R fireplace:RKO/K snow-globe:TWWG poinsettia:R nutcracker:R christmas-candle:R holly:G
red-lantern:RY/Y red-envelope:RY firecracker-string:R/Y lion-head:OYW dragon-head:G mandarin-orange:OG/G dumpling:CN gold-ingot:YO lucky-coin:YO paper-fan:RCY/N plum-blossom:PY/N chinese-knot:R lunar-drum:R teapot:RY/Y chopsticks:R bamboo:G
love-letter:WR heart-pair:RP rose-bouquet:RGP/G choco-strawberry:RNG teddy-bear:NCF heart-gift:PRY champagne-toast:TY/K cupid-bow:N/R chocolate-box:RNP love-scroll:C hot-cocoa:RNW/R heart-balloon:R/K ring-box:RTW/Y rose:R love-lock:PY/K
jack-o-lantern:OY/G ghost:W bat:V witch-hat:VOY skull:W cauldron:V candy-corn:YOW spider:VR/V@K spider-web:K haunted-house:VYO/V@Y broom:N coffin:NK tombstone:KG/G black-cat:V candy-bucket:OYP/K crystal-ball:V
avatar:YPB/K avatar-cat:OCP/K avatar-dog:NCP avatar-fox:OWC avatar-panda:WK avatar-bear:NCF avatar-bunny:WP avatar-owl:N avatar-penguin:BWO avatar-frog:G avatar-koala:KP avatar-tiger:OCW avatar-unicorn:WPY avatar-monster:G avatar-monster-horns:VYO avatar-monster-fluffy:B avatar-alien:G avatar-robot:K avatar-ghost:W avatar-dino:G cloud-rain-wind:T/B@B thermometer-snowflake:WR/T@T sun-snow:Y/TO@T nav:B phone-call:G@B volume-1:Y/B heading-1:V@P
weather:TY/Y@B wind-speed:T sale-sticker:P progress-ring:V chat-count:T rating-stars:Y speech-bubble-text:T uv-index:Y/O humidity:TB folder-label:YP price-tag:G ribbon-label:R step-number:B
stopwatch:WR/K timer-ring:TR/K avatar-initials:V app-badge:B cart-count:O/K digital-clock:G keycap:WK dice:W gauge-value:W/R cellular-tech:T
`
const FLAGS = { 'image-off': { base: 'image', only: 1 },
  'avatar-bunny': { nocut: 1 }, 'briefcase-business': { nocut: 1 },
  'calendar-cog': { base: 'calendar' }, 'camera-plus': { base: 'camera', only: 1 }, 'alarm-clock-check': { clear: 1 }, 'alarm-clock-plus': { clear: 1 }, 'map-pin-plus': { clear: 1 },
  'bluetooth-connected': { line: 1 }, 'wifi-low': { line: 1 }, pretzel: { line: 1, open: 1 }, 'battery-medium': { nocut: 1 }, drone: { nocut: 1 }, fan: { nocut: 1 },
  'person-cycling': { nocut: 1 }, 'scan-qr-code': { nocut: 1 }, 'locate-fixed': { nocut: 1 }, 'chart-donut': { hole: 1 }, leaf: { split: 1 }, 'leafy-green': { split: 1 },
  'circle-check-big': { over: 1 }, 'traffic-light': { each: 1 }, 'loader-pinwheel': { each: 1 },
  signal: { nocut: 1 }, 'chart-bar': { nocut: 1 }, diya: { nocut: 1 }, flower: { nocut: 1 }, stethoscope: { nocut: 1 },
  palette: { each: 1 }, 'layout-grid': { each: 1 }, blocks: { each: 1 }, shapes: { each: 1 }, 'chart-bubble': { each: 1 }, component: { each: 1 },
  wifi: { line: 1 }, 'wifi-off': { line: 1 }, bluetooth: { line: 1 }, home: { front: 1 }, 'house-plus': { front: 1 }, 'house-wifi': { front: 1 }, scissors: { line: 1, open: 1 }, unlink: { line: 1, open: 1 },
  'file-spreadsheet': { nocut: 1 },
  snowman: { w: 1.4 }, 'dragon-head': { w: 1.4 } }

const MAP = new Map(COLORS.trim().split(/\s+/).map(e => { const i = e.indexOf(':'); return [e.slice(0, i), e.slice(i + 1)] }))
const PEOPLE = /^avatar-(man|woman|person|boy|girl|baby|teen|older)/
export function tune(name = '') {
  const t = { ...(FLAGS[name] || {}) }
  if (PEOPLE.test(name)) t.keep = true
  let k = String(name)
  while (k && !MAP.has(k)) k = k.includes('-') ? k.slice(0, k.lastIndexOf('-')) : ''
  if (k) { const [c, s] = MAP.get(k).split('@'); if (c) t.c = c; if (s) t.s = s }
  return t
}
