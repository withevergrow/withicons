// KAWAII natural colours: which candy colours an icon wears, chosen for its subject.
//
// Every colour is one of the six fill roles (--with-kawaii-fill-1..6, so palettes and overrides keep working) with a
// fallback tuned to the subject: the pink role also holds red, the peach role orange and brown, the lemon role cream and
// gold, the mint role leaf green, the blue role grey, the lavender role grape. White paints with the shine role.
//
// MAP lines read   colours: icons   and the colours go to the body's cells from the largest to the smallest (equal
// twins share one; the last colour repeats). A variant without a line of its own (calendar-check, cloud-off) wears its
// base's colours; anything else falls back to its category. The second colour also paints a handle or cable tube.
//   ~leaf  the colour of tubes and beads beside the body (default: the second colour)
//   /joy /sleepy ...  expression      !  no face      +  closed rings the skeleton leaves empty are painted too
export const TOK = {
  pink: [1, '#FF6FA5', 0.55], red: [1, '#FF4F5E', 0.72], rose: [1, '#FF8FB8', 0.42],
  peach: [2, '#FF9A66', 0.66], orange: [2, '#FF8A2B', 0.75], brown: [2, '#B86A35', 0.68], skin: [2, '#FFC49B', 0.72], tan: [2, '#D9A066', 0.66],
  lemon: [3, '#FFD23A', 0.72], gold: [3, '#FFB92E', 0.8], cream: [3, '#FFE2A8', 0.6],
  mint: [4, '#45D99A', 0.55], leaf: [4, '#35B96B', 0.66], lime: [4, '#9ADB4B', 0.62],
  sky: [5, '#5AB4FF', 0.55], navy: [5, '#3E78E0', 0.66], ice: [5, '#8FD3FF', 0.36], grey: [5, '#8FA3BF', 0.5], steel: [5, '#9FB2CC', 0.34],
  lilac: [6, '#A98BFF', 0.58], grape: [6, '#8A55E8', 0.66], dusk: [6, '#6C5FA8', 0.66],
  white: [5, '#C4D4EC', 0.32], milk: [3, '#FFF1D2', 0.55], dark: [6, '#4A4560', 0.72],
}
const IDS = Object.keys(TOK)
export const WHITE = IDS.indexOf('white')
export function paint(t) {
  const [slot, hex, op] = TOK[typeof t === 'number' ? IDS[t] : t] || TOK.pink
  return { fill: `var(--with-kawaii-fill-${slot}, ${hex})`, 'fill-opacity': op }
}

