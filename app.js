/* YHC Handymax Solutions — Real Miami Work, Upfront Pricing & Trilingual Estimator */
'use strict';

const PHOTOS = {
  logoMark: './assets/yhc_logo_mark.webp',
  logoBadge: './assets/yhc_logo_badge.webp',
  hero: './assets/hero_miami_mount.webp',
  marbleFireplace: './assets/work_marble_fireplace.webp',
  miamiCondo: './assets/work_miami_condo.webp',
  soundbarLed: './assets/work_soundbar_led.webp',
  sportsBlueLed: './assets/work_sports_blue_led.webp',
  ps5Wall: './assets/ps5_gaming_wall.webp',
  techPrecision: './assets/tech_precision.webp'
};

const BASES = {
  tv_55: { price: 110, isTwoTvPkg: false, isCustom: false },
  tv_over55: { price: 150, isTwoTvPkg: false, isCustom: false },
  pkg_199: { price: 199, isTwoTvPkg: true, isCustom: false },
  pkg_230: { price: 230, isTwoTvPkg: true, isCustom: false },
  pkg_260: { price: 260, isTwoTvPkg: true, isCustom: false },
  custom_specialty: { price: null, isTwoTvPkg: false, isCustom: true }
};

const WALLS = {
  drywall: { price: 0, isHard: false },
  hardwall: { price: 25, isHard: true }
};

const CABLES = {
  none: { price: 0, drywallOnly: false },
  raceway: { price: 40, drywallOnly: false },
  inwall_drywall: { price: 70, drywallOnly: true },
  inwall_kit: { price: 250, drywallOnly: true }
};

const ADDONS = {
  over_fireplace: { price: 25, isQuote: false },
  bracket_advice: { price: 0, isQuote: false },
  soundbar: { price: 0, isQuote: true },
  ps5_led: { price: 0, isQuote: true },
  fans_lights: { price: 0, isQuote: true },
  security_cam: { price: 0, isQuote: true },
  shelves_decor: { price: 0, isQuote: true },
  assembly_repairs: { price: 0, isQuote: true }
};

