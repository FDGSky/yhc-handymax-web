/* YHC Handymax Solutions — Interactive App, Centralized Photos & Trilingual i18n */
'use strict';

const PHOTOS = {
  logoBadge: './assets/yhc_logo_badge.webp',
  hero: './assets/hero_miami_mount.webp',
  marbleFireplace: './assets/work_marble_fireplace.webp',
  soundbarLed: './assets/work_soundbar_led.webp',
  sportsBlueLed: './assets/work_sports_blue_led.webp',
  miamiCondo: './assets/work_miami_condo.webp',
  ps5Wall: './assets/ps5_gaming_wall.webp',
  techPrecision: './assets/tech_precision.webp'
};

const BASES = {
  tv_65: { price: 65, isBundle: false, includesFixedBracket: false, isPs5: false },
  tv_over65: { price: 85, isBundle: false, includesFixedBracket: false, isPs5: false },
  bundle_99: { price: 99, isBundle: true, includesFixedBracket: true, isPs5: false },
  bundle_140: { price: 140, isBundle: true, includesFixedBracket: false, isPs5: false },
  bundle_150: { price: 150, isBundle: true, includesFixedBracket: true, isPs5: false },
  bundle_180: { price: 180, isBundle: true, includesFixedBracket: false, isPs5: false },
  ps5_only: { price: 60, isBundle: false, includesFixedBracket: false, isPs5: true }
};

const BRACKETS = {
  own: { price: 0 },
  included: { price: 0 },
  assemble: { price: 20 },
  fixed_70: { price: 35 },
  motion_70: { price: 60 },
  fixed_100: { price: 65 },
  motion_100: { price: 85 }
};

const ADDONS = {
  hide_tv_cords: { price: 30 },
  soundbar_install: { price: 30 },
  hide_sb_cords: { price: 30 },
  led_lights: { price: 30 },
  ps5_addon: { price: 60 },
  uninstall_tv: { price: 30 },
  second_tech: { price: 80 }
};