const MAP = `
pink: heart chevron-down chevron-left chevron-right chevron-up close
pink !: heart-pulse heart-crack heart-plus
sky lilac: chevron-first chevron-last chevrons-up-down chevrons-left chevrons-right chevrons-up chevrons-down
peach: cursor mouse-pointer-click
ice sky pink !: external-link
lemon red brown !: home house-plus house-wifi
red white !: map-pin map-pinned
lilac pink mint: menu
pink lemon mint: more-horizontal more-vertical
ice lemon: search zoom-in zoom-out
lemon: circle-chevron-down circle-chevron-right circle-chevron-left circle-chevron-up
skin: hand hand-grab hand-metal hand-helping thumbs-up thumbs-down
sky: arrow-down arrow-left arrow-right arrow-up arrow-big-up arrow-big-down arrow-big-left arrow-big-right
lilac: arrow-down-right arrow-up-left arrow-up-right arrow-down-left move move-diagonal rotate-3d
mint: refresh rotate-ccw rotate-cw corner-down-right corner-down-left corner-up-left corner-up-right split
pink sky: swap arrow-left-right arrow-up-down arrow-right-left arrow-down-up
mint lilac: arrow-down-to-line arrow-up-from-line arrow-right-to-line arrow-left-to-line
peach: circle-arrow-left circle-arrow-right circle-arrow-up circle-arrow-down
peach: undo undo-2 redo redo-2
pink: bookmark bookmark-plus bookmark-check
mint: check check-check copy-check
tan white lemon !: clipboard clipboard-list clipboard-check clipboard-x clipboard-pen clipboard-plus
sky ice: copy copy-plus files
mint sky !: download upload
white lemon peach pink !: edit
pink sky !: eraser
sky: link link-2 unlink
peach: minus minus-circle
tan white peach !: paste
grey lemon !: pen-tool
lemon peach pink !: pencil pencil-off pen-line
red grey: pin pin-off
mint: plus plus-circle
sky white grey !: save save-all
steel pink !: scissors
lilac lemon !: settings settings-2
sky pink !: share share-2
sky sky grey /sad: trash trash-2 trash-x
mint: square-plus list-plus
peach: square-minus list-minus
pink: square-x list-x x-circle circle-x badge-x
tan brown !: archive archive-restore
sky !: filter filter-x list-filter
sky pink !: flip-horizontal
lilac: grip-horizontal drag-handle
pink sky !: replace bring-to-front send-to-back
lilac pink !: scan-line scan scan-text scan-barcode scan-qr-code
sky lilac !: scan-search scan-eye
lemon lilac !: scan-face
pink white grey !: spray-can
mint white !: toggle toggle-right
sky lemon: sliders sliders-horizontal
pink !: alert-circle octagon-alert octagon-x siren shield-alert shield-x
lemon !: alert-triangle badge-alert
sky !: badge-check info-circle badge-info
red !: ban
gold orange /joy: bell bell-ring bell-plus bell-dot bell-minus
mint !: check-circle check-square circle-check-big circle-check
red brown !: flag flag-off
lilac !: help-circle badge-help
lilac: loader loader-circle circle-dashed
lilac pink !: loader-pinwheel
gold /wink: star star-half star-off
mint: signal signal-high signal-zero
sky lemon !: bluetooth bluetooth-connected bluetooth-off
mint !: badge-plus badge-minus
sky: fast-forward rewind skip-back skip-forward
dusk ice !: film
ice leaf lemon !: image image-plus image-off image-down image-up image-minus image-play image-sparkles images file-image
lilac grey: microphone microphone-off mic-vocal mic-2
lilac: music-note music-2 music-off list-music file-audio
mint: play
lemon: pause
pink: stop repeat repeat-1 shuffle
lilac sky !: video-camera video-off video-plus video-call
sky mint: volume volume-1
sky pink !: volume-off
mint !: circle-play
lemon !: circle-pause
pink !: circle-stop
lilac: captions
pink: audio-lines audio-waveform
peach cream grey !: radio
lilac pink !: podcast
sky ice: cast airplay screen-share screen-share-off
dusk pink lemon !: disc
dark white !: clapperboard
orange tan cream !: guitar
white dark: piano
grey ice !: aperture
sky pink !: radio-tower
grey sky pink !: camera camera-off camera-plus switch-camera
sky mint !: monitor-play tv
pink cream grey !: cassette-tape
orange brown !: violin
gold: trumpet
lilac !: list-video square-play
ice grey !: tv-minimal
lilac cream !: book notebook notebook-pen
ice sky: cloud
milk lemon: file file-text file-plus file-check file-minus file-x
milk sky: file-code file-json file-terminal file-diff file-symlink file-input file-output file-up file-down file-question file-scan file-signature file-user
milk red: file-pdf file-heart
milk mint: file-spreadsheet file-chart
milk lilac: file-video
milk lemon: file-archive file-lock file-key file-warning file-badge file-box file-clock file-cog file-pen file-search
lemon gold: folder folder-open folder-plus folder-closed folder-minus
grey: paperclip
lemon gold !: sticky-note
white grey sky !: newspaper
red sky lemon !: library
cream lemon !: notepad-text scroll-text logs
lemon white: book-open-text book-open book-open-check
red cream !: book-marked book-heart
pink: at-sign
lilac grey !: headset headphones
sky ice !: inbox
pink rose /cat: mail mail-check mail-plus mail-x mail-search mail-warning mails
rose white pink !: mail-open
orange white lemon !: megaphone megaphone-off
sky /joy: message-circle
mint /cat: message-square
sky mint: messages messages-square
mint !: phone phone-call phone-off phone-incoming phone-outgoing phone-missed phone-forwarded phone-plus
lilac: reply reply-all forward
peach: rss
sky ice: send send-horizontal
lilac: voicemail
tan cream !: contact contact-round address-book
sky ice grey: smartphone smartphone-message smartphone-charging smartphone-lock tablet tablet-smartphone
lemon grey !: walkie-talkie
cream sky pink !: postcard
white sky lilac !: id-card
tan sky: log-in log-out
lemon: smile laugh meh frown worried surprised wink smile-plus
red: angry
ice lilac skin +: user-circle
lilac skin: user user-check user-minus user-plus user-x user-round user-round-check user-round-plus
sky skin: user-cog user-search user-pen user-lock user-star user-clock user-key
pink skin: user-heart
mint skin lilac skin: users users-round users-plus users-x
skin peach sky !: handshake heart-handshake
skin pink !: hand-heart
skin cream: baby
sky skin: person-standing person-walking person-dancing
sky red skin: person-cycling bike
red skin: person-running
skin sky: person-swimming
mint leaf !: banknote banknote-arrow-up
lilac: barcode
sky white mint !: calculator
gold lemon !: coins gold-ingot
sky lilac !: credit-card
mint: dollar-sign euro pound-sterling indian-rupee japanese-yen
orange: bitcoin
pink pink lemon mint !: gift gift-stack
milk tan red !: landmark
tan cream !: package package-check package-plus package-x package-open package-search box
orange: percent
lilac pink: qr-code
white mint !: receipt receipt-text
pink lilac /joy: shopping-bag
sky ~lemon: shopping-cart shopping-cart-plus shopping-cart-x
tan brown: shopping-basket
milk red sky white !: store
red: tag
pink: ticket ticket-percent ticket-check
orange sky grey: truck
brown tan /cat: wallet wallet-cards wallet-minimal briefcase briefcase-business
pink: piggy-bank
skin gold !: hand-coins
red !: badge-percent
steel orange !: warehouse
peach grey sky !: factory
mint !: badge-dollar-sign
sky: shirt
sky mint !: contactless
grey lemon !: vault
gold !: circle-dollar-sign
grey mint white !: cash-register
orange grey: forklift
ice red red !: alarm-clock alarm-clock-off alarm-clock-check alarm-clock-plus
white red !: calendar calendar-check calendar-days calendar-plus calendar-clock calendar-x calendar-span calendar-minus calendar-heart calendar-search calendar-off calendar-cog calendar-fold calendar-dates
lemon !: clock clock-alert clock-check clock-plus
mint !: history
cream tan brown !: hourglass
ice orange !: timer timer-off timer-reset
mint: battery battery-charging battery-full
lemon: battery-medium
red: battery-low
lilac sky !: cpu circuit-board
lilac pink /joy: gamepad
grey ice: keyboard keyboard-off
sky grey: laptop monitor monitor-off monitor-check monitor-speaker monitor-smartphone
white pink: mouse
grey lemon: plug plug-zap unplug
pink: power
grey white mint !: printer printer-check
sky mint !: server server-off server-cog server-crash
peach ice !: watch
sky sky: wifi wifi-off wifi-low
dark grey pink !: speaker
grey mint !: hard-drive
lilac grey: usb cable
white sky !: router
sky white dark !: webcam
sky mint lemon !: network
ice grey orange !: satellite satellite-dish
gold /joy: zap zap-off
navy grey: sd-card sim-card
grey sky: ethernet-port
white grey: cctv
white ice !: projector
lilac dark !: vr-headset
dark red grey !: remote-control
grey sky !: drone
sky pink !: columns columns-3 square-split-horizontal
grey: crop pipette
pink lemon mint sky !: kanban layout-grid layout-dashboard shapes blocks boxes component grid-2x2 grid-3x3
lilac sky mint !: layers
mint lilac !: layout-list layout-template layout-panel-left
lilac: maximize minimize maximize-2 minimize-2
ice sky + !: sidebar panel-right panel-bottom panel-left-close panel-left-open panel-top panel-right-close panel-left app-window rows
mint: sort
white mint !: table
sky !: circle-dot
lemon !: text-cursor-input
pink sky pink !: gallery-horizontal
sky pink !: picture-in-picture
tan: lasso
sky pink: ungroup
dark white !: contrast
mint sky: list-tree list-ordered list-checks list-todo list list-collapse list-start table-of-contents
pink mint: align-top align-bottom
lilac: square-dashed
sky pink: sort-alpha
sky: align-center align-justify align-left align-right wrap-text indent-increase indent-decrease
lilac pink: bold italic underline strikethrough type heading hash remove-formatting
lilac pink: heading-1 heading-2 heading-3 heading-4 a-large-small case-sensitive case-upper case-lower a-arrow-up a-arrow-down
pink sky: language
lemon: quote text-quote
pink lilac: subscript superscript
lemon peach !: highlighter
lilac: pilcrow sigma variable
navy grey: signature
sky mint: spell-check text-search text-cursor
red grey !: anchor
sky lemon !: building building-2
red ice dark: car car-front
white red grey !: compass
red: crosshair locate-fixed
sky mint !: globe globe-lock
mint sky lemon red !: map
grey white: mountain mountain-snow
sky: navigation navigation-2
white sky: plane
pink sky: route
gold sky milk !: mosque
peach: footprints
milk red brown !: church
dark red lemon mint !: traffic-light
grey red lilac !: castle
red lemon sky mint lilac: ferris-wheel
red lemon sky !: roller-coaster
red ice !: tram-front
red ice grey !: cable-car
cream sky pink !: caravan
leaf lemon dark !: tractor
sky lemon: tickets-plane
lilac !: baggage-claim
white red lemon ~lemon !: lighthouse
brown orange red !: volcano
sky lemon pink: bot bot-off bot-message-square
lilac: braces code code-xml parentheses
pink /joy: brain brain-cog brain-circuit
red dark: bug bug-off ladybug
lilac pink: git-branch git-commit git-merge git-pull-request git-fork git-compare git-graph git-branch-plus git-cherry-pick git-pull-request-closed git-pull-request-draft
gold lemon !: sparkles text-sparkles
dusk lilac !: terminal square-terminal square-code
lilac lemon: wand wand-sparkles
pink sky mint: webhook workflow
grey: wrench
lilac: command regex
sky mint !: api
sky !: cloud-cog cloud-lock cloud-check cloud-alert cloud-off cloud-upload cloud-download
lilac sky: database database-zap database-backup
mint sky: binary
lilac !: square-function rectangle-ellipsis
sky ice grey !: container
mint ice lilac: flask-round flask-conical
white sky dark !: eye eye-off
lilac: fingerprint
gold grey: lock lock-keyhole unlock
gold: key key-round key-square
sky mint: shield shield-check shield-off shield-user shield-plus shield-question shield-half shield-ban shield-ellipsis
dark red: spy
tan brown !: door-lock door-open door-closed
pink: activity
sky pink mint: chart-area
sky pink lemon: chart-bar chart-bar-horizontal chart-bar-increasing chart-bar-decreasing chart-histogram chart-waterfall chart-column-stacked chart-gantt
pink sky: chart-line chart-spline
pink sky lemon !: chart-pie chart-donut chart-treemap
pink sky: chart-scatter chart-bubble chart-network chart-radar
mint pink: chart-candlestick
lilac pink lemon sky !: chart-funnel
mint lemon !: gauge
pink: trending-down
mint: trending-up trending-up-down
sky lemon /shock: cloud-lightning
sky navy /sad: cloud-rain cloud-drizzle cloud-rain-wind cloud-hail
ice sky /calm: cloud-snow cloud-fog
ice gold !: cloud-sun cloud-sun-rain cloud-moon cloud-moon-rain
sky /joy: droplet droplets droplet-off
leaf lime: leaf
lemon lilac /sleepy: moon
lemon gold !: moon-star
sky ice: snowflake
gold orange ~sky !: sun-snow
gold orange /joy: sun
gold orange !: sun-moon sun-dim sunrise sunset
white red !: thermometer
white gold red !: thermometer-sun
white red ~sky !: thermometer-snowflake
pink lilac brown !: umbrella umbrella-off
sky: wind waves
red lemon mint sky !: rainbow
grey: tornado
gold red !: award medal
gold red ~gold !: trophy
pink /cat: circle
brown cream: coffee hot-cocoa
gold red: crown
orange lemon /joy: flame
dusk lemon: graduation-cap
grey tan: hammer gavel
mint /smile: hexagon
lemon grey /joy: lightbulb lightbulb-off
pink tan grey: paintbrush
tan red lemon mint sky !: palette
red white: pill
mint: puzzle-piece
white red sky orange: rocket
lemon !: ruler pencil-ruler
sky /cat: square
red white !: target
peach /joy: triangle
gold grey: scale
lilac lemon pink !: party-popper
red /joy: balloon
sky ice !: gem
lilac pink: infinity
brown red !: stamp
red white !: life-buoy
lilac sky !: cube
grey tan: shovel axe
tan grey: pickaxe
gold orange !: hard-hat
white pink: dices
ice dark !: glasses binoculars
dark orange: bomb
sky ice: feather
lemon grey !: flashlight
red steel !: magnet
sky red grey !: paint-roller
grey sky !: paint-bucket
steel gold brown: swords
orange grey dark !: drill
red grey dark !: toolbox
red steel !: screwdriver
gold brown: bell-concierge
ice sky: glass-water
mint lime: plumbob
steel: utensils utensils-crossed
white: chef-hat
gold red red !: pizza
orange orange ~leaf !: burger
sky lime red !: salad
red orange !: soup cup-soda
milk: egg
red grey: cooking-pot
pink cream red !: cake cake-slice
orange pink brown: ice-cream
tan brown: cookie
pink tan !: donut
red leaf /joy: apple
gold white: beer
grape ice: wine
ice lime red: martini
red white lemon !: popcorn
tan cream: bread toaster
gold: baguette croissant wheat
grey dark orange !: oven microwave
tan brown !: rolling-pin
ice pink cream: baby-bottle
white sky: milk
orange leaf: carrot
red leaf /joy: cherry
lemon: banana
grape grape leaf: grape
orange lemon leaf !: citrus mandarin-orange
red white: beef
brown cream: drumstick
gold lime red: sandwich
pink white: lollipop candy
pink cream brown: ice-cream-bowl
white gold !: egg-fried
pink cream: ham
red leaf: chili
leaf lime brown !: avocado
leaf red !: watermelon
gold leaf red: taco
tan red lemon !: hot-dog
red ~gold: french-fries
brown: pretzel
lime leaf /joy: pear
peach leaf /joy: peach
grey dark: stethoscope
ice mint grey !: syringe
white red sky !: hospital
white red ice !: ambulance
cream skin: bandage
red white !: briefcase-medical
white /joy: tooth
sky !: accessibility
mint grey !: dental-chair
white gold !: tooth-crown
orange white: pill-bottle
white: bone
skin: ear
lime: virus
grey white: weight
ice sky: face-mask
pink: lungs
tan grey: crutch
sky white !: hand-sanitizer
white sky grey !: hospital-bed
red cream sky !: school
red orange lemon: backpack
white sky brown !: presentation
grey sky: microscope
sky lemon pink !: atom
lilac gold: telescope
sky pink: dna
mint ice: test-tube
lemon red sky: playground
pink: crayon
cream gold red !: certificate
grey lemon: drafting-compass
tan red !: abacus
leaf brown: tree-pine tree-deciduous palm-tree
leaf leaf ~brown: trees
pink lemon leaf: flower
leaf: sprout clover cactus
pink rose: paw-print
orange cream: cat
tan brown: dog
lemon orange: bird
orange lemon /joy: fish
white pink: rabbit
leaf lime: turtle bamboo
lilac pink dark: butterfly
leaf: recycle
lemon ice lemon: bee
red cream: mushroom
pink leaf: flower-2 rose
lime: leafy-green
tan lime: snail
pink: worm
orange cream: squirrel
grey: rat
leaf: snake
white pink brown: cow
grey pink: elephant
orange: shrimp
sky ice: whale dolphin
lilac: octopus
brown: ant
mint leaf !: sofa armchair
sky white tan !: bed bed-double bed-single
lemon brown: lamp lamp-desk lamp-floor lamp-ceiling
white ice: bath
mint !: refrigerator
white ice sky !: washing-machine
white sky !: toilet
sky grey: fan
white ice !: air-vent
grey orange: heater
grey ice: shower-head
tan: fence
orange leaf !: potted-plant
cream sky !: blinds
red dark: vacuum
sky grey: iron
lilac grey !: luggage
sky lemon red !: hotel
orange cream !: tent
white sky: plane-takeoff plane-landing
navy gold !: passport
tan lemon !: signpost
lemon ice dark: bus
sky ice red !: train
red white sky ~sky !: ship
lemon ice dark: taxi
red grey: motorcycle
red white !: fuel
sky !: parking
orange white: traffic-cone
pink lilac grey: stroller
white red tan ~sky !: sailboat
red ice grey !: helicopter
grey dark: dumbbell
white dark !: football
orange !: basketball
white sky lemon !: volleyball
lime !: tennis
white red !: baseball
white red leaf !: golf
tan red: cricket
tan cream: chess
dark white: flag-checkered
sky orange: skateboard snowboard surfboard
red red white: boxing-glove
brown white: rugby
orange grey !: whistle
grey sky: fishing-rod
red tan !: kayak
mint lime: radar
lilac: message-square-code
orange gold lemon: diya
pink orange lemon: rangoli-pattern
gold leaf orange: kalash
leaf orange: toran
orange gold !: marigold
pink rose leaf !: lotus
gold grey: sparkler
red gold !: firecracker firecracker-string
orange lemon: sky-lantern
pink gold !: mithai-box
gold orange grey !: laddoo
orange: jalebi
cream peach: shankh
red tan !: dhak dholak
gold orange !: puja-thali
red gold: pandal
pink white: alpana
sky pink !: pichkari
tan pink !: gulal
pink sky lemon: holi-splash
sky ice /joy: water-balloon
cream leaf: thandai
red gold !: rakhi
skin brown !: mehndi-hand
grape gold !: paisley
leaf navy gold !: peacock-feather
red lemon sky !: kite
leaf leaf brown gold !: christmas-tree
red white white !: santa-hat
tan pink /joy: gingerbread-man
red white: candy-cane
white red: snowman
red gold: sleigh
brown red ~tan: reindeer
red gold: bauble
leaf red !: wreath
red white: stocking
leaf red !: mistletoe holly poinsettia
gold !: north-star
gold red !: jingle-bells
red orange brown !: fireplace
ice ice tan leaf !: snow-globe
red skin gold: nutcracker
red gold leaf !: christmas-candle
red gold !: red-lantern red-envelope lucky-coin chinese-knot lunar-drum
red gold: lion-head
milk cream: dumpling
red cream !: paper-fan
pink lemon !: plum-blossom
sky ice: teapot
red tan !: chopsticks
rose red white !: love-letter
pink red: heart-pair
pink leaf !: rose-bouquet
brown red leaf: choco-strawberry
tan cream: teddy-bear
pink red !: heart-gift
gold ice pink: champagne-toast
tan red: cupid-bow
pink brown cream !: chocolate-box
cream red !: love-scroll
red pink /love: heart-balloon
pink ice gold !: ring-box
gold red: love-lock
orange lemon leaf ~leaf !: jack-o-lantern
white lilac /joy: ghost
dusk: bat
grape orange !: witch-hat
white: skull
dark lime: cauldron
lemon orange white: candy-corn
dusk: spider spider-web
lilac lemon dusk !: haunted-house
tan gold: broom
brown gold: coffin
grey: tombstone
dark lilac: black-cat
orange lemon: candy-bucket
lilac gold: crystal-ball
orange white: avatar-fox avatar-tiger
orange cream: avatar-cat
tan brown: avatar-dog avatar-bear
white dark: avatar-panda avatar-penguin
white pink: avatar-bunny avatar-unicorn
brown cream: avatar-owl
leaf lime: avatar-frog avatar-dino
grey pink: avatar-koala
lilac: avatar-monster
pink lemon: avatar-monster-horns
sky ice: avatar-monster-fluffy
lime: avatar-alien
sky lemon: avatar-robot
white lilac: avatar-ghost
`
const BY = new Map()
for (const line of MAP.split('\n')) {
  const k = line.indexOf(':')
  if (k < 0) continue
  const head = line.slice(0, k).trim().split(/\s+/), list = head.filter(t => TOK[t])
  const tk = head.find(t => t[0] === '~')
  const e = { list, tubeTok: tk ? IDS.indexOf(tk.slice(1)) : null, face: !head.includes('!'), all: head.includes('+'), expr: (head.find(t => t[0] === '/') || '').slice(1) || null }
  for (const n of line.slice(k + 1).trim().split(/\s+/)) if (!BY.has(n)) BY.set(n, e)
}
export const hasColour = n => BY.has(n)