const I18N = {
  en: {
    skipLink: 'Skip to content',
    'brand.sub': 'Miami-Dade & Broward',
    'nav.services': 'Services',
    'nav.pricing': 'Pricing',
    'nav.calculator': 'Estimate',
    'nav.work': 'Portfolio',
    'nav.areas': 'Areas',
    'nav.faq': 'FAQ',
    'nav.cta': 'Estimate',
    'drawer.langLabel': 'Language / Idioma',
    'status.open': 'Open Today',
    'status.closed': 'Next-Day Slots',

    'hero.eyebrow': 'Miami-Dade & Broward · English, Español, Português',
    'hero.title': 'TV wall mounting & handyman installs in Miami.',
    'hero.lead': 'TVs (32"–100"), cable concealment, ceiling fans, cameras, floating shelves, decorative wall panels, furniture assembly, and home repairs across wood/metal studs, concrete, brick, stone, or marble.',
    'hero.priceNote': 'Standard TV mounting from $110 · Two-TV drywall packages from $199 · Multi-service visits available',
    'hero.ctaEstimate': 'Estimate & Book',
    'hero.ctaWhatsapp': 'WhatsApp Now',
    'hero.insetTitle': 'Completed jobs in South Florida',
    'hero.insetAction': 'See 300+ jobs on @yhchandymaxsolutions →',

    'trust.llcTitle': 'Florida Active LLC',
    'trust.igTitle': '300+ Real Field Jobs',
    'trust.igSub': 'Verified work on @yhchandymaxsolutions',
    'trust.handlingTitle': '2-Person Over 55"',
    'trust.handlingSub': 'Two technicians for large screens',
    'trust.langsTitle': 'EN · ES · PT Crew',
    'trust.langsSub': 'English, Español & Português spoken',

    'services.title': 'Everything we install, mount, and build',
    'services.sub': 'From TVs and cable concealment to ceiling fans, security cameras, floating stands, decorative wall panels, furniture assembly, and painting across Miami-Dade and Broward.',
    'services.c1.tag': 'From $110',
    'services.c1.title': 'TV Wall & Ceiling Mounting',
    'services.c1.desc': '32"–100"+ TVs on drywall, concrete, brick, stone, or marble, plus ceiling mounts and TV removal/uninstallation with laser leveling.',
    'services.c2.tag': 'From $40',
    'services.c2.title': 'Cable Concealment & Power',
    'services.c2.desc': 'Paintable surface raceway ($40/run), in-wall drywall routing ($70/run), or a complete installed in-wall power kit ($250/kit).',
    'services.c3.tag': 'From +$25',
    'services.c3.title': 'Fireplaces, Frame & MantelMount',
    'services.c3.desc': 'Heat-clearance setups over fireplaces (+$25+), masonry anchors (+$25+), Samsung Frame flush fit, and pull-down MantelMounts.',
    'services.c4.tag': 'Same Visit',
    'services.c4.title': 'Soundbars, PS5, LED & Projectors',
    'services.c4.desc': 'Center-aligned soundbars, flush wall-mounted PS5 consoles, colorful LED TV backlights (up to 80"), and projector screens.',
    'services.c5.tag': 'Custom Quote',
    'services.c5.title': 'Fans, Lighting & Smart Security',
    'services.c5.desc': 'Ceiling fans, ceiling lamps, wireless & floodlight security cameras, and Ring smart doorbells installed and tested cleanly.',
    'services.c6.tag': 'Custom Quote',
    'services.c6.title': 'Shelves, Mirrors & Wall Panels',
    'services.c6.desc': 'Floating shelves & media stands, bathroom/closet racks, curtains, blinds, mirrors, framed art, and decorative wall coverings.',
    'services.c7.tag': 'Custom Quote',
    'services.c7.title': 'Furniture, Playgrounds & Toys',
    'services.c7.desc': 'Assembly of beds, sofas, dressers, drawers, media consoles, children\'s outdoor playgrounds, and toy structures.',
    'services.c8.tag': 'Custom Quote',
    'services.c8.title': 'Painting & General Repairs',
    'services.c8.desc': 'Interior, exterior, and furniture painting, drywall hole patching, replacing worn hardware, and general home fixes.',
    'services.c9.tag': 'Included Help',
    'services.c9.title': 'Bracket & VESA Guidance',
    'services.c9.desc': 'Need a fixed or full-motion bracket up to 100"? We advise on VESA compatibility and wall anchors before or during your visit.',

    'pricing.title': 'Upfront Miami TV mounting rates',
    'pricing.sub': 'Tap any service or two-TV package below to load it directly into the live estimator.',
    'pricing.fromLabel': 'From',
    'pricing.perTv': 'per TV',
    'pricing.t1.title': 'TV up to 55 inches',
    'pricing.t1.cap': '45 to 75 min · Bracket not included',
    'pricing.t1.f1': 'Level, secure mount calibrated on studs',
    'pricing.t1.f2': 'Safety lock check & workspace cleanup',
    'pricing.t1.f3': 'Drywall mounting at no extra cost',
    'pricing.selectBtn': 'Select in Estimator',
    'pricing.mostBooked': 'Most Booked',
    'pricing.t2.title': 'TV over 55 inches',
    'pricing.t2.cap': '60 to 90 min · Bracket not included',
    'pricing.t2.f1': 'Two-person handling for large screens',
    'pricing.t2.f2': 'Level, secure anchoring on studs',
    'pricing.t2.f3': 'Drywall mounting at no extra cost',
    'pricing.t3.title': 'Frame TV & MantelMount',
    'pricing.t3.cap': 'Specialty systems quoted separately',
    'pricing.customWord': 'Custom Quote',
    'pricing.t3.f1': 'Samsung Frame flush fit & Art Mode setup',
    'pricing.t3.f2': 'One Connect Box concealed cable planning',
    'pricing.t3.f3': 'Pull-down MantelMount clearance setup',
    'pricing.loadPkg199': 'Select $199 Package',
    'pricing.loadPkg230': 'Select $230 Package',
    'pricing.loadPkg260': 'Select $260 Package',

    'bundles.badge': 'Two-TV Packages · Same Visit & Address',
    'bundles.title': 'Multi-TV Value Packages (Drywall Only · Not Over Fireplace)',
    'bundles.sub': 'Typical visit 90 to 150 min. Brackets not included. Final quote depends on wall type and mount hardware.',
    'bundles.b1.title': '2 TVs, up to 55" max each',
    'bundles.b1.desc': 'Same visit, same address · drywall only · not over a fireplace · 90–120 min avg.',
    'bundles.b2.title': '1 TV ≤55" + 1 TV ≤70" max',
    'bundles.b2.desc': 'Same visit, same address · drywall only · not over a fireplace · mixed room sizes',
    'bundles.b3.title': '2 TVs, up to 70" max each',
    'bundles.b3.desc': 'Same visit, same address · drywall only · not over a fireplace · includes two-person lift',

    'rates.wallTitle': 'Wall Surface & Fireplace Options',
    'rates.w1': 'Standard Drywall (wood or metal studs)',
    'rates.free': 'No extra charge',
    'rates.w2': 'Over a fireplace (heat & wire clearance)',
    'rates.w3': 'Brick, stone, tile, concrete, or metal wall',
    'rates.addonsTitle': 'Cable Concealment Add-Ons',
    'rates.a1': 'Surface raceway (paintable channel)',
    'rates.a2': 'In-wall cable routing (drywall only)',
    'rates.a3': 'In-wall cable concealment kit with installation',

    'disclosure.title': 'Starting Prices · Bracket Not Included',
    'disclosure.text': 'Prices start at the rates shown; final cost depends on wall surface, mounting difficulty, and hardware. Exact pricing is confirmed with you before any work begins.',
    'disclosure.accTitle': 'Good to know before booking',
    'disclosure.accBody': 'Pull-down MantelMounts and Samsung Frame TVs are quoted individually. We do not sell mounts, but we help you pick the right VESA bracket for your screen and wall. Every visit includes laser leveling, secure stud or masonry anchoring, and cleanup.',

    'quote.title': 'Build your TV mounting estimate',
    'quote.sub': 'Select your screen size or package, wall surface, and cable routing, then send the summary by WhatsApp or SMS.',
    'quote.s1': 'Select TV Size or Two-TV Package',
    'quote.s2': 'Wall Material',
    'quote.s3': 'Cable Concealment',
    'quote.s4': 'Fireplace, Tech & Home Installations',
    'quote.s5': 'Your Details & Preferred Time',

    'est.quoteWord': 'Quote',
    'est.b.tv55': 'TV up to 55 inches',
    'est.b.tvOver55': 'TV over 55 inches (2-person handling)',
    'est.b.p199': '2 TVs up to 55" max each (drywall)',
    'est.b.p230': '1 TV ≤55" + 1 TV ≤70" (drywall)',
    'est.b.p260': '2 TVs up to 70" max each (drywall)',
    'est.b.custom': 'Samsung Frame TV / MantelMount',
    'est.pkgCondWarn': 'Note: Two-TV package rates ($199/$230/$260) apply to drywall walls not over a fireplace; hard surface or fireplace surcharges may adjust final quote.',
    'est.addMoreTitle': 'Need more TVs in this visit?',
    'est.addMoreSub': 'Add extra screens on top of your selection with + / −',
    'est.extraTv55': 'Extra TV up to 55"',
    'est.extraTvOver55': 'Extra TV over 55"',
    'est.cableQtyLabel': 'Runs / Kits quantity',

    'est.w.drywall': 'Drywall (No extra charge)',
    'est.w.hardwall': 'Brick, Stone, Tile, Concrete or Metal',
    'est.w.hintHardwall': 'Note: In-wall drywall routing ($70) and in-wall drywall kits ($250) require hollow drywall; surface raceway ($40/run) remains available for masonry and concrete walls.',

    'est.c.none': 'None (Standard neat tie)',
    'est.c.raceway': 'Surface raceway (per run)',
    'est.c.inwallDrywall': 'In-wall cable routing (drywall only)',
    'est.c.inwallKit': 'In-wall kit with installation (per kit)',

    'est.ad.fireplace': 'Mount over a fireplace (heat check)',
    'est.ad.bracketAdvice': 'Need help choosing my TV bracket',
    'est.ad.freeNote': 'Included ($0)',
    'est.ad.soundbar': 'Add soundbar mounting',
    'est.ad.ps5Led': 'Add PS5 mount, LED or projector',
    'est.ad.fansLights': 'Ceiling fan or light fixture',
    'est.ad.securityCam': 'Security camera / Ring doorbell',
    'est.ad.shelvesDecor': 'Shelves, mirrors, curtains or blinds',
    'est.ad.assemblyRepairs': 'Furniture, wall panels, painting or repair',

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
    'quote.f.notes': 'Optional Notes (TV sizes, bracket model, condo COI, extra installs)',
    'quote.f.notesPh': 'e.g. 65" TV + soundbar in Doral, concrete wall',

    'ticket.kicker': 'ESTIMATE SUMMARY',
    'ticket.totalLabel': 'Starting Estimate',
    'ticket.disclaimer': 'Final exact price is confirmed by our team before any work begins. Brackets are not included.',
    'ticket.waBtn': 'Send Estimate via WhatsApp',
    'ticket.smsBtn': 'Send SMS',
    'ticket.copyBtn': 'Copy Quote',
    'ticket.callBtn': 'Prefer a call?',
    'ticket.wallLabel': 'Wall',
    'ticket.cableLabel': 'Cables',
    'ticket.fromPrefix': 'From',
    'ticket.customTotal': 'Custom Quote',
    'ticket.plusCustomQuote': '+ custom items',
    'ticket.copiedToast': 'Estimate copied to clipboard',

    'work.title': 'Recent jobs in Miami-Dade and Broward',
    'work.sub': 'Completed installations shared on @yhchandymaxsolutions along with mounting setups. Select any photo to inspect full size.',
    'work.igCta': 'Follow @yhchandymaxsolutions',
    'work.f.all': 'All Work',
    'work.f.real': 'Real Miami Installs',
    'work.f.led': 'LED & Soundbar',
    'work.f.precision': 'Hardware & PS5',
    'work.badgeReal': 'Real YHC Job',
    'work.badgeSetup': 'Gaming Setup',
    'work.badgeHardware': 'Pro Hardware',
    'work.g1.title': 'Marble Wall & Linear Fireplace',
    'work.g1.sub': 'Heat-clearance calibration above hearth',
    'work.g2.title': 'TV, Soundbar & Red LED Ambience',
    'work.g2.sub': 'Concealed drywall cabling above outlets',
    'work.g3.title': 'Concealed Drywall + Blue LED Glow',
    'work.g3.sub': 'Stud-anchored entertainment finish',
    'work.g4.title': 'High-Rise Condo Installation',
    'work.g4.sub': 'Concrete wall precision anchoring in Miami',
    'work.g5.title': 'TV + Wall-Mounted PS5 & Soundbar',
    'work.g5.sub': 'Airflow clearance & clean HDMI routing',
    'work.g6.title': 'Leveling, Anchors & Cable Kits',
    'work.g6.sub': 'Calibrated tools for drywall, brick & concrete',

    'process.title': 'How an installation visit works',
    'process.sub': 'TVs up to 55" take 45–75 min; larger displays take 60–90 min with cleanup included.',
    'process.s1.t': 'Choose Size & Surface',
    'process.s1.d': 'Pick up to 55", over 55", or a two-TV package, plus drywall or masonry surface and cable option.',
    'process.s2.t': 'Confirm Bracket & Slot',
    'process.s2.d': 'We confirm your exact starting price, verify VESA bracket fit, and lock in a convenient window.',
    'process.s3.t': 'Level, Anchor & Conceal',
    'process.s3.d': 'Anchored into real studs or masonry with surface raceway or in-wall drywall routing and dust cleanup.',
    'process.s4.t': 'Inspect & Settle',
    'process.s4.d': 'Test tilt or swivel motion, verify dead-level symmetry, and finish under our workmanship warranty.',

    'handyman.title': 'Additional wall, smart home, and handyman installs',
    'handyman.sub': 'Already booking a TV mount or need standalone handyman help? Tap any task below to add it straight into your estimate notes.',
    'handyman.h1.t': 'Floating Shelves, Stands & Racks',
    'handyman.h1.d': 'Floating shelves, floating TV stands, bathroom racks, closet shelving, and cabinet hardware aligned level.',
    'handyman.h2.t': 'Mirrors, Curtains, Blinds & Art',
    'handyman.h2.d': 'Heavy or small mirrors, curtain rods, blinds, canvas pieces, and gallery picture walls hung straight and secure.',
    'handyman.h3.t': 'Ceiling Fans & Light Fixtures',
    'handyman.h3.d': 'Ceiling fans, ceiling lamps, pendant lighting, and ambient LED strips installed cleanly in bedrooms or living areas.',
    'handyman.h4.t': 'Security Cameras & Ring Doorbells',
    'handyman.h4.d': 'Wireless indoor/outdoor security cameras, exterior floodlight cameras, and smart video doorbells mounted and positioned.',
    'handyman.h5.t': 'Furniture, Playgrounds & Toys',
    'handyman.h5.d': 'Assembly of beds, sofas, dressers, drawers, media consoles, children\'s outdoor playgrounds, and toys.',
    'handyman.h6.t': 'Wall Panels, Painting & Repairs',
    'handyman.h6.d': 'Decorative wall coverings, room/interior/exterior/furniture painting, drywall hole patching, and general repairs.',
    'handyman.addBtn': '+ Add to inquiry notes',
    'handyman.addedToast': 'Added to quote notes',

    'areas.title': 'South Florida coverage and ZIP check',
    'areas.sub': 'Enter your 5-digit Miami-Dade or Broward ZIP code or select your neighborhood to fill in your estimate.',
    'areas.zipLabel': 'Enter 5-digit ZIP code',
    'areas.zipPh': 'Enter ZIP (e.g. 33131)',
    'areas.checkBtn': 'Check ZIP',
    'areas.citiesTitle': 'Popular Service Cities (Tap to Select)',
    'areas.zipInvalid': 'Please enter a valid 5-digit US ZIP code.',
    'areas.zipCovered': 'Covered! Same-day and next-day availability in {zip} (Miami-Dade / Broward).',
    'areas.zipOutside': '{zip} is outside our regular Miami-Dade & Broward zone; message us to check travel.',
    'areas.citySelectedToast': 'Area added to calculator',

    'faq.title': 'Common questions before booking',
    'faq.sub': 'Straight answers about brackets, cable concealment, concrete or stone walls, and warranty.',
    'faq.q1': 'Do you bring the TV bracket?',
    'faq.a1': 'Prices do not include the bracket, and we do not sell mounts. We help you pick the right VESA-compatible fixed, tilting, or full-motion bracket for your TV and wall, then mount and level it securely.',
    'faq.q2': 'Can you hide the cables, and how much does it cost?',
    'faq.a2': 'Yes. A surface raceway is $40 per run, routing inside drywall bays is $70 per run, and a complete in-wall cable kit with installation is $250 per kit.',
    'faq.q3': 'How long does installation take?',
    'faq.a3': 'TVs up to 55 inches usually take 45 to 75 minutes, and TVs over 55 inches take 60 to 90 minutes. Two-TV packages take 90 to 150 minutes depending on cable concealment and surfaces.',
    'faq.q4': 'What if my wall is brick, concrete, tile, stone or metal?',
    'faq.a4': 'Drywall has no extra charge ($0). Hard surfaces including brick, stone, tile, concrete, or metal start at $25 extra for masonry drilling and heavy anchors.',
    'faq.q5': 'Can you mount over a fireplace or handle Samsung Frame / MantelMounts?',
    'faq.a5': 'Yes. Fireplace mounting starts from $25 extra including heat-clearance and wire-path checks. Samsung Frame TVs and pull-down MantelMounts are quoted individually before any work starts.',
    'faq.q6': 'What languages does your crew speak?',
    'faq.a6': 'We speak English, Español, and Português across Miami-Dade and Broward.',
    'faq.q7': 'Is there a workmanship warranty, and do you offer same-day slots?',
    'faq.a7': 'Yes. Every job includes a workmanship warranty, laser leveling, and cleanup, with same-day and next-day appointments when schedule capacity allows.',

    'hours.title': 'Weekly dispatch hours',
    'hours.sub': 'Miami time (EST/EDT). Same-day and next-day slots available; today is highlighted automatically.',
    'hours.todayBadge': 'TODAY',
    'days.mon': 'Monday',
    'days.tue': 'Tuesday',
    'days.wed': 'Wednesday',
    'days.thu': 'Thursday',
    'days.fri': 'Friday',
    'days.sat': 'Saturday',
    'days.sun': 'Sunday',
    'hours.sunVal': '9:00 AM – 5:00 PM (By Appt)',

    'final.kicker': 'Direct Miami & Broward Dispatch',
    'final.title': 'Ready to schedule your installation?',
    'final.sub': 'Call, send an SMS, or message your calculator summary on WhatsApp in English, Español, or Português to lock in your time window.',
    'final.calcBtn': 'Open Estimator',

    'footer.about': 'TV wall mounting, cable concealment (surface raceway & in-wall routing), fireplace setups, soundbars, PS5 mounts, and home installations across Miami-Dade & Broward.',
    'footer.contactTitle': 'Direct Contact',
    'footer.linksTitle': 'Sections',
    'footer.legalTitle': 'Policies & Legal',
    'footer.langsNote': 'English · Español · Português',

    'legal.termsLink': 'Terms & Workmanship Policy',
    'legal.privacyLink': 'Privacy Notice',
    'legal.safetyLink': 'Wall & Safety Guidelines',
    'cookies.prefsLink': 'Cookie Preferences',
    'cookies.title': 'Language & Session Storage',
    'cookies.body': 'We save only essential first-party browser storage for your selected language and quote settings. Zero advertising trackers.',
    'cookies.accept': 'Accept',
    'cookies.essential': 'Essential Only'
  },

  es: {
    skipLink: 'Saltar al contenido',
    'brand.sub': 'Miami-Dade y Broward',
    'nav.services': 'Servicios',
    'nav.pricing': 'Precios',
    'nav.calculator': 'Cotizador',
    'nav.work': 'Trabajos',
    'nav.areas': 'Zonas',
    'nav.faq': 'Preguntas',
    'nav.cta': 'Cotizar',
    'drawer.langLabel': 'Idioma / Language',
    'status.open': 'Abierto Hoy',
    'status.closed': 'Citas Mañana',

    'hero.eyebrow': 'Miami-Dade y Broward · English, Español, Português',
    'hero.title': 'Montaje de TV e instalaciones handyman en Miami.',
    'hero.lead': 'TVs (32"–100"), ocultado de cables, ventiladores de techo, cámaras, repisas flotantes, revestimiento decorativo, armado de muebles y reparaciones en drywall, concreto, piedra o mármol.',
    'hero.priceNote': 'Montaje estándar desde $110 · Paquetes de 2 TVs en drywall desde $199 · Varios servicios en una visita',
    'hero.ctaEstimate': 'Cotizar y Reservar',
    'hero.ctaWhatsapp': 'WhatsApp Ahora',
    'hero.insetTitle': 'Trabajos completados en el sur de Florida',
    'hero.insetAction': 'Ver más de 300 instalaciones en @yhchandymaxsolutions →',

    'trust.llcTitle': 'Empresa Activa en Florida',
    'trust.igTitle': '+300 Trabajos Reales',
    'trust.igSub': 'Instalaciones verificadas en @yhchandymaxsolutions',
    'trust.handlingTitle': '2 Personas (>55")',
    'trust.handlingSub': 'Dos técnicos para pantallas grandes',
    'trust.langsTitle': 'Equipo EN · ES · PT',
    'trust.langsSub': 'Atención en Español, English y Português',

    'services.title': 'Todo lo que instalamos, montamos y armamos',
    'services.sub': 'Desde TVs y cables ocultos hasta ventiladores, cámaras de seguridad, muebles flotantes, paneles decorativos, armado de muebles y pintura en Miami-Dade y Broward.',
    'services.c1.tag': 'Desde $110',
    'services.c1.title': 'Montaje de TV en Pared y Techo',
    'services.c1.desc': 'TVs de 32"–100"+ en drywall, concreto, ladrillo, piedra o mármol, además de bases de techo y desinstalación con nivel láser.',
    'services.c2.tag': 'Desde $40',
    'services.c2.title': 'Ocultado de Cables y Energía',
    'services.c2.desc': 'Canaleta exterior pintable ($40/tramo), paso interno dentro de drywall ($70/tramo) o kit empotrado completo ($250/kit).',
    'services.c3.tag': 'Desde +$25',
    'services.c3.title': 'Chimeneas, Frame y MantelMount',
    'services.c3.desc': 'Revisión térmica sobre chimenea (+$25+), taquetes para pared dura (+$25+), Samsung Frame al ras y brazos MantelMount.',
    'services.c4.tag': 'Misma Visita',
    'services.c4.title': 'Soundbars, PS5, LED y Proyectores',
    'services.c4.desc': 'Barras de sonido centradas, montaje vertical de PS5, luces LED de colores (hasta 80") y pantallas de proyector.',
    'services.c5.tag': 'Cotización',
    'services.c5.title': 'Ventiladores, Luces y Cámaras',
    'services.c5.desc': 'Ventiladores de techo, lámparas, cámaras de seguridad inalámbricas o con reflector y timbres Ring instalados y probados.',
    'services.c6.tag': 'Cotización',
    'services.c6.title': 'Repisas, Espejos y Paneles de Pared',
    'services.c6.desc': 'Repisas y muebles flotantes, racks de baño y clóset, cortinas, persianas, espejos, cuadros y revestimiento decorativo.',
    'services.c7.tag': 'Cotización',
    'services.c7.title': 'Muebles, Parques y Juguetes',
    'services.c7.desc': 'Armado de camas, sofás, gavetas, escritorios, consolas multimedia, parques infantiles y juguetes.',
    'services.c8.tag': 'Cotización',
    'services.c8.title': 'Pintura y Reparaciones Generales',
    'services.c8.desc': 'Pintura de cuartos, interiores, exteriores y muebles, resane de huecos en drywall, cambio de piezas y reparaciones.',
    'services.c9.tag': 'Asesoría VESA',
    'services.c9.title': 'Guía de Soporte y Medidas VESA',
    'services.c9.desc': '¿Necesitas base fija o articulada hasta 100"? Te orientamos con la medida VESA y anclajes antes o durante tu visita.',

    'pricing.title': 'Tarifas claras de montaje en Miami',
    'pricing.sub': 'Toca cualquier servicio o paquete de dos TVs abajo para cargarlo en el cotizador.',
    'pricing.fromLabel': 'Desde',
    'pricing.perTv': 'por TV',
    'pricing.t1.title': 'TV hasta 55 pulgadas',
    'pricing.t1.cap': '45 a 75 min · Base no incluida',
    'pricing.t1.f1': 'Montaje a nivel y fijación en vigas',
    'pricing.t1.f2': 'Prueba de seguridad y limpieza final',
    'pricing.t1.f3': 'Drywall sin costo adicional',
    'pricing.selectBtn': 'Elegir en Cotizador',
    'pricing.mostBooked': 'Más Pedido',
    'pricing.t2.title': 'TV mayor a 55 pulgadas',
    'pricing.t2.cap': '60 a 90 min · Base no incluida',
    'pricing.t2.f1': 'Manejo de dos personas en pantallas grandes',
    'pricing.t2.f2': 'Anclaje preciso y nivelado en vigas',
    'pricing.t2.f3': 'Drywall sin costo adicional',
    'pricing.t3.title': 'Frame TV y MantelMount',
    'pricing.t3.cap': 'Sistemas especiales cotizados aparte',
    'pricing.customWord': 'Cotizar Aparte',
    'pricing.t3.f1': 'Samsung Frame al ras y ajuste Modo Arte',
    'pricing.t3.f2': 'Ruta oculta de caja One Connect',
    'pricing.t3.f3': 'Calibración de brazo abatible MantelMount',
    'pricing.loadPkg199': 'Elegir Paquete $199',
    'pricing.loadPkg230': 'Elegir Paquete $230',
    'pricing.loadPkg260': 'Elegir Paquete $260',

    'bundles.badge': 'Paquetes de 2 TVs · Misma Visita y Dirección',
    'bundles.title': 'Paquetes Multi-TV (Solo Drywall · No Sobre Chimenea)',
    'bundles.sub': 'Visita estimada de 90 a 150 min. Bases no incluidas. El monto final depende del muro y herrajes.',
    'bundles.b1.title': '2 TVs hasta 55" máx. c/u',
    'bundles.b1.desc': 'Misma visita y dirección · solo drywall · no sobre chimenea · aprox. 90–120 min',
    'bundles.b2.title': '1 TV ≤55" + 1 TV ≤70" máx.',
    'bundles.b2.desc': 'Misma visita y dirección · solo drywall · no sobre chimenea · tamaños mixtos',
    'bundles.b3.title': '2 TVs hasta 70" máx. c/u',
    'bundles.b3.desc': 'Misma visita y dirección · solo drywall · no sobre chimenea · incluye manejo entre dos',

    'rates.wallTitle': 'Superficies de Pared y Chimenea',
    'rates.w1': 'Drywall estándar (vigas de madera o metal)',
    'rates.free': 'Sin cargo extra',
    'rates.w2': 'Sobre chimenea (revisión térmica y cables)',
    'rates.w3': 'Pared de ladrillo, piedra, cerámica, concreto o metal',
    'rates.addonsTitle': 'Adicionales de Ocultado de Cables',
    'rates.a1': 'Canaleta exterior pintable',
    'rates.a2': 'Paso interno de cables en pared (solo drywall)',
    'rates.a3': 'Kit empotrado interno con instalación',

    'disclosure.title': 'Tarifas Base Claras · Soporte No Incluido',
    'disclosure.text': 'Los precios mostrados son tarifas iniciales; el costo final depende de la superficie, complejidad y soporte a instalar. Confirmamos el monto exacto antes de comenzar.',
    'disclosure.accTitle': 'Información útil antes de agendar',
    'disclosure.accBody': 'Los brazos abatibles MantelMount y televisores Samsung Frame se cotizan por separado. No vendemos soportes, pero te ayudamos a elegir la base VESA ideal para tu TV y pared. Incluye nivel láser y limpieza.',

    'quote.title': 'Arma tu presupuesto de instalación',
    'quote.sub': 'Elige tamaño o paquete, suma TVs adicionales con +, tipo de pared y extras, y envía el resumen por WhatsApp o SMS.',
    'quote.s1': 'Elige Tamaño de TV o Paquete de 2 TVs',
    'quote.s2': 'Material de la Pared',
    'quote.s3': 'Manejo de Cables',
    'quote.s4': 'Chimenea, Tecnología e Instalaciones del Hogar',
    'quote.s5': 'Tus Datos y Horario',

    'est.quoteWord': 'Cotizar',
    'est.b.tv55': 'TV hasta 55 pulgadas',
    'est.b.tvOver55': 'TV mayor a 55 pulgadas (2 personas)',
    'est.b.p199': '2 TVs hasta 55" máx. c/u (drywall)',
    'est.b.p230': '1 TV ≤55" + 1 TV ≤70" (drywall)',
    'est.b.p260': '2 TVs hasta 70" máx. c/u (drywall)',
    'est.b.custom': 'Samsung Frame TV / MantelMount',
    'est.pkgCondWarn': 'Aviso: Los paquetes de 2 TVs ($199/$230/$260) aplican a paredes de drywall sin chimenea; muros duros o chimenea ajustan el total final.',
    'est.addMoreTitle': '¿Necesitas sumar más TVs a esta visita?',
    'est.addMoreSub': 'Agrega pantallas adicionales sobre tu selección con + / −',
    'est.extraTv55': 'TV extra hasta 55"',
    'est.extraTvOver55': 'TV extra mayor a 55"',
    'est.cableQtyLabel': 'Cantidad de tramos / kits',

    'est.w.drywall': 'Drywall (Sin cargo extra)',
    'est.w.hardwall': 'Ladrillo, Piedra, Cerámica, Concreto o Metal',
    'est.w.hintHardwall': 'Nota: El paso interno en drywall ($70) y el kit empotrado ($250) requieren drywall hueco; en pared sólida ofrecemos canaleta exterior ($40/tramo).',

    'est.c.none': 'Ninguno (Amarres ordenados estándar)',
    'est.c.raceway': 'Canaleta exterior (por tramo)',
    'est.c.inwallDrywall': 'Cables dentro de pared (solo drywall)',
    'est.c.inwallKit': 'Kit empotrado con instalación (por kit)',

    'est.ad.fireplace': 'Montar sobre chimenea (revisión térmica)',
    'est.ad.bracketAdvice': 'Necesito ayuda eligiendo soporte TV',
    'est.ad.freeNote': 'Incluido ($0)',
    'est.ad.soundbar': 'Agregar instalación de Soundbar',
    'est.ad.ps5Led': 'Agregar PS5 en pared, LED o proyector',
    'est.ad.fansLights': 'Ventilador de techo o lámpara',
    'est.ad.securityCam': 'Cámara de seguridad / timbre Ring',
    'est.ad.shelvesDecor': 'Repisas, espejos, cortinas o persianas',
    'est.ad.assemblyRepairs': 'Muebles, paneles, pintura o reparación',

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
    'quote.f.notes': 'Notas Opcionales (pulgadas, modelo de base, COI edificio, tareas extras)',
    'quote.f.notesPh': 'ej. TV 65" + barra de sonido en Brickell, pared de concreto',

    'ticket.kicker': 'RESUMEN DEL ESTIMADO',
    'ticket.totalLabel': 'Estimado Inicial',
    'ticket.disclaimer': 'Confirmamos el total exacto antes de comenzar cualquier perforación. No incluye el soporte.',
    'ticket.waBtn': 'Enviar Presupuesto por WhatsApp',
    'ticket.smsBtn': 'Enviar SMS',
    'ticket.copyBtn': 'Copiar Resumen',
    'ticket.callBtn': '¿Prefieres llamar?',
    'ticket.wallLabel': 'Pared',
    'ticket.cableLabel': 'Cables',
    'ticket.fromPrefix': 'Desde',
    'ticket.customTotal': 'A Cotizar',
    'ticket.plusCustomQuote': '+ extras a cotizar',
    'ticket.copiedToast': 'Presupuesto copiado al portapapeles',

    'work.title': 'Trabajos recientes en Miami-Dade y Broward',
    'work.sub': 'Instalaciones reales compartidas en @yhchandymaxsolutions junto a montajes técnicos. Haz clic para ampliar cualquier foto.',
    'work.igCta': 'Seguir a @yhchandymaxsolutions',
    'work.f.all': 'Todos',
    'work.f.real': 'Instalaciones Reales',
    'work.f.led': 'LED y Soundbar',
    'work.f.precision': 'Herrajes y PS5',
    'work.badgeReal': 'Trabajo Real YHC',
    'work.badgeSetup': 'Setup Gamer',
    'work.badgeHardware': 'Herrajes Pro',
    'work.g1.title': 'Pared de Mármol y Chimenea Lineal',
    'work.g1.sub': 'Altura calibrada sobre área de calor',
    'work.g2.title': 'TV, Soundbar y LED Rojo',
    'work.g2.sub': 'Cables ocultos en drywall sobre tomas',
    'work.g3.title': 'Drywall Oculto + Luz LED Azul',
    'work.g3.sub': 'Fijación sólida sobre vigas estructurales',
    'work.g4.title': 'Condominio en Altura en Miami',
    'work.g4.sub': 'Anclaje preciso en pared de concreto',
    'work.g5.title': 'TV + PS5 y Soundbar en Pared',
    'work.g5.sub': 'Espacio térmico libre y HDMI oculto',
    'work.g6.title': 'Nivelación, Anclajes y Kits de Cable',
    'work.g6.sub': 'Herramientas para drywall, ladrillo y concreto',

    'process.title': 'Cómo funciona la visita de instalación',
    'process.sub': 'Hasta 55" toma de 45 a 75 min; pantallas mayores toman 60–90 min con limpieza incluida.',
    'process.s1.t': 'Elige Tamaño y Pared',
    'process.s1.d': 'Escoge TV hasta 55", más de 55" o paquete de 2 TVs, junto al material de muro y manejo de cables.',
    'process.s2.t': 'Confirmamos Base y Horario',
    'process.s2.d': 'Confirmamos tarifa inicial, verificamos compatibilidad VESA de tu base y apartamos tu turno.',
    'process.s3.t': 'Nivel, Anclaje y Cables',
    'process.s3.d': 'Fijación en vigas o mampostería, canaleta exterior u ocultado interno en drywall con limpieza final.',
    'process.s4.t': 'Revisión y Garantía',
    'process.s4.d': 'Probamos inclinación o giro, comprobamos el nivel exacto y cerramos con garantía de instalación.',

    'handyman.title': 'Instalaciones adicionales en paredes, hogar y smart home',
    'handyman.sub': '¿Ya agendas tu TV o necesitas un trabajo handyman? Toca cualquier servicio abajo para sumarlo directo a tus notas.',
    'handyman.h1.t': 'Repisas, Muebles Flotantes y Racks',
    'handyman.h1.d': 'Repisas flotantes, muebles flotantes de TV, organizadores de baño, clóset y herrajes nivelados.',
    'handyman.h2.t': 'Espejos, Cortinas, Persianas y Cuadros',
    'handyman.h2.d': 'Espejos pesados o pequeños, cortineros, persianas, lienzos y galerías de cuadros bien alineados.',
    'handyman.h3.t': 'Ventiladores de Techo y Lámparas',
    'handyman.h3.d': 'Instalación limpia de ventiladores de techo, lámparas colgantes y tiras LED ambientales en salas o cuartos.',
    'handyman.h4.t': 'Cámaras de Seguridad y Timbres Ring',
    'handyman.h4.d': 'Cámaras inalámbricas interiores o exteriores con reflector y timbres inteligentes instalados y calibrados.',
    'handyman.h5.t': 'Muebles, Parques Infantiles y Juguetes',
    'handyman.h5.d': 'Armado de camas, sofás, gavetas, escritorios, consolas, parques infantiles y juguetes.',
    'handyman.h6.t': 'Paneles Decorativos, Pintura y Reparaciones',
    'handyman.h6.d': 'Revestimiento decorativo de pared, pintura de cuartos o muebles, resane de drywall y reparaciones.',
    'handyman.addBtn': '+ Agregar a notas de cotización',
    'handyman.addedToast': 'Agregado a notas',

    'areas.title': 'Cobertura en el sur de Florida y ZIP',
    'areas.sub': 'Verifica tu código ZIP de 5 dígitos en Miami-Dade o Broward o selecciona tu zona para rellenar tu solicitud.',
    'areas.zipLabel': 'Ingresa código ZIP de 5 dígitos',
    'areas.zipPh': 'Ej. ZIP 33131',
    'areas.checkBtn': 'Verificar ZIP',
    'areas.citiesTitle': 'Zonas Frecuentes (Toca para Elegir)',
    'areas.zipInvalid': 'Ingresa un código postal (ZIP) válido de 5 dígitos.',
    'areas.zipCovered': '¡Cubierto! Disponibilidad hoy o mañana en {zip} (Miami-Dade / Broward).',
    'areas.zipOutside': '{zip} queda fuera del radio habitual en Miami-Dade y Broward; escríbenos para confirmar traslado.',
    'areas.citySelectedToast': 'Zona cargada en el cotizador',

    'faq.title': 'Preguntas frecuentes antes de agendar',
    'faq.sub': 'Respuestas directas sobre soportes, ocultado de cables, concreto o piedra y garantía.',
    'faq.q1': '¿Ustedes traen el soporte o bracket del televisor?',
    'faq.a1': 'Los precios no incluyen la base ni vendemos soportes. Te ayudamos a elegir el soporte fijo, inclinable o articulado VESA ideal para tu TV y muro, e instalamos el que adquieras.',
    'faq.q2': '¿Ocultan los cables y cuánto cuesta?',
    'faq.a2': 'Sí. Canaleta exterior estética vale $40 por tramo, paso interno en drywall vale $70 por tramo y el kit completo de cable oculto instalado vale $250 por kit.',
    'faq.q3': '¿Cuánto tarda una instalación?',
    'faq.a3': 'Pantallas hasta 55" suelen tomar de 45 a 75 minutos y mayores de 55" entre 60 y 90 minutos. Los paquetes de 2 TVs toman de 90 a 150 minutos.',
    'faq.q4': '¿Qué pasa si mi pared es de ladrillo, concreto, piedra, tile o metal?',
    'faq.a4': 'El drywall no tiene recargo ($0). Muros duros de ladrillo, piedra, cerámica, concreto o metal parten desde $25 adicionales por brocas y anclajes de mampostería.',
    'faq.q5': '¿Montan sobre chimenea o trabajan Samsung Frame y MantelMount?',
    'faq.a5': 'Sí. Sobre chimenea parte desde $25 extras verificando distancia térmica. Samsung Frame TV y brazos abatibles MantelMount se cotizan por separado.',
    'faq.q6': '¿En qué idiomas atiende el equipo?',
    'faq.a6': 'Atendemos en Español, English y Português en todo Miami-Dade y Broward.',
    'faq.q7': '¿Tienen garantía y citas para el mismo día?',
    'faq.a7': 'Sí. Cada trabajo incluye garantía de mano de obra, nivel láser y limpieza, con cupos el mismo día o día siguiente según agenda.',

    'hours.title': 'Horario semanal de despacho',
    'hours.sub': 'Hora de Miami. Citas para el mismo día y día siguiente disponibles; el día de hoy se resalta automáticamente.',
    'hours.todayBadge': 'HOY',
    'days.mon': 'Lunes',
    'days.tue': 'Martes',
    'days.wed': 'Miércoles',
    'days.thu': 'Jueves',
    'days.fri': 'Viernes',
    'days.sat': 'Sábado',
    'days.sun': 'Domingo',
    'hours.sunVal': '9:00 AM – 5:00 PM (Previa Cita)',

    'final.kicker': 'Atención Directa Miami y Broward',
    'final.title': '¿Listo para agendar tu instalación?',
    'final.sub': 'Llámanos, envía SMS o manda tu resumen de WhatsApp en Español, English o Português para apartar tu horario.',
    'final.calcBtn': 'Abrir Cotizador',

    'footer.about': 'Montaje de TV, ocultado de cables (canaleta y paso en drywall), chimeneas, soundbars, PS5 y trabajos del hogar en Miami-Dade y Broward.',
    'footer.contactTitle': 'Contacto Directo',
    'footer.linksTitle': 'Secciones',
    'footer.legalTitle': 'Políticas y Legal',
    'footer.langsNote': 'English · Español · Português',

    'legal.termsLink': 'Términos y Garantía de Trabajo',
    'legal.privacyLink': 'Aviso de Privacidad',
    'legal.safetyLink': 'Guía de Paredes y Seguridad',
    'cookies.prefsLink': 'Preferencias de Cookies',
    'cookies.title': 'Idioma y Almacenamiento Local',
    'cookies.body': 'Usamos solo almacenamiento esencial en tu navegador para recordar tu idioma y datos del cotizador. Cero rastreadores publicitarios.',
    'cookies.accept': 'Aceptar',
    'cookies.essential': 'Solo Esenciales'
  },

  pt: {
    skipLink: 'Pular para o conteúdo',
    'brand.sub': 'Miami-Dade e Broward',
    'nav.services': 'Serviços',
    'nav.pricing': 'Preços',
    'nav.calculator': 'Orçamento',
    'nav.work': 'Trabalhos',
    'nav.areas': 'Áreas',
    'nav.faq': 'Dúvidas',
    'nav.cta': 'Orçar',
    'drawer.langLabel': 'Idioma / Language',
    'status.open': 'Aberto Hoje',
    'status.closed': 'Vagas Amanhã',

    'hero.eyebrow': 'Miami-Dade e Broward · English, Español, Português',
    'hero.title': 'Montagem de TV e serviços completos de handyman em Miami.',
    'hero.lead': 'De TVs em drywall, concreto ou lareira até ventiladores, câmeras, cortinas, montagem de móveis, pintura e reparos gerais com acabamento limpo.',
    'hero.priceNote': 'TV desde $110 · Pacotes 2 TVs drywall desde $199 · Visitas multi-serviço disponíveis',
    'hero.ctaEstimate': 'Simular e Agendar',
    'hero.ctaWhatsapp': 'WhatsApp Agora',
    'hero.insetTitle': 'Instalações concluídas no sul da Flórida',
    'hero.insetAction': 'Ver +300 trabalhos no @yhchandymaxsolutions →',

    'trust.llcTitle': 'Empresa Ativa na Flórida',
    'trust.igTitle': '+300 Trabalhos Reais',
    'trust.igSub': 'Serviços reais no @yhchandymaxsolutions',
    'trust.handlingTitle': '2 Técnicos (>55")',
    'trust.handlingSub': 'Manuseio seguro para telas grandes',
    'trust.langsTitle': 'Equipe EN · ES · PT',
    'trust.langsSub': 'Atendimento em Português, English e Español',

    'services.title': 'TV, casa inteligente e serviços completos de handyman',
    'services.sub': 'Equipados para apartamentos e casas no sul da Flórida: montagem em parede/teto, elétrica leve, segurança, marcenaria, montagem de móveis e reparos.',
    'services.c1.tag': 'Desde $110',
    'services.c1.title': 'Montagem de TV e Teto (32"–85"+)',
    'services.c1.desc': 'Até 55" desde $110 ou acima de 55" desde $150 em drywall, concreto, tijolo ou pedra. Também instalamos suportes de teto, telas de projeção e remoção de TVs.',
    'services.c2.tag': 'Desde $40',
    'services.c2.title': 'Ocultamento de Cabos e Lareiras',
    'services.c2.desc': 'Canaleta discreta ($40/trecho), passagem interna em drywall ($70/trecho) ou kit elétrico embutido ($250/kit). Altura térmica sobre lareira (+$25+).',
    'services.c3.tag': 'Sob Consulta',
    'services.c3.title': 'Samsung Frame, MantelMount e Áudio',
    'services.c3.desc': 'Samsung Frame rente com caixa One Connect, suportes retráteis MantelMount, soundbars, consoles PS5 na parede e fitas LED.',
    'services.c4.tag': 'Elétrica Leve',
    'services.c4.title': 'Ventiladores de Teto e Luminárias',
    'services.c4.desc': 'Instalação e troca de ventiladores de teto, pendentes, luminárias de parede, spots e pontos de luz internos ou externos.',
    'services.c5.tag': 'Smart Home',
    'services.c5.title': 'Câmeras de Segurança e Ring',
    'services.c5.desc': 'Câmeras Wi-Fi, câmeras com refletor externo, campainhas Ring/vídeo porteiro e sensores fixados em madeira, estuque ou concreto.',
    'services.c6.tag': 'Decoração e Janelas',
    'services.c6.title': 'Cortinas, Persianas e Prateleiras',
    'services.c6.desc': 'Varões de cortina, persianas, prateleiras flutuantes, racks suspensos, espelhos, quadros, galerias de parede e painéis decorativos.',
    'services.c7.tag': 'Montagem',
    'services.c7.title': 'Móveis, Armários e Parquinhos',
    'services.c7.desc': 'Montagem de camas, sofás, cômodas, escrivaninhas, racks de TV, armários, organizadores de banheiro/closet e parquinhos infantis.',
    'services.c8.tag': 'Acabamentos',
    'services.c8.title': 'Pintura e Reparos em Drywall',
    'services.c8.desc': 'Pintura interna, externa e de móveis, fechamento de furos em drywall, retoques e reparos gerais residenciais.',
    'services.c9.tag': 'Guia VESA',
    'services.c9.title': 'Orientação de Suportes e Ferragens',
    'services.c9.desc': 'Os valores não incluem suportes. Conferimos o padrão VESA e o kit ideal para drywall, concreto, pedra, tijolo ou vigas metálicas.',

    'pricing.title': 'Preços transparentes em Miami',
    'pricing.sub': 'Toque em qualquer serviço ou pacote abaixo para preencher o orçamento ao vivo.',
    'pricing.fromLabel': 'Desde',
    'pricing.perTv': 'por TV',
    'pricing.t1.title': 'TV até 55 polegadas',
    'pricing.t1.cap': '45 a 75 min · Suporte não incluído',
    'pricing.t1.f1': 'Nivelamento a laser e fixação em vigas',
    'pricing.t1.f2': 'Trava de segurança e limpeza do local',
    'pricing.t1.f3': 'Instalação em drywall sem taxa extra',
    'pricing.selectBtn': 'Selecionar no Orçamento',
    'pricing.mostBooked': 'Mais Pedido',
    'pricing.t2.title': 'TV acima de 55 polegadas',
    'pricing.t2.cap': '60 a 90 min · Suporte não incluído',
    'pricing.t2.f1': 'Manuseio em dupla para telas grandes',
    'pricing.t2.f2': 'Ancoragem nivelada e segura em vigas',
    'pricing.t2.f3': 'Instalação em drywall sem taxa extra',
    'pricing.t3.title': 'Frame TV e MantelMount',
    'pricing.t3.cap': 'Sistemas especiais orçados à parte',
    'pricing.customWord': 'Sob Consulta',
    'pricing.t3.f1': 'Samsung Frame rente e ajuste Modo Arte',
    'pricing.t3.f2': 'Planejamento oculto da caixa One Connect',
    'pricing.t3.f3': 'Calibração de suporte articulado MantelMount',
    'pricing.loadPkg199': 'Selecionar Pacote $199',
    'pricing.loadPkg230': 'Selecionar Pacote $230',
    'pricing.loadPkg260': 'Selecionar Pacote $260',

    'bundles.badge': 'Pacotes 2 TVs · Mesma Visita e Endereço',
    'bundles.title': 'Pacotes Multi-TV (Só Drywall · Não Sobre Lareira)',
    'bundles.sub': 'Visita típica de 90 a 150 min. Suportes não incluídos. O valor final depende da parede e ferragem.',
    'bundles.b1.title': '2 TVs até 55" máx. cada',
    'bundles.b1.desc': 'Mesma visita e endereço · só drywall · sem lareira · cerca de 90–120 min',
    'bundles.b2.title': '1 TV ≤55" + 1 TV ≤70" máx.',
    'bundles.b2.desc': 'Mesma visita e endereço · só drywall · sem lareira · tamanhos mistos',
    'bundles.b3.title': '2 TVs até 70" máx. cada',
    'bundles.b3.desc': 'Mesma visita e endereço · só drywall · sem lareira · inclui manuseio em dupla',

    'rates.wallTitle': 'Superfícies de Parede e Lareira',
    'rates.w1': 'Drywall padrão (vigas de madeira ou metal)',
    'rates.free': 'Sem taxa extra',
    'rates.w2': 'Sobre lareira (checagem térmica e cabos)',
    'rates.w3': 'Parede de tijolo, pedra, cerâmica, concreto ou metal',
    'rates.addonsTitle': 'Opções de Acabamento de Cabos',
    'rates.a1': 'Canaleta externa pintável',
    'rates.a2': 'Passagem interna de cabos (só drywall)',
    'rates.a3': 'Kit embutido completo com instalação',

    'disclosure.title': 'Valores Iniciais Claros · Suporte Não Incluído',
    'disclosure.text': 'Os valores mostrados são iniciais; o preço final depende da parede, complexidade e suporte instalado. Confirmamos o valor exato antes de iniciar.',
    'disclosure.accTitle': 'Saiba antes de agendar',
    'disclosure.accBody': 'Suportes retráteis MantelMount e Samsung Frame TV são orçados separadamente. Não vendemos suportes, mas orientamos na escolha do modelo VESA certo. Toda visita inclui nivelamento a laser, fixação segura e limpeza.',

    'quote.title': 'Monte seu orçamento de instalação',
    'quote.sub': 'Escolha uma TV ou pacote de 2 TVs, adicione TVs extras ou mais trechos de cabos com +, selecione a parede e outros serviços.',
    'quote.s1': 'Escolha Tamanho da TV ou Pacote de 2 TVs',
    'quote.s2': 'Material da Parede',
    'quote.s3': 'Ocultamento de Cabos',
    'quote.s4': 'Lareira e Serviços Extras',
    'quote.s5': 'Seus Dados e Horário',

    'est.quoteWord': 'Orçar',
    'est.b.tv55': 'TV até 55 polegadas',
    'est.b.tvOver55': 'TV acima de 55 polegadas (2 técnicos)',
    'est.b.p199': '2 TVs até 55" máx. cada (drywall)',
    'est.b.p230': '1 TV ≤55" + 1 TV ≤70" (drywall)',
    'est.b.p260': '2 TVs até 70" máx. cada (drywall)',
    'est.b.custom': 'Samsung Frame TV / MantelMount',
    'est.pkgCondWarn': 'Obs.: Os pacotes de 2 TVs ($199/$230/$260) valem para drywall sem lareira; paredes duras ou lareira ajustam o valor final.',
    'est.addMoreTitle': 'Adicionar mais TVs ao mesmo orçamento',
    'est.addMoreSub': 'Precisa de 3+ TVs ou somar telas a um pacote? Use + / −.',
    'est.extraTv55': 'TV extra até 55" (+$110 cada)',
    'est.extraTvOver55': 'TV extra acima de 55" (+$150 cada)',

    'est.w.drywall': 'Drywall (Sem taxa extra)',
    'est.w.hardwall': 'Tijolo, Pedra, Cerâmica, Concreto ou Metal',
    'est.w.hintHardwall': 'Obs.: Cabos internos ($70) e kit embutido ($250) exigem drywall oco; em alvenaria ou concreto oferecemos canaleta externa ($40/trecho).',

    'est.c.none': 'Nenhum (Organização padrão)',
    'est.c.raceway': 'Canaleta externa (por trecho)',
    'est.c.inwallDrywall': 'Passagem interna na parede (só drywall)',
    'est.c.inwallKit': 'Kit embutido instalado (por kit)',
    'est.cableQtyLabel': 'Quantidade de trechos ou kits de cabo',

    'est.ad.fireplace': 'Instalar sobre lareira (checagem térmica)',
    'est.ad.bracketAdvice': 'Preciso de ajuda para escolher o suporte',
    'est.ad.freeNote': 'Incluído ($0)',
    'est.ad.soundbar': 'Incluir montagem de Soundbar',
    'est.ad.ps5Led': 'Incluir PS5 na parede ou fitas LED',
    'est.ad.fansLights': 'Ventiladores de teto ou luminárias',
    'est.ad.securityCam': 'Câmeras de segurança / campainha Ring',
    'est.ad.shelvesDecor': 'Cortinas, persianas, prateleiras ou espelhos',
    'est.ad.assemblyRepairs': 'Montagem de móveis, pintura ou reparos drywall',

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
    'quote.f.notes': 'Notas Opcionais (tamanhos, modelo suporte, COI do prédio, tarefas extras)',
    'quote.f.notesPh': 'ex. TV 65" + soundbar em Doral, parede de concreto',

    'ticket.kicker': 'RESUMO DO ORÇAMENTO',
    'ticket.totalLabel': 'Estimativa Inicial',
    'ticket.disclaimer': 'Valor exato confirmado pela equipe antes de iniciar o serviço. Suportes não incluídos.',
    'ticket.waBtn': 'Enviar Orçamento via WhatsApp',
    'ticket.smsBtn': 'Enviar SMS',
    'ticket.copyBtn': 'Copiar Resumo',
    'ticket.callBtn': 'Prefere ligar?',
    'ticket.wallLabel': 'Parede',
    'ticket.cableLabel': 'Cabos',
    'ticket.fromPrefix': 'Desde',
    'ticket.customTotal': 'Sob Consulta',
    'ticket.plusCustomQuote': '+ itens sob consulta',
    'ticket.copiedToast': 'Orçamento copiado!',

    'work.title': 'Trabalhos recentes em Miami-Dade e Broward',
    'work.sub': 'Serviços reais do @yhchandymaxsolutions junto a configurações técnicas. Clique para ampliar qualquer foto.',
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
    'work.g2.title': 'TV, Soundbar e LED Vermelho',
    'work.g2.sub': 'Cabeamento embutido sobre tomadas',
    'work.g3.title': 'Drywall Embutido + LED Azul',
    'work.g3.sub': 'Fixação firme em vigas estruturais',
    'work.g4.title': 'Condomínio Alto Padrão em Miami',
    'work.g4.sub': 'Fixação de precisão em parede de concreto',
    'work.g5.title': 'TV + PS5 e Soundbar na Parede',
    'work.g5.sub': 'Ventilação e HDMI bem roteados',
    'work.g6.title': 'Nivelamento, Buchas e Kits de Cabo',
    'work.g6.sub': 'Ferramentas para drywall, tijolo e concreto',

    'process.title': 'Como funciona a visita de instalação',
    'process.sub': 'Até 55" leva 45–75 min; telas maiores levam 60–90 min com limpeza incluída.',
    'process.s1.t': 'Escolha Tamanho e Parede',
    'process.s1.d': 'Selecione até 55", acima de 55" ou pacote 2 TVs, além do tipo de parede e acabamento de cabos.',
    'process.s2.t': 'Confirme Suporte e Horário',
    'process.s2.d': 'Confirmamos seu valor inicial, conferimos o padrão VESA e reservamos o melhor horário.',
    'process.s3.t': 'Nível, Fixação e Cabos',
    'process.s3.d': 'Fixação em vigas ou alvenaria com canaleta externa ou embutimento em drywall e limpeza completa.',
    'process.s4.t': 'Vistoria e Garantia',
    'process.s4.d': 'Testamos inclinação ou giro, conferimos o nivelamento e entregamos com garantia de serviço.',

    'handyman.title': 'Serviços completos de handyman para sua casa ou negócio',
    'handyman.sub': 'Toque em qualquer item abaixo para adicioná-lo às notas do orçamento e combinar tudo na mesma visita.',
    'handyman.h1.t': 'Ventiladores de Teto e Luminárias',
    'handyman.h1.d': 'Instalação e troca de ventiladores de teto, pendentes, luminárias de parede e spots.',
    'handyman.h2.t': 'Câmeras de Segurança e Ring',
    'handyman.h2.d': 'Câmeras Wi-Fi ou com refletor, campainhas Ring/vídeo porteiro e sensores em drywall ou concreto.',
    'handyman.h3.t': 'Cortinas, Persianas e Espelhos',
    'handyman.h3.d': 'Varões de cortina, persianas, prateleiras flutuantes, quadros, galerias, espelhos e painéis decorativos.',
    'handyman.h4.t': 'Montagem de Móveis e Parquinhos',
    'handyman.h4.d': 'Camas, sofás, cômodas, escrivaninhas, racks suspensos, armários, organizadores e parquinhos infantis.',
    'handyman.h5.t': 'Pintura e Reparos em Drywall',
    'handyman.h5.d': 'Pintura interna, externa e de móveis, fechamento de furos em drywall, retoques e reparos gerais.',
    'handyman.h6.t': 'Teto, Projetores e Telas Comerciais',
    'handyman.h6.d': 'Suportes de teto, telas de projeção, remoção segura de TVs e telas para escritórios ou comércios.',
    'handyman.addBtn': '+ Incluir nas notas do orçamento',
    'handyman.addedToast': 'Adicionado às notas',

    'areas.title': 'Cobertura no sul da Flórida e ZIP',
    'areas.sub': 'Confira seu código ZIP de 5 dígitos em Miami-Dade ou Broward ou escolha seu bairro para preencher o orçamento.',
    'areas.zipLabel': 'Digite o ZIP de 5 dígitos',
    'areas.zipPh': 'Ex. ZIP 33131',
    'areas.checkBtn': 'Verificar ZIP',
    'areas.citiesTitle': 'Bairros e Cidades Principais',
    'areas.zipInvalid': 'Digite um código postal (ZIP) válido de 5 dígitos.',
    'areas.zipCovered': 'Atendido! Disponibilidade rápida em {zip} (Miami-Dade / Broward).',
    'areas.zipOutside': '{zip} fica fora da área padrão em Miami-Dade e Broward; envie mensagem para verificar deslocamento.',
    'areas.citySelectedToast': 'Área adicionada ao orçamento',

    'faq.title': 'Dúvidas frequentes antes de agendar',
    'faq.sub': 'Respostas diretas sobre suportes, ocultamento de cabos, concreto ou pedra e garantia.',
    'faq.q1': 'Vocês levam o suporte de parede da TV?',
    'faq.a1': 'Os valores não incluem suporte e não vendemos suportes. Orientamos na compra do suporte VESA fixo, inclinável ou articulado ideal e realizamos a montagem completa.',
    'faq.q2': 'Vocês escondem os cabos e quanto custa?',
    'faq.a2': 'Sim. Canaleta externa custa $40 por trecho, passagem interna em drywall custa $70 por trecho e o kit completo embutido instalado custa $250 por kit.',
    'faq.q3': 'Quanto tempo demora a instalação?',
    'faq.a3': 'TVs até 55" levam 45 a 75 minutos e acima de 55" levam 60 a 90 minutos. Pacotes de 2 TVs levam de 90 a 150 minutos.',
    'faq.q4': 'E se a parede for de tijolo, concreto, cerâmica, pedra ou metal?',
    'faq.a4': 'Drywall não tem taxa extra ($0). Paredes maciças começam com acréscimo de $25 para perfuração técnica e buchas especiais.',
    'faq.q5': 'Instalam sobre lareira ou trabalham Samsung Frame e MantelMount?',
    'faq.a5': 'Sim. Instalação sobre lareira começa com +$25 com checagem térmica. Samsung Frame e suportes retráteis MantelMount recebem orçamento sob medida.',
    'faq.q6': 'Em quais idiomas a equipe atende?',
    'faq.a6': 'Atendemos em Português, Español e English em toda a região de Miami-Dade e Broward.',
    'faq.q7': 'Há garantia de serviço e atendimento no mesmo dia?',
    'faq.a7': 'Sim. Toda instalação tem garantia de mão de obra, calibração a laser e limpeza, com encaixe no mesmo dia conforme agenda.',

    'hours.title': 'Agenda semanal de atendimento',
    'hours.sub': 'Horário de Miami. Vagas no mesmo dia ou dia seguinte conforme disponibilidade; o dia de hoje aparece destacado.',
    'hours.todayBadge': 'HOJE',
    'days.mon': 'Segunda',
    'days.tue': 'Terça',
    'days.wed': 'Quarta',
    'days.thu': 'Quinta',
    'days.fri': 'Sexta',
    'days.sat': 'Sábado',
    'days.sun': 'Domingo',
    'hours.sunVal': '9:00 AM – 5:00 PM (Sob Agendamento)',

    'final.kicker': 'Atendimento Direto Miami e Broward',
    'final.title': 'Pronto para agendar sua instalação?',
    'final.sub': 'Ligue, envie SMS ou mande o resumo do WhatsApp em Português, Español ou English para reservar seu horário.',
    'final.calcBtn': 'Abrir Orçamento',

    'footer.about': 'Montagem de TV na parede, acabamento de cabos (canaleta e embutimento em drywall), lareiras, soundbars, PS5 e instalações no lar em Miami-Dade e Broward.',
    'footer.contactTitle': 'Contato Direto',
    'footer.linksTitle': 'Seções',
    'footer.legalTitle': 'Políticas e Legal',
    'footer.langsNote': 'English · Español · Português',

    'legal.termsLink': 'Termos e Política de Serviço',
    'legal.privacyLink': 'Aviso de Privacidade',
    'legal.safetyLink': 'Diretrizes de Parede e Segurança',
    'cookies.prefsLink': 'Preferências de Cookies',
    'cookies.title': 'Idioma e Armazenamento Local',
    'cookies.body': 'Utilizamos apenas armazenamento essencial no navegador para salvar seu idioma e configurações do orçamento. Sem rastreadores de anúncios.',
    'cookies.accept': 'Aceitar',
    'cookies.essential': 'Apenas Essenciais'
  }
};