const I18N = {
  en: {
    skipLink: 'Skip to content',
    'brand.sub': 'SOLUTIONS · MIAMI',
    'nav.services': 'Services',
    'nav.pricing': 'Pricing',
    'nav.calculator': 'Calculator',
    'nav.work': 'Our Work',
    'nav.areas': 'Areas',
    'nav.faq': 'FAQ',
    'nav.cta': 'Get Quote',
    'drawer.langLabel': 'Language / Idioma',
    'status.open': 'Miami Live · Open Today',
    'status.closed': 'Miami · Next-Day Slots',

    'hero.eyebrow': 'MIAMI-DADE & BROWARD · EN / ES / PT',
    'hero.title': 'TV Mounting & Home Installs Done Level.',
    'hero.lead': 'Anchored into real wall studs, concrete, or marble — never drywall shortcuts. Brackets stocked on-truck up to 100", clean in-wall cable routing, and transparent Miami pricing.',
    'hero.priceNote': 'Standard mounting from $65 · All-in bundles from $99',
    'hero.ctaEstimate': 'Estimate & Book',
    'hero.ctaWhatsapp': 'WhatsApp Now',
    'hero.insetTitle': 'Real Miami Installations',
    'hero.insetAction': 'See 300+ @yhchandymaxsolutions jobs →',

    'trust.llcTitle': 'Florida Active LLC',
    'trust.igTitle': 'Real Field Portfolio',
    'trust.igSub': 'Verified work on @yhchandymaxsolutions',
    'trust.bracketsTitle': 'Brackets On-Truck',
    'trust.bracketsSub': 'Fixed & full-motion mounts ready on-site',
    'trust.langsTitle': 'EN · ES · PT Crew',
    'trust.langsSub': 'English, Español & Português spoken',

    'services.kicker': 'WHAT WE INSTALL',
    'services.title': 'One clean wall. Zero guesswork.',
    'services.sub': 'Engineered for South Florida homes and condos — drywall with studs, concrete block, brick, tile, and marble feature walls.',
    'services.c1.tag': 'From $65',
    'services.c1.title': 'TV Wall Mounting (32"–100")',
    'services.c1.desc': 'Laser-leveled placement on real studs or masonry anchors. Standard up to 65" ($65) or oversized 65"+ ($85).',
    'services.c2.title': 'In-Wall Cable Concealment',
    'services.c2.desc': 'Clean internal HDMI & signal routing through hollow drywall so nothing dangles under your display or soundbar.',
    'services.c3.tag': '$30 each',
    'services.c3.title': 'Soundbars & LED Ambience',
    'services.c3.desc': 'Center-aligned soundbar brackets, soundbar wire hiding, and colorful LED bias backlights installed cleanly up to 80".',
    'services.c4.title': 'PS5 & Gaming Wall Mounts',
    'services.c4.desc': 'Sleek vertical wall mounting for PlayStation 5 beside your screen with breathable airflow clearance and tidy HDMI routing.',
    'services.c5.tag': 'All Surfaces',
    'services.c5.title': 'Concrete, Brick, Tile & Marble',
    'services.c5.desc': 'Diamond/carbide masonry drilling and fireplace heat-clearance calibration for South Florida condos and signature walls.',
    'services.c6.title': 'Brackets Stocked On-Site',
    'services.c6.desc': 'No guessing VESA patterns online. We bring low-profile fixed and full-motion heavy-duty steel brackets straight to your door.',

    'pricing.kicker': 'UPFRONT MIAMI RATES',
    'pricing.title': 'Clear base rates, value bundles & zero surprise add-ons.',
    'pricing.sub': 'Tap any service or bundle below to load it directly into the live estimator.',
    'pricing.t1.title': 'TV Installation up to 65"',
    'pricing.t1.cap': 'Use your own mount or add one',
    'pricing.perTv': 'labor',
    'pricing.t1.f1': 'Laser level & stud/masonry anchor check',
    'pricing.t1.f2': 'Bracket rail mounting & safety lock test',
    'pricing.t1.f3': 'Workspace vacuum & dust cleanup',
    'pricing.selectBtn': 'Select in Calculator',
    'pricing.mostBooked': 'Most Booked',
    'pricing.t2.title': 'TV Installation over 65"',
    'pricing.t2.cap': '66" to 100" large format screens',
    'pricing.t2.f1': 'Heavy-load anchor spacing for oversized frames',
    'pricing.t2.f2': '1 tech + client lift OR optional 2nd tech (+$80)',
    'pricing.t2.f3': 'Precision alignment & safety walkthrough',
    'pricing.t3.title': 'PS5 Wall Mount Setup',
    'pricing.t3.cap': 'Standalone or added to TV visit',
    'pricing.perUnit': 'unit',
    'pricing.t3.f1': 'Flush vertical mount with thermal clearance',
    'pricing.t3.f2': 'Secure drywall or concrete anchoring',
    'pricing.t3.f3': 'Neat power & HDMI routing alignment',
    'pricing.loadBundle': 'Load $99 Bundle',
    'pricing.loadBundle140': 'Load $140 Bundle',
    'pricing.loadBundle150': 'Load $150 Bundle',
    'pricing.loadBundle180': 'Load $180 Bundle',

    'bundles.badge': 'Featured Drywall Bundles · Subject to Active Availability',
    'bundles.title': 'All-In & Multi-TV Promo Packages',
    'bundles.sub': 'Promo pricing applies to hollow drywall walls for concealed cord routing. Confirmed upon booking.',
    'bundles.b1.title': 'All-In Single TV (≤65")',
    'bundles.b1.desc': 'TV install up to 65" + Fixed bracket included + Drywall hidden cords',
    'bundles.b2.title': '2-TV Drywall Bundle (≤65")',
    'bundles.b2.desc': '2 TV installs up to 65" + Drywall hidden cords (use own brackets or add)',
    'bundles.b3.title': 'All-In Large TV (>65")',
    'bundles.b3.desc': 'TV install over 65" + Heavy fixed bracket included + Drywall hidden cords',
    'bundles.b4.title': '2-TV Large Bundle (>65")',
    'bundles.b4.desc': '2 TV installs over 65" + Drywall hidden cords (use own brackets or add)',

    'rates.bracketsTitle': 'Brackets & Hardware',
    'rates.r1': "Assemble client's full-motion bracket",
    'rates.r2': 'Fixed bracket (up to 70")',
    'rates.r3': 'Full-motion bracket (up to 70")',
    'rates.r4': 'Heavy fixed bracket (up to 100")',
    'rates.r5': 'Heavy full-motion bracket (up to 100")',
    'rates.addonsTitle': 'Add-Ons & Concealment',
    'rates.a1': 'Hide TV cords in-wall (drywall only)',
    'rates.a2': 'Soundbar wall installation',
    'rates.a3': 'Hide soundbar cords in-wall (drywall only)',
    'rates.a4': 'Colorful LED backlights + install (up to 80")',
    'rates.a5': 'Uninstall an existing TV',

    'disclosure.title': 'Transparent 70"+ 2-Technician Policy — Avoid the $80 Fee',
    'disclosure.text': 'Televisions 70" and larger safely require two people to lift onto the wall bracket. If a 2nd YHC technician is requested, an $80 two-tech fee applies — 100% avoidable ($0) whenever you or someone on-site can help lift the screen during that 60-second step.',
    'disclosure.accTitle': 'Good to know before booking +',
    'disclosure.accBody': 'In-wall cord concealment runs low-voltage cables inside hollow drywall bays; concrete, brick, tile, and stone walls require masonry anchors and surface cord options. Exact job total is always confirmed upfront before drilling begins, and you pay only after inspection and level check.',

    'quote.kicker': 'INSTANT QUOTE CALCULATOR',
    'quote.title': 'Build your exact Miami estimate in 30 seconds.',
    'quote.sub': 'Configure your TV size, wall type, bracket, and extras — then send the itemized summary straight via WhatsApp or SMS.',
    'quote.s1': 'Select Base Installation or Bundle',
    'quote.s2': 'Wall Surface Type',
    'quote.s3': 'Wall Bracket Option',
    'quote.s4': 'Add-Ons & Finishing Touches',
    'quote.s5': 'Your Details & Preferred Time',

    'est.b.tv65': 'TV Installation (up to 65")',
    'est.b.tvOver65': 'TV Installation (over 65")',
    'est.b.b99': 'All-In Single TV (≤65" + Fixed Bracket + Drywall Hide Cords)',
    'est.b.b140': '2-TV Drywall Bundle (≤65" each + Hidden Cords)',
    'est.b.b150': 'All-In Large TV (>65" + Big Fixed Bracket + Drywall Hide Cords)',
    'est.b.b180': '2-TV Large Bundle (>65" each + Hidden Cords)',
    'est.b.ps5': 'PS5 Wall Installation Only',

    'est.w.drywall': 'Drywall w/ studs (In-wall cords supported)',
    'est.w.masonry': 'Concrete / Brick / Tile (Masonry anchors)',
    'est.w.fireplace': 'Marble / Over Fireplace',
    'est.w.hintMasonry': 'Note: Concrete, brick, tile, and marble walls cannot carry hidden cords inside drywall bays; drywall cord concealment switches are disabled for this surface.',
    'est.w.hintBundleMasonry': 'Promo note: In-wall cord hiding bundles require standard hollow drywall. Select Drywall above or switch to Standard TV Mounting ($65 / $85) for masonry/marble.',

    'est.bracketIncluded': 'Fixed bracket is already included at $0 in your selected All-In Bundle.',
    'est.bracketPs5': 'PS5 wall mount includes console hardware mounting; TV brackets are not required.',
    'est.br.own': 'Have my own bracket',
    'est.br.included': 'Fixed bracket (Included in Bundle)',
    'est.br.assemble': 'Assemble my full-motion bracket',
    'est.br.fixed70': 'Fixed bracket (up to 70")',
    'est.br.motion70': 'Full-motion bracket (up to 70")',
    'est.br.fixed100': 'Heavy fixed bracket (up to 100")',
    'est.br.motion100': 'Heavy full-motion bracket (up to 100")',

    'est.ad.hideTv': 'Hide TV cords in-wall (drywall only)',
    'est.ad.soundbar': 'Soundbar wall installation',
    'est.ad.hideSb': 'Hide soundbar cords in-wall (drywall)',
    'est.ad.led': 'Colorful LED backlights + install (≤80")',
    'est.ad.ps5': 'Add PS5 wall installation',
    'est.ad.uninstall': 'Uninstall old TV',
    'est.ad.twoTech': 'Request 2nd Technician for 70"+ TV (Avoidable $0 if you help lift)',

    'quote.f.name': 'Full Name',
    'quote.f.namePh': 'e.g. Carlos Mendez',
    'quote.f.city': 'City or 5-Digit ZIP',
    'quote.f.cityPh': 'e.g. Brickell / 33131',
    'quote.f.window': 'Preferred Window',
    'quote.win.sameDay': 'Same-Day (Next Available)',
    'quote.win.tomAm': 'Tomorrow Morning (9 AM - 1 PM)',
    'quote.win.tomPm': 'Tomorrow Afternoon (1 PM - 6 PM)',
    'quote.win.week': 'Flexible This Week',
    'quote.f.line': 'Send Request To Line',
    'quote.f.notes': 'Optional Notes (TV sizes, wall outlet location, condo COI, extra shelving)',
    'quote.f.notesPh': 'e.g. 75" Samsung in Doral, concrete wall',

    'ticket.kicker': 'LIVE ESTIMATE SUMMARY',
    'ticket.totalLabel': 'Estimated Total',
    'ticket.disclaimer': 'Final exact price is confirmed before work begins. Pay only after inspection & level check.',
    'ticket.waBtn': 'Send Estimate via WhatsApp',
    'ticket.smsBtn': 'Send SMS',
    'ticket.copyBtn': 'Copy Quote',
    'ticket.callBtn': 'Prefer a call?',
    'ticket.wallLabel': 'Wall Surface',
    'ticket.bracketLabel': 'Bracket',
    'ticket.includedTag': 'Included',
    'ticket.copiedToast': 'Estimate copied to clipboard',

    'work.kicker': 'RECENT MIAMI PORTFOLIO',
    'work.title': 'Clean lines, leveled brackets & hidden cables.',
    'work.sub': 'Real completed jobs from @yhchandymaxsolutions alongside our precision mounting setups. Click any photo to inspect full screen.',
    'work.igCta': 'Follow @yhchandymaxsolutions',
    'work.f.all': 'All Work',
    'work.f.real': 'Real Miami Installs',
    'work.f.led': 'LED & Soundbar',
    'work.f.precision': 'Hardware & PS5',
    'work.badgeReal': 'Real YHC Job',
    'work.badgeSetup': 'Gaming Setup',
    'work.badgeHardware': 'Pro Hardware',
    'work.g1.title': 'Marble Wall & Linear Fireplace',
    'work.g1.sub': 'Flush calibration above heat zone',
    'work.g2.title': 'TV + Soundbar + Red LED Ambience',
    'work.g2.sub': 'Concealed drywall cabling above outlets',
    'work.g3.title': 'Zero-Cord Drywall + Blue LED Glow',
    'work.g3.sub': 'Stud-anchored entertainment finish',
    'work.g4.title': 'High-Rise Condo Installation',
    'work.g4.sub': 'Concrete wall precision anchoring in Miami',
    'work.g5.title': 'TV + Wall-Mounted PS5 & Soundbar',
    'work.g5.sub': 'Airflow clearance & clean HDMI routing',
    'work.g6.title': 'Steel Brackets, Anchors & Brush Plates',
    'work.g6.sub': 'Every size & wall type stocked on our vehicle',

    'process.kicker': 'HOW BOOKING WORKS',
    'process.title': 'Four fast steps from quote to clean wall.',
    'process.sub': 'Most single-TV visits wrap up cleanly in 45 to 90 minutes with zero mess left behind.',
    'process.s1.t': 'Send Size & Wall',
    'process.s1.d': 'Pick your TV size, wall type, and extras in the calculator or send a quick photo of your wall via WhatsApp or text.',
    'process.s2.t': 'Confirm Slot & Bracket',
    'process.s2.d': 'We lock in a clear arrival window and confirm whether you already have a bracket or want us to bring one on-site.',
    'process.s3.t': 'Laser Level & Anchor',
    'process.s3.d': 'Anchored solidly into wood/metal studs or masonry — cables hidden cleanly inside drywall when selected, then vacuumed.',
    'process.s4.t': 'Inspect & Pay',
    'process.s4.d': 'Test tilt/swivel motion, verify eye-level symmetry, and check cords before settling your confirmed total.',

    'handyman.kicker': 'HANDYMAX EXTRAS',
    'handyman.title': 'Bundle other wall & home installations on the same trip.',
    'handyman.sub': 'Already booking a TV mount? Tap any task below to add it to your inquiry notes — no second trip fee needed.',
    'handyman.h1.t': 'Floating Shelves & Accent Millwork',
    'handyman.h1.d': 'Level floating media shelves, decorative wall ledges, and room accent mounting under your display.',
    'handyman.h2.t': 'Heavy Mirrors & Gallery Frames',
    'handyman.h2.d': 'French-cleat mirrors, large canvas art, and laser-aligned multi-frame walls anchored cleanly.',
    'handyman.h3.t': 'Curtain Rods, Blinds & Furniture',
    'handyman.h3.d': 'Drilled concrete header curtain rods, black-out roller shades, and flat-pack media console assembly.',
    'handyman.addBtn': '+ Add to inquiry notes',
    'handyman.addedToast': 'Added to quote notes',

    'areas.kicker': 'SOUTH FLORIDA COVERAGE',
    'areas.title': 'Serving Miami-Dade & Broward Counties.',
    'areas.sub': 'Check your 5-digit Miami/Broward ZIP code or click your neighborhood to fill in your quote request.',
    'areas.zipLabel': 'Enter 5-digit ZIP code',
    'areas.zipPh': 'Enter ZIP (e.g. 33131)',
    'areas.checkBtn': 'Check ZIP',
    'areas.citiesTitle': 'Popular Service Cities (Tap to Select)',
    'areas.zipInvalid': 'Please enter a valid 5-digit US ZIP code.',
    'areas.zipCovered': 'Covered! Same-day & next-day service available in {zip} (Miami-Dade / Broward).',
    'areas.zipOutside': '{zip} is outside our regular Miami-Dade & Broward zone — message us to check custom travel availability.',
    'areas.citySelectedToast': 'Area added to calculator',

    'faq.kicker': 'BEFORE YOU BOOK',
    'faq.title': 'Frequently asked questions.',
    'faq.sub': 'Straight answers about brackets, concrete condo walls, hidden cords, and pricing.',
    'faq.q1': 'Do I need to buy my own TV mount first?',
    'faq.a1': 'No. We carry fixed brackets up to 70" ($35), full-motion up to 70" ($60), heavy fixed up to 100" ($65), and heavy full-motion up to 100" ($85) right on our truck. If you already own a mount, standard labor starts at $65 (up to 65") or $85 (over 65"), or $20 to assemble a full-motion box.',
    'faq.q2': 'Can cords be hidden inside concrete or marble condo walls?',
    'faq.a2': 'In-wall cord concealment ($30 per TV or soundbar) works inside standard hollow drywall cavities. Solid concrete block, brick, stone, or marble walls cannot carry loose cords internally without cutting channels; on masonry condo walls we anchor cleanly and advise neat cord-cover or console placement.',
    'faq.q3': 'How does the $80 second-technician fee work for 70"+ TVs?',
    'faq.a3': 'Screens 70 inches and larger require two people to lift safely onto the wall bracket. If you or someone at home can help lift the TV during that brief step, the fee is $0 (avoided completely). If you prefer we dispatch a 2nd technician, it is a flat $80.',
    'faq.q4': 'Can you mount my PS5 and install LED lights behind the TV in the same visit?',
    'faq.a4': 'Yes! Wall-mounting a PlayStation 5 is $60 and colorful LED backlights with installation (up to 80") are $30 when added to your appointment.',
    'faq.q5': 'What languages does your installation crew speak?',
    'faq.a5': 'We are fluent in English, Español, and Português — making communication smooth with homeowners, property managers, and condo concierges across Miami-Dade and Broward.',
    'faq.q6': 'What happens if I need my old TV unmounted first?',
    'faq.a6': 'We uninstall existing TVs and brackets for $30 per unit, keeping your hardware together if you are moving or repurposing the screen.',
    'faq.q7': 'Do you offer same-day appointments and a workmanship guarantee?',
    'faq.a7': 'Yes, same-day and next-day slots are available whenever our dispatch schedule allows, and you always inspect level alignment, stud/masonry hold, and cable routing before completing payment.',

    'hours.kicker': 'DISPATCH HOURS (MIAMI TIME)',
    'hours.title': 'Weekly installation schedule.',
    'hours.sub': "Same-day and next-day appointments available when slots are open. Today's row is highlighted automatically.",
    'hours.todayBadge': 'TODAY',
    'days.mon': 'Monday',
    'days.tue': 'Tuesday',
    'days.wed': 'Wednesday',
    'days.thu': 'Thursday',
    'days.fri': 'Friday',
    'days.sat': 'Saturday',
    'days.sun': 'Sunday',
    'hours.sunVal': '9:00 AM – 5:00 PM (By Appt)',

    'final.kicker': 'BOOK YOUR WALL TODAY',
    'final.title': 'Ready for a level, wire-free finish?',
    'final.sub': 'Call, text, or send your WhatsApp calculator summary in English, Español, or Português to lock in your Miami-Dade or Broward slot.',
    'final.calcBtn': 'Open Calculator',

    'footer.about': 'TV wall mounting, in-wall drywall cord concealment, soundbars, LED ambience lighting, PS5 wall mounts, and home handyman installations across Miami-Dade & Broward.',
    'footer.contactTitle': 'Direct Contact',
    'footer.linksTitle': 'Sections',
    'footer.legalTitle': 'Policies & Legal',
    'footer.langsNote': 'English · Español · Português',

    'legal.termsLink': 'Terms & Workmanship Policy',
    'legal.privacyLink': 'Privacy Notice',
    'legal.safetyLink': 'Wall & Safety Guidelines'
  },

  es: {
    skipLink: 'Saltar al contenido',
    'brand.sub': 'SOLUCIONES · MIAMI',
    'nav.services': 'Servicios',
    'nav.pricing': 'Precios',
    'nav.calculator': 'Cotizador',
    'nav.work': 'Trabajos',
    'nav.areas': 'Zonas',
    'nav.faq': 'Preguntas',
    'nav.cta': 'Cotizar',
    'drawer.langLabel': 'Idioma / Language',
    'status.open': 'Miami En Vivo · Abierto Hoy',
    'status.closed': 'Miami · Cupos Mañana',

    'hero.eyebrow': 'MIAMI-DADE Y BROWARD · EN / ES / PT',
    'hero.title': 'Montaje de TV e Instalaciones a Nivel.',
    'hero.lead': 'Fijación real sobre vigas, concreto o mármol — nunca atajos en drywall. Soportes disponibles hasta 100", cables ocultos en pared y tarifas transparentes en Miami.',
    'hero.priceNote': 'Instalación estándar desde $65 · Combos todo incluido desde $99',
    'hero.ctaEstimate': 'Cotizar y Reservar',
    'hero.ctaWhatsapp': 'WhatsApp Ahora',
    'hero.insetTitle': 'Trabajos Reales en Miami',
    'hero.insetAction': 'Ver +300 trabajos en @yhchandymaxsolutions →',

    'trust.llcTitle': 'Empresa Activa en Florida',
    'trust.igTitle': 'Portafolio Real',
    'trust.igSub': 'Trabajos reales en @yhchandymaxsolutions',
    'trust.bracketsTitle': 'Soportes a Bordo',
    'trust.bracketsSub': 'Bases fijas y articuladas hasta 100"',
    'trust.langsTitle': 'Equipo EN · ES · PT',
    'trust.langsSub': 'Atención en Español, English y Português',

    'services.kicker': 'QUÉ INSTALAMOS',
    'services.title': 'Una pared limpia. Cero improvisación.',
    'services.sub': 'Equipados para casas y condominios en el sur de Florida — drywall con vigas, bloque de concreto, ladrillo, porcelanato y mármol.',
    'services.c1.tag': 'Desde $65',
    'services.c1.title': 'Montaje de TV (32"–100")',
    'services.c1.desc': 'Nivelación láser sobre vigas reales o anclajes de concreto. Hasta 65" ($65) o pantallas de más de 65" ($85).',
    'services.c2.title': 'Cables Ocultos en Pared',
    'services.c2.desc': 'Paso limpio de HDMI y cables dentro de pared drywall hueca para que nada cuelgue bajo el televisor o la barra.',
    'services.c3.tag': '$30 c/u',
    'services.c3.title': 'Soundbars y Luces LED',
    'services.c3.desc': 'Instalación centrada de barra de sonido, ocultado de sus cables e iluminación LED trasera de colores hasta 80".',
    'services.c4.title': 'Montaje de PS5 en Pared',
    'services.c4.desc': 'Soporte vertical limpio para PlayStation 5 junto a tu TV con ventilación libre y cableado ordenado.',
    'services.c5.tag': 'Toda Superficie',
    'services.c5.title': 'Concreto, Ladrillo, Tile y Mármol',
    'services.c5.desc': 'Perforación especializada para concreto de condominios y calibración térmica sobre chimeneas lineales.',
    'services.c6.title': 'Soportes en el Vehículo',
    'services.c6.desc': 'Sin adivinar medidas VESA. Llevamos bases de acero fijas y articuladas listas para instalar el mismo día.',

    'pricing.kicker': 'TARIFAS CLARAS EN MIAMI',
    'pricing.title': 'Precios base directos, combos y cero sorpresas.',
    'pricing.sub': 'Toca cualquier servicio o combo para cargarlo directo en el cotizador en vivo.',
    'pricing.t1.title': 'Instalación de TV hasta 65"',
    'pricing.t1.cap': 'Usa tu soporte o agrega uno aquí',
    'pricing.perTv': 'mano de obra',
    'pricing.t1.f1': 'Nivel láser y fijación real en vigas o concreto',
    'pricing.t1.f2': 'Armado de rieles y prueba de seguridad',
    'pricing.t1.f3': 'Limpieza de polvo al finalizar',
    'pricing.selectBtn': 'Elegir en Cotizador',
    'pricing.mostBooked': 'Más Pedido',
    'pricing.t2.title': 'Instalación de TV mayor a 65"',
    'pricing.t2.cap': 'Pantallas grandes de 66" a 100"',
    'pricing.t2.f1': 'Anclaje reforzado para formatos grandes',
    'pricing.t2.f2': '1 técnico + ayuda del cliente O 2do técnico (+$80)',
    'pricing.t2.f3': 'Alineación fina y verificación en sitio',
    'pricing.t3.title': 'Instalación de PS5 en Pared',
    'pricing.t3.cap': 'Individual o junto a tu instalación de TV',
    'pricing.perUnit': 'unidad',
    'pricing.t3.f1': 'Montaje vertical al ras con flujo de aire',
    'pricing.t3.f2': 'Fijación segura en drywall o concreto',
    'pricing.t3.f3': 'Orden de cables HDMI y corriente',
    'pricing.loadBundle': 'Cargar Combo $99',
    'pricing.loadBundle140': 'Cargar Combo $140',
    'pricing.loadBundle150': 'Cargar Combo $150',
    'pricing.loadBundle180': 'Cargar Combo $180',

    'bundles.badge': 'Combos Destacados en Drywall · Sujetos a Disponibilidad',
    'bundles.title': 'Paquetes Todo Incluido y Multi-TV',
    'bundles.sub': 'Las promos de cables ocultos aplican en pared drywall hueca. Se confirman al reservar.',
    'bundles.b1.title': '1 TV Todo Incluido (≤65")',
    'bundles.b1.desc': 'Instalación TV hasta 65" + Soporte fijo incluido + Cables ocultos en drywall',
    'bundles.b2.title': 'Combo 2 TVs en Drywall (≤65")',
    'bundles.b2.desc': 'Instalación de 2 TVs hasta 65" + Cables ocultos en drywall (con tus bases o nuevas)',
    'bundles.b3.title': '1 TV Grande Todo Incluido (>65")',
    'bundles.b3.desc': 'Instalación TV mayor a 65" + Soporte fijo grande incluido + Cables ocultos drywall',
    'bundles.b4.title': 'Combo 2 TVs Grandes (>65")',
    'bundles.b4.desc': 'Instalación de 2 TVs mayores a 65" + Cables ocultos drywall (con tus bases o nuevas)',

    'rates.bracketsTitle': 'Soportes y Herrajes',
    'rates.r1': 'Armar soporte articulado del cliente',
    'rates.r2': 'Soporte fijo (hasta 70")',
    'rates.r3': 'Soporte articulado full-motion (hasta 70")',
    'rates.r4': 'Soporte fijo reforzado (hasta 100")',
    'rates.r5': 'Soporte articulado reforzado (hasta 100")',
    'rates.addonsTitle': 'Extras y Cables Ocultos',
    'rates.a1': 'Ocultar cables de TV en pared (solo drywall)',
    'rates.a2': 'Instalación de barra de sonido (Soundbar)',
    'rates.a3': 'Ocultar cables de barra de sonido (solo drywall)',
    'rates.a4': 'Luces LED de colores con instalación (hasta 80")',
    'rates.a5': 'Desinstalar un televisor existente',

    'disclosure.title': 'Política Transparente para TVs de 70"+ — Evita el Cargo de $80',
    'disclosure.text': 'Las pantallas de 70" o más requieren dos personas para levantarlas con seguridad hacia la base. Si solicitas un 2do técnico de YHC aplica un cargo de $80 — 100% evitable ($0) si tú o alguien en casa puede ayudar a levantar el TV durante ese instante.',
    'disclosure.accTitle': 'Información importante antes de reservar +',
    'disclosure.accBody': 'El ocultado interno de cables pasa cableado de señal por el interior de paredes huecas de drywall; en paredes sólidas de concreto, ladrillo o mármol usamos anclajes de mampostería y opciones exteriores limpias. El total exacto se confirma antes de taladrar y pagas tras revisar el trabajo.',

    'quote.kicker': 'COTIZADOR INSTANTÁNEO',
    'quote.title': 'Arma tu presupuesto en Miami en 30 segundos.',
    'quote.sub': 'Elige tamaño de pantalla, superficie, soporte y adicionales — envía el desglose directo por WhatsApp o SMS.',
    'quote.s1': 'Elige Instalación Base o Combo',
    'quote.s2': 'Tipo de Superficie',
    'quote.s3': 'Opción de Soporte',
    'quote.s4': 'Extras y Acabados',
    'quote.s5': 'Tus Datos y Horario',

    'est.b.tv65': 'Instalación de TV (hasta 65")',
    'est.b.tvOver65': 'Instalación de TV (más de 65")',
    'est.b.b99': '1 TV Todo Incluido (≤65" + Soporte Fijo + Cables en Drywall)',
    'est.b.b140': 'Combo 2 TVs en Drywall (≤65" c/u + Cables Ocultos)',
    'est.b.b150': '1 TV Grande Todo Incluido (>65" + Soporte Fijo Grande + Drywall)',
    'est.b.b180': 'Combo 2 TVs Grandes (>65" c/u + Cables Ocultos)',
    'est.b.ps5': 'Solo Instalación de PS5 en Pared',

    'est.w.drywall': 'Drywall con vigas (Permite cables ocultos)',
    'est.w.masonry': 'Concreto / Ladrillo / Cerámica (Anclaje pesado)',
    'est.w.fireplace': 'Mármol / Sobre Chimenea',
    'est.w.hintMasonry': 'Nota: En concreto, ladrillo o mármol no se pasan cables por dentro sin picar pared; desactivamos las opciones internas de drywall.',
    'est.w.hintBundleMasonry': 'Aviso: Los combos con cables ocultos son solo para drywall hueco. Cambia superficie a Drywall o elige Instalación Estándar ($65 / $85) para concreto/mármol.',

    'est.bracketIncluded': 'Tu combo todo incluido ya trae soporte fijo a $0.',
    'est.bracketPs5': 'La instalación de PS5 en pared no requiere soporte adicional de televisor.',
    'est.br.own': 'Ya tengo mi propio soporte',
    'est.br.included': 'Soporte fijo (Incluido en el Combo)',
    'est.br.assemble': 'Armar mi soporte articulado',
    'est.br.fixed70': 'Soporte fijo (hasta 70")',
    'est.br.motion70': 'Soporte articulado (hasta 70")',
    'est.br.fixed100': 'Soporte fijo grande (hasta 100")',
    'est.br.motion100': 'Soporte articulado grande (hasta 100")',

    'est.ad.hideTv': 'Ocultar cables de TV en pared (solo drywall)',
    'est.ad.soundbar': 'Instalación de barra de sonido (Soundbar)',
    'est.ad.hideSb': 'Ocultar cables de barra de sonido (drywall)',
    'est.ad.led': 'Luces LED de colores + instalación (≤80")',
    'est.ad.ps5': 'Agregar montaje de PS5 en pared',
    'est.ad.uninstall': 'Desinstalar televisor anterior',
    'est.ad.twoTech': 'Solicitar 2do Técnico para TV de 70"+ ($0 si ayudas a levantar)',

    'quote.f.name': 'Nombre Completo',
    'quote.f.namePh': 'ej. Carlos Méndez',
    'quote.f.city': 'Ciudad o Código Postal (ZIP)',
    'quote.f.cityPh': 'ej. Doral / 33178',
    'quote.f.window': 'Horario Preferido',
    'quote.win.sameDay': 'Hoy Mismo (Según Cupo)',
    'quote.win.tomAm': 'Mañana (9 AM - 1 PM)',
    'quote.win.tomPm': 'Mañana Tarde (1 PM - 6 PM)',
    'quote.win.week': 'Esta Semana',
    'quote.f.line': 'Enviar Solicitud a Línea',
    'quote.f.notes': 'Notas Opcionales (pulgadas exactas, toma eléctrica, COI de edificio, repisas)',
    'quote.f.notesPh': 'ej. TV Samsung 75" en Brickell, pared de concreto',

    'ticket.kicker': 'RESUMEN EN VIVO',
    'ticket.totalLabel': 'Total Estimado',
    'ticket.disclaimer': 'Precio exacto confirmado antes de iniciar. Pagas al revisar nivelación y terminado.',
    'ticket.waBtn': 'Enviar Presupuesto por WhatsApp',
    'ticket.smsBtn': 'Enviar SMS',
    'ticket.copyBtn': 'Copiar Resumen',
    'ticket.callBtn': '¿Prefieres llamar?',
    'ticket.wallLabel': 'Superficie',
    'ticket.bracketLabel': 'Soporte',
    'ticket.includedTag': 'Incluido',
    'ticket.copiedToast': 'Presupuesto copiado al portapapeles',

    'work.kicker': 'PORTAFOLIO EN MIAMI',
    'work.title': 'Líneas limpias, bases a nivel y cero cables sueltos.',
    'work.sub': 'Trabajos reales publicados en @yhchandymaxsolutions junto a montajes de precisión. Haz clic en cualquier foto para ampliarla.',
    'work.igCta': 'Seguir a @yhchandymaxsolutions',
    'work.f.all': 'Todos',
    'work.f.real': 'Instalaciones Reales',
    'work.f.led': 'LED y Soundbar',
    'work.f.precision': 'Herrajes y PS5',
    'work.badgeReal': 'Trabajo Real YHC',
    'work.badgeSetup': 'Setup Gamer',
    'work.badgeHardware': 'Herrajes Pro',
    'work.g1.title': 'Pared de Mármol y Chimenea Lineal',
    'work.g1.sub': 'Calibración al ras sobre zona de calor',
    'work.g2.title': 'TV + Soundbar + LED Rojo',
    'work.g2.sub': 'Cables ocultos en drywall sobre tomas',
    'work.g3.title': 'Drywall Sin Cables + Luz LED Azul',
    'work.g3.sub': 'Fijación sólida sobre vigas estructurales',
    'work.g4.title': 'Condominio en Altura en Miami',
    'work.g4.sub': 'Anclaje preciso en pared de concreto',
    'work.g5.title': 'TV + PS5 y Soundbar en Pared',
    'work.g5.sub': 'Espacio térmico libre y HDMI oculto',
    'work.g6.title': 'Soportes, Anclajes y Placas de Paso',
    'work.g6.sub': 'Equipamiento listo en nuestro vehículo',

    'process.kicker': 'CÓMO FUNCIONA',
    'process.title': 'Cuatro pasos claros de la cotización a tu pared lista.',
    'process.sub': 'La mayoría de las visitas de un televisor terminan en 45 a 90 minutos sin dejar suciedad.',
    'process.s1.t': 'Envía Medida y Pared',
    'process.s1.d': 'Configura el cotizador o mándanos una foto de tu pared por WhatsApp o mensaje de texto.',
    'process.s2.t': 'Confirmamos Hora y Base',
    'process.s2.d': 'Acordamos la ventana de llegada y confirmamos si ya tienes base o llevamos una de nuestra unidad.',
    'process.s3.t': 'Nivelación y Anclaje',
    'process.s3.d': 'Fijación firme en vigas o concreto, cables ocultos en drywall cuando aplica y aspirado de polvo.',
    'process.s4.t': 'Revisión y Pago',
    'process.s4.d': 'Pruebas inclinación/giro, revisas simetría a ojo y cancelas únicamente al aprobar el resultado.',

    'handyman.kicker': 'EXTRAS HANDYMAX',
    'handyman.title': 'Agrega otros montajes en casa en la misma visita.',
    'handyman.sub': '¿Ya agendas tu TV? Añade cualquiera de estas tareas a las notas sin pagar un segundo viaje.',
    'handyman.h1.t': 'Repisas Flotantes y Carpintería',
    'handyman.h1.d': 'Instalación nivelada de repisas para consolas, decodificadores y detalles decorativos.',
    'handyman.h2.t': 'Espejos Pesados y Cuadros',
    'handyman.h2.d': 'Anclaje seguro con guías de nivel láser para espejos de gran formato y galerías de marcos.',
    'handyman.h3.t': 'Cortineros, Persianas y Muebles',
    'handyman.h3.d': 'Perforación en concreto para rieles de cortina, persianas blackout y armado de consolas multimedia.',
    'handyman.addBtn': '+ Agregar a notas de cotización',
    'handyman.addedToast': 'Agregado a notas',

    'areas.kicker': 'COBERTURA SUR DE FLORIDA',
    'areas.title': 'Atendemos Miami-Dade y Broward.',
    'areas.sub': 'Verifica tu código postal (ZIP) de 5 dígitos o selecciona tu zona para rellenar tu solicitud.',
    'areas.zipLabel': 'Ingresa código ZIP de 5 dígitos',
    'areas.zipPh': 'Ej. ZIP 33131',
    'areas.checkBtn': 'Verificar ZIP',
    'areas.citiesTitle': 'Zonas Frecuentes (Toca para Elegir)',
    'areas.zipInvalid': 'Ingresa un código postal (ZIP) válido de 5 dígitos.',
    'areas.zipCovered': '¡Cubierto! Atención disponible hoy o mañana en {zip} (Miami-Dade / Broward).',
    'areas.zipOutside': '{zip} está fuera del radio estándar de Miami-Dade y Broward — escríbenos para confirmar traslado.',
    'areas.citySelectedToast': 'Zona cargada en el cotizador',

    'faq.kicker': 'ANTES DE RESERVAR',
    'faq.title': 'Preguntas frecuentes.',
    'faq.sub': 'Respuestas directas sobre soportes, paredes de concreto, cables ocultos y precios.',
    'faq.q1': '¿Necesito comprar el soporte de TV antes de la cita?',
    'faq.a1': 'No hace falta. Llevamos bases fijas hasta 70" ($35), articuladas hasta 70" ($60), fijas grandes hasta 100" ($65) y articuladas grandes hasta 100" ($85) en el camión. Si ya tienes tu soporte, la mano de obra parte en $65 (hasta 65") u $85 (más de 65"), o $20 por armar base articulada.',
    'faq.q2': '¿Se pueden ocultar cables por dentro en paredes de concreto o mármol?',
    'faq.a2': 'El paso interno de cables ($30 por TV o barra) funciona dentro de paredes huecas de drywall. En paredes sólidas de concreto, ladrillo o mármol fijamos con taquetes de mampostería y te orientamos sobre canaletas o muebles.',
    'faq.q3': '¿Cómo funciona el cargo de $80 de 2do técnico en TVs de 70"+?',
    'faq.a3': 'Televisores de 70 pulgadas o más requieren dos personas para subirlos al soporte con total seguridad. Si tú o alguien presente ayuda en ese levantamiento breve, no hay cargo ($0). Si prefieres que enviemos un 2do técnico, cuesta $80.',
    'faq.q4': '¿Instalan PS5 en la pared y luces LED detrás del televisor?',
    'faq.a4': '¡Sí! Montar el PlayStation 5 en pared cuesta $60 y las luces LED de colores instaladas (hasta 80") cuestan $30 al sumarlas en tu visita.',
    'faq.q5': '¿En qué idiomas atiende el equipo?',
    'faq.a5': 'Hablamos Español, English y Português — facilitando la coordinación en hogares, condominios y administraciones de Miami-Dade y Broward.',
    'faq.q6': '¿Desinstalan un televisor viejo si lo necesito cambiar?',
    'faq.a6': 'Sí, desinstalamos televisores y bases existentes por $30 cada unidad.',
    'faq.q7': '¿Tienen disponibilidad para el mismo día y garantía?',
    'faq.a7': 'Sí, ofrecemos turnos para el mismo día o día siguiente según agenda, y siempre revisas nivel, sujeción y estética antes de realizar el pago.',

    'hours.kicker': 'HORARIO DE DESPACHO (MIAMI)',
    'hours.title': 'Horario semanal de instalaciones.',
    'hours.sub': 'Citas para el mismo día y día siguiente según cupo. El día actual se resalta automáticamente.',
    'hours.todayBadge': 'HOY',
    'days.mon': 'Lunes',
    'days.tue': 'Martes',
    'days.wed': 'Miércoles',
    'days.thu': 'Jueves',
    'days.fri': 'Viernes',
    'days.sat': 'Sábado',
    'days.sun': 'Domingo',
    'hours.sunVal': '9:00 AM – 5:00 PM (Previa Cita)',

    'final.kicker': 'AGENDA TU INSTALACIÓN HOY',
    'final.title': '¿Listo para estrenar una pared limpia y a nivel?',
    'final.sub': 'Llámanos, envía SMS o manda tu resumen de WhatsApp en Español, English o Português para apartar tu turno en Miami-Dade o Broward.',
    'final.calcBtn': 'Abrir Cotizador',

    'footer.about': 'Montaje profesional de TV, cables ocultos en drywall, barras de sonido, luces LED, PS5 en pared e instalaciones del hogar en Miami-Dade y Broward.',
    'footer.contactTitle': 'Contacto Directo',
    'footer.linksTitle': 'Secciones',
    'footer.legalTitle': 'Políticas y Legal',
    'footer.langsNote': 'English · Español · Português',

    'legal.termsLink': 'Términos y Garantía de Trabajo',
    'legal.privacyLink': 'Aviso de Privacidad',
    'legal.safetyLink': 'Guía de Paredes y Seguridad'
  },

  pt: {
    skipLink: 'Pular para o conteúdo',
    'brand.sub': 'SOLUÇÕES · MIAMI',
    'nav.services': 'Serviços',
    'nav.pricing': 'Preços',
    'nav.calculator': 'Orçamento',
    'nav.work': 'Trabalhos',
    'nav.areas': 'Áreas',
    'nav.faq': 'Dúvidas',
    'nav.cta': 'Cotar Agora',
    'drawer.langLabel': 'Idioma / Language',
    'status.open': 'Miami Ao Vivo · Aberto Hoje',
    'status.closed': 'Miami · Vagas Amanhã',

    'hero.eyebrow': 'MIAMI-DADE E BROWARD · EN / ES / PT',
    'hero.title': 'Instalação de TV e Casa Sempre no Nível.',
    'hero.lead': 'Fixação real em vigas, concreto ou mármore — sem atalhos no drywall. Suportes no veículo até 100", cabos embutidos na parede e preços transparentes em Miami.',
    'hero.priceNote': 'Instalação padrão desde $65 · Combos completos desde $99',
    'hero.ctaEstimate': 'Simular e Agendar',
    'hero.ctaWhatsapp': 'WhatsApp Agora',
    'hero.insetTitle': 'Trabalhos Reais em Miami',
    'hero.insetAction': 'Ver +300 projetos no @yhchandymaxsolutions →',

    'trust.llcTitle': 'Empresa Ativa na Flórida',
    'trust.igTitle': 'Portfólio Real',
    'trust.igSub': 'Serviços reais no @yhchandymaxsolutions',
    'trust.bracketsTitle': 'Suportes no Veículo',
    'trust.bracketsSub': 'Fixos e articulados até 100" na hora',
    'trust.langsTitle': 'Equipe EN · ES · PT',
    'trust.langsSub': 'Atendimento em Português, English e Español',

    'services.kicker': 'O QUE INSTALAMOS',
    'services.title': 'Parede impecável. Zero improvisos.',
    'services.sub': 'Preparados para casas e condomínios no sul da Flórida — drywall com vigas, concreto, tijolo, porcelanato e mármore.',
    'services.c1.tag': 'Desde $65',
    'services.c1.title': 'Montagem de TV (32"–100")',
    'services.c1.desc': 'Alinhamento a laser em vigas ou buchas para alvenaria. Até 65" ($65) ou telas acima de 65" ($85).',
    'services.c2.title': 'Cabos Ocultos na Parede',
    'services.c2.desc': 'Passagem limpa de HDMI e cabos por dentro do drywall oco sem fios pendurados.',
    'services.c3.tag': '$30 cada',
    'services.c3.title': 'Soundbars e Luzes LED',
    'services.c3.desc': 'Alinhamento central de soundbar, cabos ocultos e iluminação LED traseira colorida até 80".',
    'services.c4.title': 'PS5 Fixado na Parede',
    'services.c4.desc': 'Suporte vertical para PlayStation 5 ao lado da TV com ventilação livre e cabos organizados.',
    'services.c5.tag': 'Toda Superfície',
    'services.c5.title': 'Concreto, Tijolo, Tile e Mármore',
    'services.c5.desc': 'Perfuração técnica em concreto de condomínio e altura segura sobre lareiras.',
    'services.c6.title': 'Suportes Prontos na Visita',
    'services.c6.desc': 'Sem dúvida sobre medida VESA. Levamos suportes fixos e articulados reforçados direto até você.',

    'pricing.kicker': 'TABELA TRANSPARENTE',
    'pricing.title': 'Valores diretos, combos e zero surpresas.',
    'pricing.sub': 'Toque em qualquer serviço ou combo para preencher a calculadora ao vivo.',
    'pricing.t1.title': 'Instalação de TV até 65"',
    'pricing.t1.cap': 'Use seu suporte ou adicione um',
    'pricing.perTv': 'mão de obra',
    'pricing.t1.f1': 'Nível a laser e fixação em viga ou concreto',
    'pricing.t1.f2': 'Montagem dos trilhos e trava de segurança',
    'pricing.t1.f3': 'Limpeza do local após concluir',
    'pricing.selectBtn': 'Selecionar na Calculadora',
    'pricing.mostBooked': 'Mais Pedido',
    'pricing.t2.title': 'Instalação de TV acima de 65"',
    'pricing.t2.cap': 'Telas grandes de 66" a 100"',
    'pricing.t2.f1': 'Ancoragem reforçada para telas pesadas',
    'pricing.t2.f2': '1 técnico + auxílio do cliente OU 2º técnico (+$80)',
    'pricing.t2.f3': 'Alinhamento fino e vistoria final',
    'pricing.t3.title': 'Instalação de PS5 na Parede',
    'pricing.t3.cap': 'Avulso ou junto com sua TV',
    'pricing.perUnit': 'unidade',
    'pricing.t3.f1': 'Montagem vertical rente com respiro térmico',
    'pricing.t3.f2': 'Fixação firme em drywall ou concreto',
    'pricing.t3.f3': 'Organização limpa de HDMI e energia',
    'pricing.loadBundle': 'Usar Combo $99',
    'pricing.loadBundle140': 'Usar Combo $140',
    'pricing.loadBundle150': 'Usar Combo $150',
    'pricing.loadBundle180': 'Usar Combo $180',

    'bundles.badge': 'Combos em Drywall · Sujeito à Disponibilidade',
    'bundles.title': 'Pacotes Completos e Multi-TV',
    'bundles.sub': 'Preços promocionais com cabos ocultos válidos para parede drywall oca. Confirmados no agendamento.',
    'bundles.b1.title': '1 TV Completa (≤65")',
    'bundles.b1.desc': 'Instalação até 65" + Suporte fixo incluído + Cabos ocultos em drywall',
    'bundles.b2.title': 'Combo 2 TVs Drywall (≤65")',
    'bundles.b2.desc': '2 instalações até 65" + Cabos ocultos em drywall (com seus suportes ou extras)',
    'bundles.b3.title': '1 TV Grande Completa (>65")',
    'bundles.b3.desc': 'Instalação acima de 65" + Suporte fixo grande incluído + Cabos ocultos drywall',
    'bundles.b4.title': 'Combo 2 TVs Grandes (>65")',
    'bundles.b4.desc': '2 instalações acima de 65" + Cabos ocultos drywall (com seus suportes ou extras)',

    'rates.bracketsTitle': 'Suportes e Ferragens',
    'rates.r1': 'Montar suporte articulado do cliente',
    'rates.r2': 'Suporte fixo (até 70")',
    'rates.r3': 'Suporte articulado full-motion (até 70")',
    'rates.r4': 'Suporte fixo pesado (até 100")',
    'rates.r5': 'Suporte articulado pesado (até 100")',
    'rates.addonsTitle': 'Adicionais e Acabamento',
    'rates.a1': 'Ocultar cabos da TV na parede (só drywall)',
    'rates.a2': 'Instalação de soundbar na parede',
    'rates.a3': 'Ocultar cabos da soundbar (só drywall)',
    'rates.a4': 'Fita LED colorida instalada (até 80")',
    'rates.a5': 'Desinstalar uma TV existente',

    'disclosure.title': 'Regra Transparente para TVs 70"+ — Evite a Taxa de $80',
    'disclosure.text': 'TVs de 70" ou maiores exigem duas pessoas para erguer com segurança até o suporte. Caso peça um 2º técnico da YHC, aplica-se a taxa de $80 — 100% evitável ($0) se você ou alguém no local puder ajudar a levantar durante esse minuto.',
    'disclosure.accTitle': 'Saiba antes de agendar +',
    'disclosure.accBody': 'Cabos ocultos passam por cavidades ocas de drywall; paredes maciças de concreto, tijolo ou mármore usam fixação de alvenaria e alternativas aparentes organizadas. O total é confirmado antes da furação e você paga após conferência.',

    'quote.kicker': 'ORÇAMENTO INSTANTÂNEO',
    'quote.title': 'Calcule seu serviço em Miami em 30 segundos.',
    'quote.sub': 'Escolha o tamanho da TV, tipo de parede, suporte e extras — envie o resumo direto por WhatsApp ou SMS.',
    'quote.s1': 'Escolha a Instalação ou Combo',
    'quote.s2': 'Tipo de Parede',
    'quote.s3': 'Opção de Suporte',
    'quote.s4': 'Adicionais e Acabamentos',
    'quote.s5': 'Seus Dados e Horário',

    'est.b.tv65': 'Instalação de TV (até 65")',
    'est.b.tvOver65': 'Instalação de TV (acima de 65")',
    'est.b.b99': '1 TV Completa (≤65" + Suporte Fixo + Cabos em Drywall)',
    'est.b.b140': 'Combo 2 TVs Drywall (≤65" cada + Cabos Ocultos)',
    'est.b.b150': '1 TV Grande Completa (>65" + Suporte Fixo Grande + Drywall)',
    'est.b.b180': 'Combo 2 TVs Grandes (>65" cada + Cabos Ocultos)',
    'est.b.ps5': 'Apenas Instalação de PS5 na Parede',

    'est.w.drywall': 'Drywall com vigas (Aceita cabos embutidos)',
    'est.w.masonry': 'Concreto / Tijolo / Porcelanato',
    'est.w.fireplace': 'Mármore / Sobre Lareira',
    'est.w.hintMasonry': 'Obs.: Concreto, tijolo e mármore não permitem passagem interna como drywall oco; as chaves de embutimento em drywall ficam desativadas.',
    'est.w.hintBundleMasonry': 'Aviso: Combos promocionais com cabos ocultos valem apenas para drywall oco. Volte para Drywall ou use Instalação Padrão ($65 / $85) para concreto/mármore.',

    'est.bracketIncluded': 'O suporte fixo já está incluído por $0 no seu Combo Completo.',
    'est.bracketPs5': 'O suporte do PS5 não utiliza suportes de TV.',
    'est.br.own': 'Já tenho meu suporte',
    'est.br.included': 'Suporte fixo (Incluído no Combo)',
    'est.br.assemble': 'Montar meu suporte articulado',
    'est.br.fixed70': 'Suporte fixo (até 70")',
    'est.br.motion70': 'Suporte articulado (até 70")',
    'est.br.fixed100': 'Suporte fixo grande (até 100")',
    'est.br.motion100': 'Suporte articulado grande (até 100")',

    'est.ad.hideTv': 'Ocultar cabos da TV na parede (só drywall)',
    'est.ad.soundbar': 'Instalação de soundbar na parede',
    'est.ad.hideSb': 'Ocultar cabos da soundbar (drywall)',
    'est.ad.led': 'Luzes LED coloridas + instalação (≤80")',
    'est.ad.ps5': 'Adicionar PS5 na parede',
    'est.ad.uninstall': 'Desinstalar TV antiga',
    'est.ad.twoTech': 'Solicitar 2º Técnico para TV 70"+ ($0 se puder ajudar a erguer)',

    'quote.f.name': 'Nome Completo',
    'quote.f.namePh': 'ex. Carlos Mendes',
    'quote.f.city': 'Cidade ou ZIP de 5 dígitos',
    'quote.f.cityPh': 'ex. Brickell / 33131',
    'quote.f.window': 'Horário Desejado',
    'quote.win.sameDay': 'Mesmo Dia (Próximo Horário)',
    'quote.win.tomAm': 'Amanhã Manhã (9 AM - 1 PM)',
    'quote.win.tomPm': 'Amanhã Tarde (1 PM - 6 PM)',
    'quote.win.week': 'Esta Semana',
    'quote.f.line': 'Enviar Para Linha',
    'quote.f.notes': 'Notas Opcionais (tamanhos, tomada, COI do prédio, prateleiras)',
    'quote.f.notesPh': 'ex. TV Samsung 75" em Doral, parede de concreto',

    'ticket.kicker': 'RESUMO DO ORÇAMENTO',
    'ticket.totalLabel': 'Total Estimado',
    'ticket.disclaimer': 'Valor final confirmado antes de iniciar. Pague após vistoria de nível e acabamento.',
    'ticket.waBtn': 'Enviar Orçamento via WhatsApp',
    'ticket.smsBtn': 'Enviar SMS',
    'ticket.copyBtn': 'Copiar Resumo',
    'ticket.callBtn': 'Prefere ligar?',
    'ticket.wallLabel': 'Superfície',
    'ticket.bracketLabel': 'Suporte',
    'ticket.includedTag': 'Incluído',
    'ticket.copiedToast': 'Orçamento copiado!',

    'work.kicker': 'PORTFÓLIO EM MIAMI',
    'work.title': 'Linhas retas, suportes nivelados e cabos escondidos.',
    'work.sub': 'Serviços reais do @yhchandymaxsolutions junto a configurações de precisão. Clique para ampliar qualquer foto.',
    'work.igCta': 'Seguir @yhchandymaxsolutions',
    'work.f.all': 'Todos',
    'work.f.real': 'Serviços Reais',
    'work.f.led': 'LED e Soundbar',
    'work.f.precision': 'Ferragens e PS5',
    'work.badgeReal': 'Trabalho Real YHC',
    'work.badgeSetup': 'Setup Gamer',
    'work.badgeHardware': 'Ferragem Pro',
    'work.g1.title': 'Parede de Mármore e Lareira',
    'work.g1.sub': 'Altura segura sobre área térmica',
    'work.g2.title': 'TV + Soundbar + LED Vermelho',
    'work.g2.sub': 'Cabeamento embutido sobre tomadas',
    'work.g3.title': 'Drywall Sem Fios + LED Azul',
    'work.g3.sub': 'Fixação firme em vigas estruturais',
    'work.g4.title': 'Condomínio Alto Padrão em Miami',
    'work.g4.sub': 'Fixação de precisão em parede de concreto',
    'work.g5.title': 'TV + PS5 e Soundbar na Parede',
    'work.g5.sub': 'Ventilação e HDMI bem roteados',
    'work.g6.title': 'Suportes, Buchas e Espelhos de Passagem',
    'work.g6.sub': 'Tudo pronto na unidade de atendimento',

    'process.kicker': 'COMO FUNCIONA',
    'process.title': 'Quatro passos do cálculo à parede pronta.',
    'process.sub': 'A maioria das instalações de uma TV leva de 45 a 90 minutos, sem sujeira.',
    'process.s1.t': 'Envie Tamanho e Parede',
    'process.s1.d': 'Monte na calculadora ou mande foto da parede pelo WhatsApp ou SMS.',
    'process.s2.t': 'Confirme Horário e Suporte',
    'process.s2.d': 'Definimos a janela de chegada e confirmamos se usará suporte próprio ou nosso.',
    'process.s3.t': 'Nível a Laser e Fixação',
    'process.s3.d': 'Fixado em vigas ou alvenaria — cabos embutidos quando aplicável e limpeza feita.',
    'process.s4.t': 'Conferência e Pagamento',
    'process.s4.d': 'Teste de inclinação, simetria e acabamento antes de fechar o pagamento.',

    'handyman.kicker': 'EXTRAS HANDYMAX',
    'handyman.title': 'Aproveite a visita para outros serviços de parede.',
    'handyman.sub': 'Já vai montar sua TV? Toque abaixo para incluir outras tarefas sem taxa extra de deslocamento.',
    'handyman.h1.t': 'Prateleiras Flutuantes e Nichos',
    'handyman.h1.d': 'Prateleiras niveladas para consoles, receptores e decoração abaixo da tela.',
    'handyman.h2.t': 'Espelhos Pesados e Quadros',
    'handyman.h2.d': 'Fixação firme com alinhamento a laser para espelhos grandes e molduras.',
    'handyman.h3.t': 'Varões, Cortinas e Móveis',
    'handyman.h3.d': 'Furação em concreto para varões de cortina, persianas blackout e montagem de rack.',
    'handyman.addBtn': '+ Incluir nas notas do orçamento',
    'handyman.addedToast': 'Adicionado às notas',

    'areas.kicker': 'ATENDIMENTO NO SUL DA FLÓRIDA',
    'areas.title': 'Atendemos Miami-Dade e Broward.',
    'areas.sub': 'Confira seu código ZIP de 5 dígitos ou escolha sua cidade para preencher o orçamento.',
    'areas.zipLabel': 'Digite o ZIP de 5 dígitos',
    'areas.zipPh': 'Ex. ZIP 33131',
    'areas.checkBtn': 'Verificar ZIP',
    'areas.citiesTitle': 'Bairros e Cidades Principais',
    'areas.zipInvalid': 'Digite um código postal (ZIP) válido de 5 dígitos.',
    'areas.zipCovered': 'Atendido! Disponibilidade rápida em {zip} (Miami-Dade / Broward).',
    'areas.zipOutside': '{zip} fica fora da área padrão — envie mensagem para verificar deslocamento.',
    'areas.citySelectedToast': 'Área adicionada ao orçamento',

    'faq.kicker': 'ANTES DE AGENDAR',
    'faq.title': 'Perguntas frequentes.',
    'faq.sub': 'Respostas diretas sobre suportes, concreto, cabos embutidos e tarifas.',
    'faq.q1': 'Preciso comprar meu próprio suporte antes?',
    'faq.a1': 'Não. Levamos suportes fixos até 70" ($35), articulados até 70" ($60), fixos grandes até 100" ($65) e articulados grandes até 100" ($85) no carro. Se já tiver suporte, a instalação começa em $65 (até 65") ou $85 (acima de 65"), ou $20 para montar articulado.',
    'faq.q2': 'Cabos podem ficar ocultos dentro de concreto ou mármore?',
    'faq.a2': 'A passagem interna ($30 por TV ou soundbar) funciona em drywall oco. Em paredes maciças de concreto ou mármore fixamos com buchas específicas e indicamos canaletas discretas.',
    'faq.q3': 'Como funciona a taxa de $80 para 2º técnico acima de 70"?',
    'faq.a3': 'Telas de 70 polegadas ou mais precisam de duas pessoas para encaixar com segurança. Se você puder ajudar nesse levantamento rápido, fica $0. Se preferir um 2º técnico nosso, são $80.',
    'faq.q4': 'Vocês instalam PS5 na parede e fitas de LED?',
    'faq.a4': 'Sim! Fixação de PlayStation 5 na parede custa $60 e luzes LED coloridas instaladas (até 80") custam $30 na mesma visita.',
    'faq.q5': 'Em quais idiomas a equipe atende?',
    'faq.a5': 'Atendemos fluentemente em Português, Español e English em toda a região de Miami-Dade e Broward.',
    'faq.q6': 'Vocês removem uma TV antiga antes de instalar a nova?',
    'faq.a6': 'Sim, desinstalamos TV e suporte antigos por $30 cada aparelho.',
    'faq.q7': 'Atendem no mesmo dia e há garantia no serviço?',
    'faq.a7': 'Sim, temos horários no mesmo dia ou dia seguinte conforme agenda, e você confere o nivelamento e acabamento antes de pagar.',

    'hours.kicker': 'HORÁRIOS (MIAMI)',
    'hours.title': 'Agenda semanal de atendimento.',
    'hours.sub': 'Horários no mesmo dia ou dia seguinte conforme agenda. O dia de hoje aparece destacado.',
    'hours.todayBadge': 'HOJE',
    'days.mon': 'Segunda',
    'days.tue': 'Terça',
    'days.wed': 'Quarta',
    'days.thu': 'Quinta',
    'days.fri': 'Sexta',
    'days.sat': 'Sábado',
    'days.sun': 'Domingo',
    'hours.sunVal': '9:00 AM – 5:00 PM (Sob Agendamento)',

    'final.kicker': 'AGENDE HOJE MESMO',
    'final.title': 'Pronto para deixar sua parede limpa e no nível?',
    'final.sub': 'Ligue, envie SMS ou mande o resumo do WhatsApp em Português, Español ou English para reservar seu horário.',
    'final.calcBtn': 'Abrir Orçamento',

    'footer.about': 'Montagem de TV na parede, cabos ocultos em drywall, soundbars, iluminação LED, suporte PS5 e serviços Handymax em Miami-Dade e Broward.',
    'footer.contactTitle': 'Contato Direto',
    'footer.linksTitle': 'Seções',
    'footer.legalTitle': 'Políticas e Legal',
    'footer.langsNote': 'English · Español · Português',

    'legal.termsLink': 'Termos e Política de Serviço',
    'legal.privacyLink': 'Aviso de Privacidade',
    'legal.safetyLink': 'Diretrizes de Parede e Segurança'
  }
};