const CAT = {
  ai: 'lilac pink', arrows: 'sky lilac', navigation: 'sky pink', actions: 'mint sky', status: 'lemon pink', media: 'lilac pink', files: 'milk lemon',
  communication: 'sky mint', users: 'lilac skin', commerce: 'mint lemon', time: 'lemon red', devices: 'sky grey', layout: 'sky pink', text: 'lilac pink',
  maps: 'mint red', development: 'lilac sky', security: 'sky gold', charts: 'sky pink lemon', weather: 'sky gold', objects: 'peach sky', food: 'peach red',
  health: 'white red', education: 'lemon sky', nature: 'leaf brown', home: 'peach cream', travel: 'sky lemon', sports: 'orange white', loader: 'pink sky lemon',
}
const EXPR = ['smile', 'smile', 'smile', 'cat', 'smile', 'joy', 'cat', 'smile']
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return h >>> 0 }
export function coloursOf(name, category) {
  let e = BY.get(name)
  if (!e) { const w = name.split('-'); for (let k = w.length - 1; k > 0 && !e; k--) e = BY.get(w.slice(0, k).join('-')) }
  if (!e) e = { list: (CAT[category] || 'pink lemon sky').split(' '), face: true, expr: null }
  const L = e.list
  return { ...e, expr: e.expr || EXPR[hash(name) % 8], pick: r => IDS.indexOf(L[Math.min(r, L.length - 1)]) }
}