const LEGAL_COPY = {
  en: {
    terms: {
      title: 'Terms & Workmanship Policy',
      paragraphs: [
        'YHC HANDYMAX SOLUTIONS LLC (Florida Document #L24000195734) provides upfront starting rates confirmed by our team prior to drilling or mounting.',
        'All installations include laser-level alignment, structural stud or masonry anchoring, safety-lock verification, basic cleanup, and a workmanship warranty.',
        'Two-TV value packages ($199 / $230 / $260) apply to same-visit, same-address standard drywall setups not over a fireplace; brackets are excluded unless supplied by the client.'
      ]
    },
    privacy: {
      title: 'Privacy & Storage Notice',
      paragraphs: [
        'Information you type in our estimator is processed locally in your browser purely to build your SMS, WhatsApp, or copied quote.',
        'We save only essential first-party browser storage for your preferred language and cookie notice choice. No third-party ad trackers are used.'
      ]
    },
    safety: {
      title: 'Wall & Safety Guidelines',
      paragraphs: [
        'Large displays over 55 inches receive two-person handling for safe lifting onto the bracket.',
        'In-wall cable routing ($70/run) and complete in-wall power/AV kits ($250/kit) are engineered exclusively for hollow drywall cavities; hard surfaces (brick, stone, tile, concrete, metal) use heavy anchors and clean surface raceway options ($40/run).'
      ]
    }
  },
  es: {
    terms: {
      title: 'Términos y Garantía de Trabajo',
      paragraphs: [
        'YHC HANDYMAX SOLUTIONS LLC (Registro Activo en Florida #L24000195734) confirma siempre el precio exacto antes de comenzar a perforar.',
        'Cada instalación incluye nivelación láser, comprobación en vigas o mampostería, ajuste de seguridad, limpieza básica y garantía de mano de obra.',
        'Los paquetes de 2 TVs ($199 / $230 / $260) aplican en la misma visita y dirección en pared drywall sin chimenea; el soporte no está incluido en la tarifa.'
      ]
    },
    privacy: {
      title: 'Aviso de Privacidad y Datos',
      paragraphs: [
        'Los datos que ingresas en el cotizador se procesan localmente en tu navegador únicamente para generar tu resumen de WhatsApp, SMS o copia.',
        'Solo guardamos almacenamiento esencial propio para recordar tu idioma y tu preferencia del aviso de cookies, sin rastreadores de terceros.'
      ]
    },
    safety: {
      title: 'Guía de Paredes y Seguridad',
      paragraphs: [
        'Televisores mayores de 55" cuentan con manejo entre dos personas para subir la pantalla con total seguridad.',
        'El ocultado interno en pared ($70/tramo) y los kits empotrados ($250/kit) aplican exclusivamente a paredes de drywall hueco; ladrillo, concreto, piedra o cerámica usan canaletas exteriores ($40/tramo).'
      ]
    }
  },
  pt: {
    terms: {
      title: 'Termos e Política de Serviço',
      paragraphs: [
        'A YHC HANDYMAX SOLUTIONS LLC (Registro Flórida #L24000195734) confirma sempre o valor exato antes de iniciar qualquer furação.',
        'Toda instalação inclui nivelamento a laser, fixação em viga ou alvenaria, travas de segurança, limpeza básica e garantia de serviço.',
        'Os pacotes para 2 TVs ($199 / $230 / $260) valem para a mesma visita e endereço em parede drywall sem lareira; suportes não estão incluídos.'
      ]
    },
    privacy: {
      title: 'Aviso de Privacidade',
      paragraphs: [
        'Os dados preenchidos no simulador são processados apenas no seu navegador para gerar a mensagem do WhatsApp, SMS ou cópia.',
        'Salvamos apenas armazenamento essencial no navegador para lembrar seu idioma e preferência de cookies, sem rastreadores de terceiros.'
      ]
    },
    safety: {
      title: 'Diretrizes de Parede e Segurança',
      paragraphs: [
        'TVs acima de 55" contam com manuseio em dupla para encaixe seguro no suporte.',
        'Passagem interna ($70/trecho) e kits embutidos ($250/kit) atendem apenas paredes ocas de drywall; alvenaria e concreto utilizam canaleta externa discreta ($40/trecho).'
      ]
    }
  }
};