const LEGAL_COPY = {
  en: {
    terms: {
      title: 'Terms & Workmanship Policy',
      paragraphs: [
        'YHC HANDYMAX SOLUTIONS LLC (Florida Document #L24000195734) provides transparent upfront pricing prior to drilling or mounting.',
        'All installations include laser alignment, structural stud or masonry anchoring verification, hardware safety-lock testing, and debris cleanup before final settlement.',
        'Promotional bundles ($99 / $140 / $150 / $180) apply to standard hollow drywall cord concealment and depend on daily schedule availability.'
      ]
    },
    privacy: {
      title: 'Privacy Notice',
      paragraphs: [
        'Information you type in our estimator is processed locally in your browser purely to build your SMS, WhatsApp, or copied estimate.',
        'We do not run third-party advertising trackers or store credit card details on this site.'
      ]
    },
    safety: {
      title: 'Wall & Safety Guidelines',
      paragraphs: [
        'TVs 70" and larger safely require two people to lift onto the mounted bracket. Homeowners may assist during lifting to waive the $80 2nd-technician dispatch fee.',
        'Internal cord concealment is engineered exclusively for standard hollow drywall framing and never runs through solid concrete, brick, marble, or fireplace flues.'
      ]
    }
  },
  es: {
    terms: {
      title: 'Términos y Garantía de Trabajo',
      paragraphs: [
        'YHC HANDYMAX SOLUTIONS LLC (Registro Activo en Florida #L24000195734) confirma siempre el total exacto antes de comenzar cualquier perforación.',
        'Cada instalación incluye nivelación láser, comprobación en vigas o concreto, ajuste de seguridad y limpieza básica antes de aprobar y pagar el trabajo.',
        'Los combos promocionales ($99 / $140 / $150 / $180) cubren cables ocultos en pared hueca de drywall y dependen de disponibilidad.'
      ]
    },
    privacy: {
      title: 'Aviso de Privacidad',
      paragraphs: [
        'Los datos que ingresas en la calculadora se procesan localmente en tu navegador únicamente para generar tu mensaje de WhatsApp, SMS o copia.',
        'No guardamos tarjetas de crédito ni vendemos datos personales a terceros.'
      ]
    },
    safety: {
      title: 'Guía de Paredes y Seguridad',
      paragraphs: [
        'Las pantallas de 70" o más exigen dos personas para levantarse con seguridad hacia la base. Si ayudas en ese paso breve, ahorras el cargo de $80 por 2do técnico.',
        'El ocultado interno aplica únicamente a paredes de drywall hueco; en concreto o mármol se emplean anclajes de mampostería sin perforación interna de ductos.'
      ]
    }
  },
  pt: {
    terms: {
      title: 'Termos e Política de Serviço',
      paragraphs: [
        'A YHC HANDYMAX SOLUTIONS LLC (Registro Flórida #L24000195734) confirma sempre o valor exato antes de iniciar qualquer serviço.',
        'Toda instalação inclui nível a laser, verificação em viga ou alvenaria, travas de segurança e limpeza básica antes da conclusão do pagamento.',
        'Os combos promocionais ($99 / $140 / $150 / $180) valem para parede drywall oca e estão sujeitos à disponibilidade.'
      ]
    },
    privacy: {
      title: 'Aviso de Privacidade',
      paragraphs: [
        'As informações preenchidas na calculadora são processadas apenas no seu navegador para gerar a mensagem do WhatsApp, SMS ou cópia.',
        'Não armazenamos dados de pagamento nem utilizamos rastreadores de terceiros.'
      ]
    },
    safety: {
      title: 'Diretrizes de Parede e Segurança',
      paragraphs: [
        'TVs de 70" ou maiores exigem duas pessoas no encaixe por segurança. Caso possa ajudar nesse momento, a taxa de $80 do 2º técnico é dispensada ($0).',
        'A passagem interna de cabos atende exclusivamente paredes ocas de drywall, nunca alvenaria maciça ou mármore.'
      ]
    }
  }
};

const state = {
  lang: 'en',
  base: 'tv_65',
  wall: 'drywall',
  bracket: 'own',
  addons: new Set(),
  lightboxIdx: 0,
  toastTimer: null
};

function t(key) {
  const dict = I18N[state.lang] || I18N.en;
  return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
}

function showToast(msg) {
  const toast = document.getElementById('copyToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function hydratePhotos() {
  document.querySelectorAll('img[data-photo]').forEach((img) => {
    const key = img.getAttribute('data-photo');
    if (key && PHOTOS[key]) img.src = PHOTOS[key];
  });
}

function updateMiamiClockAndSchedule() {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    hour12: false
  });
  const parts = fmt.formatToParts(now);
  const wdStr = (parts.find((p) => p.type === 'weekday') || {}).value || 'Mon';
  const hr = parseInt((parts.find((p) => p.type === 'hour') || {}).value || '12', 10);
  const wdMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const dayNum = wdMap[wdStr] !== undefined ? wdMap[wdStr] : 1;

  const isOpen = dayNum === 0 ? (hr >= 9 && hr < 17) : (hr >= 8 && hr < 20);
  const dot = document.querySelector('#headerStatus .status-dot');
  const txt = document.getElementById('headerStatusText');
  if (dot) dot.classList.toggle('is-closed', !isOpen);
  if (txt) txt.textContent = t(isOpen ? 'status.open' : 'status.closed');

  document.querySelectorAll('#hoursTable tbody tr').forEach((row) => {
    const rDay = parseInt(row.getAttribute('data-day'), 10);
    const oldBadge = row.querySelector('.today-badge');
    if (oldBadge) oldBadge.remove();
    const isToday = rDay === dayNum;
    row.classList.toggle('is-today', isToday);
    if (isToday) {
      const th = row.querySelector('th');
      if (th) {
        const badge = document.createElement('span');
        badge.className = 'today-badge';
        badge.textContent = t('hours.todayBadge');
        th.appendChild(badge);
      }
    }
  });
}