const state = {
  lang: 'en',
  base: 'tv_55',
  extraTv55: 0,
  extraTvOver55: 0,
  wall: 'drywall',
  cable: 'none',
  cableQty: 1,
  addons: new Set(),
  lightboxIdx: 0,
  toastTimer: null,
  copyConfirmTimer: null
};

function t(key) {
  const dict = I18N[state.lang] || I18N.en;
  return dict[key] !== undefined ? dict[key] : (I18N.en[key] || key);
}

function checkSvgHtml() {
  return '<svg class="yhc-check-svg" viewBox="0 0 24 24" aria-hidden="true"><circle class="yhc-check-circle" cx="12" cy="12" r="10"/><polyline class="yhc-check-tick" points="7.5 12.5 10.5 15.5 16.5 9.5"/></svg>';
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
    if (key) {
      const val = t(key);
      el.textContent = val;
      if (el.hasAttribute('data-text')) el.setAttribute('data-text', val);
    }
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
  const wallMeta = WALLS[state.wall];
  const pkgWarn = document.getElementById('pkgConditionHint');
  const wallHint = document.getElementById('wallSurfaceHint');

  document.querySelectorAll('#cableOptionGrid .opt-btn').forEach((btn) => {
    const cVal = btn.getAttribute('data-cable') || 'none';
    const isDrywallOnly = CABLES[cVal] && CABLES[cVal].drywallOnly;
    const shouldDisable = wallMeta.isHard && isDrywallOnly;
    btn.disabled = shouldDisable;
    if (shouldDisable && state.cable === cVal) {
      state.cable = 'none';
    }
  });
  syncOptionButtons('#cableOptionGrid', 'data-cable', state.cable);

  if (wallHint) {
    if (wallMeta.isHard) {
      wallHint.textContent = t('est.w.hintHardwall');
      wallHint.hidden = false;
    } else {
      wallHint.hidden = true;
    }
  }

  const hasFireplace = state.addons.has('over_fireplace');
  if (pkgWarn) {
    if (baseMeta.isTwoTvPkg && (wallMeta.isHard || hasFireplace)) {
      pkgWarn.textContent = t('est.pkgCondWarn');
      pkgWarn.hidden = false;
    } else {
      pkgWarn.hidden = true;
    }
  }

  const cableBar = document.getElementById('cableQtyBar');
  if (cableBar) cableBar.hidden = state.cable === 'none';

  const qtyEls = {
    extraTv55: document.getElementById('qtyExtraTv55'),
    extraTvOver55: document.getElementById('qtyExtraTvOver55'),
    cableQty: document.getElementById('qtyCableQty')
  };
  Object.entries(qtyEls).forEach(([k, el]) => {
    if (el) el.textContent = String(state[k]);
  });

  document.querySelectorAll('.qty-btn[data-qty-target]').forEach((btn) => {
    const target = btn.getAttribute('data-qty-target');
    const delta = parseInt(btn.getAttribute('data-qty-delta') || '0', 10);
    const min = target === 'cableQty' ? 1 : 0;
    const val = state[target] || 0;
    btn.disabled = (delta < 0 && val <= min) || (delta > 0 && val >= 10);
  });
}