function applyLanguage(lang) {
  if (!I18N[lang]) lang = 'en';
  state.lang = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem('yhc_lang', lang); } catch (_) {}

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });

  const badge = document.getElementById('ticketLangBadge');
  if (badge) badge.textContent = lang.toUpperCase();

  updateMiamiClockAndSchedule();
  renderEstimate();
}

function syncOptionButtons(containerSelector, attrName, activeValue) {
  document.querySelectorAll(`${containerSelector} .opt-btn`).forEach((btn) => {
    const match = btn.getAttribute(attrName) === activeValue;
    btn.classList.toggle('is-selected', match);
    btn.setAttribute('aria-checked', match ? 'true' : 'false');
  });
}

function enforceEstimatorRules() {
  const baseMeta = BASES[state.base];
  const isDrywall = state.wall === 'drywall';
  const bracketNotice = document.getElementById('bracketLockNotice');
  const wallHint = document.getElementById('wallSurfaceHint');

  // Lock/unlock brackets depending on bundle or PS5-only
  const bracketBtns = document.querySelectorAll('#bracketOptionGrid .opt-btn');
  if (baseMeta.includesFixedBracket) {
    state.bracket = 'included';
    if (bracketNotice) {
      bracketNotice.textContent = t('est.bracketIncluded');
      bracketNotice.hidden = false;
    }
    bracketBtns.forEach((b) => { b.disabled = true; b.classList.remove('is-selected'); b.setAttribute('aria-checked', 'false'); });
  } else if (baseMeta.isPs5) {
    state.bracket = 'own';
    if (bracketNotice) {
      bracketNotice.textContent = t('est.bracketPs5');
      bracketNotice.hidden = false;
    }
    bracketBtns.forEach((b) => {
      b.disabled = b.getAttribute('data-bracket') !== 'own';
    });
    syncOptionButtons('#bracketOptionGrid', 'data-bracket', state.bracket);
  } else {
    if (bracketNotice) bracketNotice.hidden = true;
    if (state.bracket === 'included') state.bracket = 'own';
    bracketBtns.forEach((b) => { b.disabled = false; });
    syncOptionButtons('#bracketOptionGrid', 'data-bracket', state.bracket);
  }

  // Wall surface hint
  if (wallHint) {
    if (!isDrywall) {
      wallHint.textContent = baseMeta.isBundle ? t('est.w.hintBundleMasonry') : t('est.w.hintMasonry');
      wallHint.hidden = false;
    } else {
      wallHint.hidden = true;
    }
  }

  // Enable/disable add-on switches cleanly
  document.querySelectorAll('#addonSwitchGrid .addon-check').forEach((chk) => {
    const val = chk.value;
    let shouldDisable = false;

    if (!isDrywall && (val === 'hide_tv_cords' || val === 'hide_sb_cords')) shouldDisable = true;
    if (baseMeta.isBundle && val === 'hide_tv_cords') shouldDisable = true;
    if (baseMeta.isPs5 && ['hide_tv_cords', 'ps5_addon', 'uninstall_tv', 'second_tech'].includes(val)) shouldDisable = true;

    chk.disabled = shouldDisable;
    if (shouldDisable && chk.checked) {
      chk.checked = false;
      state.addons.delete(val);
    }
  });
}

function getSelectedLabelMap() {
  return {
    baseKey: {
      tv_65: 'est.b.tv65',
      tv_over65: 'est.b.tvOver65',
      bundle_99: 'est.b.b99',
      bundle_140: 'est.b.b140',
      bundle_150: 'est.b.b150',
      bundle_180: 'est.b.b180',
      ps5_only: 'est.b.ps5'
    }[state.base],
    wallKey: {
      drywall: 'est.w.drywall',
      masonry: 'est.w.masonry',
      fireplace: 'est.w.fireplace'
    }[state.wall],
    bracketKey: {
      own: 'est.br.own',
      included: 'est.br.included',
      assemble: 'est.br.assemble',
      fixed_70: 'est.br.fixed70',
      motion_70: 'est.br.motion70',
      fixed_100: 'est.br.fixed100',
      motion_100: 'est.br.motion100'
    }[state.bracket],
    addonKeys: {
      hide_tv_cords: 'est.ad.hideTv',
      soundbar_install: 'est.ad.soundbar',
      hide_sb_cords: 'est.ad.hideSb',
      led_lights: 'est.ad.led',
      ps5_addon: 'est.ad.ps5',
      uninstall_tv: 'est.ad.uninstall',
      second_tech: 'est.ad.twoTech'
    }
  };
}