function getSelectedLabelMap() {
  return {
    baseKey: {
      tv_55: 'est.b.tv55',
      tv_over55: 'est.b.tvOver55',
      pkg_199: 'est.b.p199',
      pkg_230: 'est.b.p230',
      pkg_260: 'est.b.p260',
      custom_specialty: 'est.b.custom'
    }[state.base],
    wallKey: {
      drywall: 'est.w.drywall',
      hardwall: 'est.w.hardwall'
    }[state.wall],
    cableKey: {
      none: 'est.c.none',
      raceway: 'est.c.raceway',
      inwall_drywall: 'est.c.inwallDrywall',
      inwall_kit: 'est.c.inwallKit'
    }[state.cable],
    addonKeys: {
      over_fireplace: 'est.ad.fireplace',
      bracket_advice: 'est.ad.bracketAdvice',
      soundbar: 'est.ad.soundbar',
      ps5_led: 'est.ad.ps5Led',
      fans_lights: 'est.ad.fansLights',
      security_cam: 'est.ad.securityCam',
      shelves_decor: 'est.ad.shelvesDecor',
      assembly_repairs: 'est.ad.assemblyRepairs'
    }
  };
}

function renderEstimate() {
  enforceEstimatorRules();

  const keys = getSelectedLabelMap();
  const baseMeta = BASES[state.base];
  const wallPrice = WALLS[state.wall].price;
  const cablePrice = CABLES[state.cable].price;
  const cableCount = state.cable === 'none' ? 0 : state.cableQty;
  const cableTotal = cablePrice * cableCount;
  const extra55Total = state.extraTv55 * 110;
  const extraOver55Total = state.extraTvOver55 * 150;

  let pricedSubtotal = (baseMeta.price || 0) + extra55Total + extraOver55Total + wallPrice + cableTotal;
  let hasQuoteExtras = baseMeta.isCustom;
  const lines = [];

  lines.push({
    label: t(keys.baseKey),
    val: baseMeta.isCustom ? t('est.quoteWord') : `${t('ticket.fromPrefix')} $${baseMeta.price}`
  });

  if (state.extraTv55 > 0) {
    lines.push({
      label: `${state.extraTv55}× ${t('est.extraTv55')}`,
      val: `+$${extra55Total}`
    });
  }

  if (state.extraTvOver55 > 0) {
    lines.push({
      label: `${state.extraTvOver55}× ${t('est.extraTvOver55')}`,
      val: `+$${extraOver55Total}`
    });
  }

  lines.push({
    label: `${t('ticket.wallLabel')}: ${t(keys.wallKey)}`,
    val: wallPrice > 0 ? `+$${wallPrice}` : '$0'
  });

  lines.push({
    label: `${t('ticket.cableLabel')}: ${t(keys.cableKey)}${cableCount > 1 ? ` (×${cableCount})` : ''}`,
    val: cableTotal > 0 ? `+$${cableTotal}` : '$0'
  });

  state.addons.forEach((adKey) => {
    const ad = ADDONS[adKey];
    if (!ad) return;
    if (ad.isQuote) {
      hasQuoteExtras = true;
      lines.push({ label: t(keys.addonKeys[adKey]), val: t('est.quoteWord') });
    } else if (ad.price > 0) {
      pricedSubtotal += ad.price;
      lines.push({ label: t(keys.addonKeys[adKey]), val: `+$${ad.price}` });
    } else {
      lines.push({ label: t(keys.addonKeys[adKey]), val: '$0' });
    }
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

  let displayTotal = '';
  if (baseMeta.isCustom) {
    displayTotal = pricedSubtotal > 0 ? `${t('ticket.customTotal')} (+$${pricedSubtotal})` : t('ticket.customTotal');
  } else if (hasQuoteExtras) {
    displayTotal = `${t('ticket.fromPrefix')} $${pricedSubtotal} ${t('ticket.plusCustomQuote')}`;
  } else {
    displayTotal = `${t('ticket.fromPrefix')} $${pricedSubtotal}`;
  }

  const totalEl = document.getElementById('ticketTotalVal');
  if (totalEl) totalEl.textContent = displayTotal;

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
    `${t('ticket.totalLabel')}: ${displayTotal}`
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
      state.base = btn.getAttribute('data-base') || 'tv_55';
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

  document.querySelectorAll('#cableOptionGrid .opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      state.cable = btn.getAttribute('data-cable') || 'none';
      syncOptionButtons('#cableOptionGrid', 'data-cable', state.cable);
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

  document.querySelectorAll('.qty-btn[data-qty-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-qty-target');
      const delta = parseInt(btn.getAttribute('data-qty-delta') || '0', 10);
      if (!target || !(target in state)) return;
      const min = target === 'cableQty' ? 1 : 0;
      const next = Math.min(10, Math.max(min, (state[target] || 0) + delta));
      if (next !== state[target]) {
        state[target] = next;
        renderEstimate();
      }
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
    } catch (_) {}

    const conf = document.getElementById('ticketCopyConfirm');
    if (conf) {
      conf.innerHTML = `${checkSvgHtml()}<span>${t('ticket.copiedToast')}</span>`;
      conf.hidden = false;
      clearTimeout(state.copyConfirmTimer);
      state.copyConfirmTimer = setTimeout(() => { conf.hidden = true; }, 3200);
    }
    showToast(t('ticket.copiedToast'));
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

  function showSlide(index, useAllPool = false) {
    const visible = useAllPool ? cards : cards.filter((c) => !c.hidden);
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
      showSlide(pos >= 0 ? pos : 0, false);
      if (modal) modal.hidden = false;
    });
  });

  document.querySelectorAll('[data-open-gallery]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-open-gallery') || '0', 10);
      filterBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-filter') === 'all'));
      cards.forEach((c) => { c.hidden = false; });
      showSlide(Number.isNaN(idx) ? 0 : idx, true);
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
    zipRes.innerHTML = '';

    if (raw.length !== 5) {
      zipRes.textContent = t('areas.zipInvalid');
      zipRes.classList.add('is-error');
      return;
    }

    const prefix = raw.slice(0, 3);
    const covered = prefix === '330' || prefix === '331' || prefix === '332' || prefix === '333';
    if (covered) {
      zipRes.classList.add('is-ok');
      zipRes.innerHTML = `${checkSvgHtml()}<span></span>`;
      const span = zipRes.querySelector('span');
      if (span) span.textContent = t('areas.zipCovered').replace('{zip}', raw);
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

  const chips = Array.from(document.querySelectorAll('#cityChips .city-chip'));
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.toggle('is-selected', c === chip));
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