function renderEstimate() {
  enforceEstimatorRules();

  const keys = getSelectedLabelMap();
  const basePrice = BASES[state.base].price;
  const bracketPrice = BRACKETS[state.bracket] ? BRACKETS[state.bracket].price : 0;

  let total = basePrice + bracketPrice;
  const lines = [];

  lines.push({ label: t(keys.baseKey), val: `$${basePrice}` });
  lines.push({ label: `${t('ticket.wallLabel')}: ${t(keys.wallKey)}`, val: '$0' });

  if (!BASES[state.base].isPs5) {
    const brVal = state.bracket === 'included' ? t('ticket.includedTag') : (bracketPrice > 0 ? `+$${bracketPrice}` : '$0');
    lines.push({ label: `${t('ticket.bracketLabel')}: ${t(keys.bracketKey)}`, val: brVal });
  }

  state.addons.forEach((adKey) => {
    const price = ADDONS[adKey] ? ADDONS[adKey].price : 0;
    total += price;
    lines.push({ label: t(keys.addonKeys[adKey]), val: `+$${price}` });
  });

  const dl = document.getElementById('ticketLines');
  if (dl) {
    dl.innerHTML = '';
    lines.forEach((row) => {
      const div = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = row.label;
      dd.textContent = row.val;
      div.append(dt, dd);
      dl.appendChild(div);
    });
  }

  const totalEl = document.getElementById('ticketTotalVal');
  if (totalEl) totalEl.textContent = `$${total}`;

  // Build message links
  const nameVal = (document.getElementById('quoteName')?.value || '').trim();
  const cityVal = (document.getElementById('quoteCityZip')?.value || '').trim();
  const winSel = document.getElementById('quoteWindow');
  const winVal = winSel && winSel.selectedIndex >= 0 ? winSel.options[winSel.selectedIndex].text : '';
  const lineRaw = document.getElementById('quoteLine')?.value || '17864744728';
  const notesVal = (document.getElementById('quoteNotes')?.value || '').trim();

  const lineFormatted = lineRaw === '17862200733' ? '(786) 220-0733' : '(786) 474-4728';

  const msgParts = [
    `YHC Handymax Solutions (${state.lang.toUpperCase()})`,
    ...lines.map((l) => `- ${l.label}: ${l.val}`),
    `${t('ticket.totalLabel')}: $${total}`
  ];
  if (nameVal) msgParts.push(`${t('quote.f.name')}: ${nameVal}`);
  if (cityVal) msgParts.push(`${t('quote.f.city')}: ${cityVal}`);
  if (winVal) msgParts.push(`${t('quote.f.window')}: ${winVal}`);
  if (notesVal) msgParts.push(`Notes: ${notesVal}`);

  const fullText = msgParts.join('\n');
  const encoded = encodeURIComponent(fullText);

  const waBtn = document.getElementById('ticketWaBtn');
  if (waBtn) waBtn.href = `https://wa.me/${lineRaw}?text=${encoded}`;

  const smsBtn = document.getElementById('ticketSmsBtn');
  if (smsBtn) smsBtn.href = `sms:+${lineRaw}?body=${encoded}`;

  const callBtn = document.getElementById('ticketCallBtn');
  if (callBtn) {
    callBtn.href = `tel:+${lineRaw}`;
    callBtn.textContent = `${t('ticket.callBtn')} ${lineFormatted}`;
  }

  return fullText;
}