function initDrawerModalsAndCookies() {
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

  const mqDesktop = window.matchMedia('(min-width: 1081px)');
  mqDesktop.addEventListener('change', (e) => {
    if (e.matches) setDrawer(false);
  });

  // Native <dialog closedby="any"> legal modal
  const legalModal = document.getElementById('legalModal');
  const legalTitle = document.getElementById('legalTitle');
  const legalBody = document.getElementById('legalBody');

  document.querySelectorAll('[data-legal]').forEach((btn) => {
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
      if (legalModal && typeof legalModal.showModal === 'function') {
        legalModal.showModal();
      }
    });
  });

  if (legalModal && !('closedBy' in HTMLDialogElement.prototype)) {
    legalModal.addEventListener('click', (e) => {
      if (e.target === legalModal) legalModal.close();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) {
      setDrawer(false);
    }
  });

  // Functional First-Party Cookie Bar
  const cookieBar = document.getElementById('yhcCookieBar');
  const acceptBtn = document.getElementById('yhcCookieAccept');
  const essBtn = document.getElementById('yhcCookieEssential');
  const prefsBtn = document.getElementById('openCookiePrefsBtn');

  function readCookiePref() {
    try { return localStorage.getItem('yhc_cookies_v1'); } catch (_) { return null; }
  }
  function saveCookiePref(mode) {
    try { localStorage.setItem('yhc_cookies_v1', JSON.stringify({ mode, ts: Date.now() })); } catch (_) {}
    if (cookieBar) cookieBar.hidden = true;
  }

  if (cookieBar && !readCookiePref()) {
    cookieBar.hidden = false;
  }
  acceptBtn?.addEventListener('click', () => saveCookiePref('all'));
  essBtn?.addEventListener('click', () => saveCookiePref('essential'));
  prefsBtn?.addEventListener('click', () => {
    if (cookieBar) {
      cookieBar.hidden = false;
      acceptBtn?.focus();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydratePhotos();
  initEstimator();
  initGalleryAndLightbox();
  initAreasAndHandyman();
  initDrawerModalsAndCookies();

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