function initEstimator() {
  document.querySelectorAll('#baseOptionGrid .opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.base = btn.getAttribute('data-base') || 'tv_65';
      syncOptionButtons('#baseOptionGrid', 'data-base', state.base);
      renderEstimate();
    });
  });

  document.querySelectorAll('#wallOptionGrid .opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.wall = btn.getAttribute('data-wall') || 'drywall';
      syncOptionButtons('#wallOptionGrid', 'data-wall', state.wall);
      renderEstimate();
    });
  });

  document.querySelectorAll('#bracketOptionGrid .opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      state.bracket = btn.getAttribute('data-bracket') || 'own';
      syncOptionButtons('#bracketOptionGrid', 'data-bracket', state.bracket);
      renderEstimate();
    });
  });

  document.querySelectorAll('#addonSwitchGrid .addon-check').forEach((chk) => {
    chk.addEventListener('change', () => {
      if (chk.checked) state.addons.add(chk.value);
      else state.addons.delete(chk.value);
      renderEstimate();
    });
  });

  ['quoteName', 'quoteCityZip', 'quoteWindow', 'quoteLine', 'quoteNotes'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', renderEstimate);
  });

  document.querySelectorAll('.tier-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetBase = btn.getAttribute('data-select-base');
      if (targetBase && BASES[targetBase]) {
        state.base = targetBase;
        syncOptionButtons('#baseOptionGrid', 'data-base', state.base);
        renderEstimate();
        document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.getElementById('ticketCopyBtn')?.addEventListener('click', async () => {
    const text = renderEstimate();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(t('ticket.copiedToast'));
    } catch (_) {
      showToast(t('ticket.copiedToast'));
    }
  });
}

function initGalleryAndLightbox() {
  const cards = Array.from(document.querySelectorAll('#galleryGrid .gallery-card'));
  const filterBtns = document.querySelectorAll('.gallery-filters .filter-pill');
  const modal = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lightboxImg');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbCaption = document.getElementById('lightboxCaption');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      cards.forEach((card) => {
        const cats = (card.getAttribute('data-category') || '').split(/\s+/);
        card.hidden = !(f === 'all' || cats.includes(f));
      });
    });
  });

  function showSlide(index) {
    const visible = cards.filter((c) => !c.hidden);
    const pool = visible.length ? visible : cards;
    const safeIdx = ((index % pool.length) + pool.length) % pool.length;
    state.lightboxIdx = safeIdx;
    const card = pool[safeIdx];
    const img = card.querySelector('img');
    const title = card.querySelector('h3')?.textContent || '';
    const sub = card.querySelector('p')?.textContent || '';
    if (lbImg && img) {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
    }
    if (lbTitle) lbTitle.textContent = title;
    if (lbCaption) lbCaption.textContent = sub;
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const visible = cards.filter((c) => !c.hidden);
      const pos = visible.indexOf(card);
      showSlide(pos >= 0 ? pos : 0);
      if (modal) modal.hidden = false;
    });
  });

  document.getElementById('lightboxClose')?.addEventListener('click', () => {
    if (modal) modal.hidden = true;
  });
  document.getElementById('lightboxPrev')?.addEventListener('click', () => showSlide(state.lightboxIdx - 1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => showSlide(state.lightboxIdx + 1));

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') modal.hidden = true;
    if (e.key === 'ArrowLeft') showSlide(state.lightboxIdx - 1);
    if (e.key === 'ArrowRight') showSlide(state.lightboxIdx + 1);
  });
}

function initAreasAndHandyman() {
  const zipInput = document.getElementById('zipInput');
  const zipBtn = document.getElementById('zipCheckBtn');
  const zipRes = document.getElementById('zipResult');
  const cityInput = document.getElementById('quoteCityZip');

  function checkZip() {
    const raw = (zipInput?.value || '').replace(/\D/g, '').slice(0, 5);
    if (zipInput) zipInput.value = raw;
    if (!zipRes) return;
    zipRes.classList.remove('is-ok', 'is-error');

    if (raw.length !== 5) {
      zipRes.textContent = t('areas.zipInvalid');
      zipRes.classList.add('is-error');
      return;
    }

    const prefix = raw.slice(0, 3);
    const covered = prefix === '330' || prefix === '331' || prefix === '332' || prefix === '333';
    if (covered) {
      zipRes.textContent = t('areas.zipCovered').replace('{zip}', raw);
      zipRes.classList.add('is-ok');
      if (cityInput && !cityInput.value.trim()) {
        cityInput.value = raw;
        renderEstimate();
      }
    } else {
      zipRes.textContent = t('areas.zipOutside').replace('{zip}', raw);
      zipRes.classList.add('is-error');
    }
  }

  zipBtn?.addEventListener('click', checkZip);
  zipInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      checkZip();
    }
  });

  document.querySelectorAll('#cityChips .city-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.getAttribute('data-city') || chip.textContent || '';
      if (cityInput) {
        cityInput.value = val;
        renderEstimate();
      }
      showToast(`${val} — ${t('areas.citySelectedToast')}`);
      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('.link-add-note').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.getAttribute('data-add-note') || '';
      const notesEl = document.getElementById('quoteNotes');
      if (notesEl && item) {
        const cur = notesEl.value.trim();
        if (!cur.toLowerCase().includes(item.toLowerCase())) {
          notesEl.value = cur ? `${cur}, ${item}` : item;
        }
        renderEstimate();
        showToast(`${item} — ${t('handyman.addedToast')}`);
        document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function initDrawerAndModals() {
  const drawer = document.getElementById('mobileDrawer');
  const toggle = document.getElementById('menuToggle');
  const closeBtn = document.getElementById('drawerClose');

  function setDrawer(open) {
    if (!drawer || !toggle) return;
    drawer.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  toggle?.addEventListener('click', () => setDrawer(drawer?.hidden));
  closeBtn?.addEventListener('click', () => setDrawer(false));
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) setDrawer(false);
  });
  drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  const legalModal = document.getElementById('legalModal');
  const legalTitle = document.getElementById('legalTitle');
  const legalBody = document.getElementById('legalBody');

  document.querySelectorAll('.footer-legal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const docKey = btn.getAttribute('data-legal') || 'terms';
      const langPack = LEGAL_COPY[state.lang] || LEGAL_COPY.en;
      const entry = langPack[docKey] || langPack.terms;
      if (legalTitle) legalTitle.textContent = entry.title;
      if (legalBody) {
        legalBody.innerHTML = '';
        entry.paragraphs.forEach((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          legalBody.appendChild(p);
        });
      }
      if (legalModal) legalModal.hidden = false;
    });
  });

  document.getElementById('legalClose')?.addEventListener('click', () => {
    if (legalModal) legalModal.hidden = true;
  });
  legalModal?.addEventListener('click', (e) => {
    if (e.target === legalModal) legalModal.hidden = true;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (legalModal && !legalModal.hidden) legalModal.hidden = true;
      if (drawer && !drawer.hidden) setDrawer(false);
    }
  });
}

function initMicroInteractions() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydratePhotos();
  initEstimator();
  initGalleryAndLightbox();
  initAreasAndHandyman();
  initDrawerAndModals();
  initMicroInteractions();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang') || 'en');
    });
  });

  let savedLang = 'en';
  try {
    const stored = localStorage.getItem('yhc_lang');
    if (stored && I18N[stored]) savedLang = stored;
  } catch (_) {}

  applyLanguage(savedLang);
});
