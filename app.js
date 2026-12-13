/* YHC Handymax Solutions — Real Logo, PrimeTvNashville Pricing Model & Trilingual Estimator */
'use strict';

const PHOTOS = {
  logoMark: './assets/yhc_logo_mark.webp',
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
  ps5_led: { price: 0, isQuote: true }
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
    'hero.lead': 'Anchored into real wall studs, concrete, brick, stone, or marble — never drywall shortcuts. Clean cable concealment, two-person handling on large screens, and upfront Miami pricing.',
    'hero.priceNote': 'From $110 per TV for standard mounting · Two-TV packages from $199',
    'hero.ctaEstimate': 'Estimate & Book',
    'hero.ctaWhatsapp': 'WhatsApp Now',
    'hero.insetTitle': 'Real Miami Installations',
    'hero.insetAction': 'See 300+ @yhchandymaxsolutions jobs →',

    'trust.llcTitle': 'Florida Active LLC',
    'trust.igTitle': 'Real Field Portfolio',
    'trust.igSub': 'Verified work on @yhchandymaxsolutions',
    'trust.handlingTitle': '2-Person Over 55"',
    'trust.handlingSub': 'Two-person handling for large displays',
    'trust.langsTitle': 'EN · ES · PT Crew',
    'trust.langsSub': 'English, Español & Português spoken',

    'services.kicker': 'WHAT WE INSTALL',
    'services.title': 'One clean wall. Zero guesswork.',
    'services.sub': 'Built for South Florida condos and homes — drywall with studs, brick, stone, tile, concrete, metal studs, and fireplace feature walls.',
    'services.c1.tag': 'From $110',
    'services.c1.title': 'TV Wall Mounting (32"–85"+)',
    'services.c1.desc': 'Up to 55" from $110 (drywall no extra) or over 55" from $150 with two-person handling, level calibration, and cleanup.',
    'services.c2.tag': 'From $40',
    'services.c2.title': 'Cable Concealment Options',
    'services.c2.desc': 'Surface raceway ($40/run), in-wall drywall routing ($70/run), or a complete installed in-wall power kit ($250/kit).',
    'services.c3.tag': '+$25 extra',
    'services.c3.title': 'Fireplaces & Hard Surfaces',
    'services.c3.desc': 'Heat clearance check over fireplaces ($25+ extra) and heavy anchors for brick, stone, tile, concrete, or metal ($25+ extra).',
    'services.c4.tag': 'Custom Quote',
    'services.c4.title': 'Samsung Frame & MantelMount',
    'services.c4.desc': 'Slim-fit Frame TV alignment, One Connect Box routing, Art Mode setup, and pull-down MantelMount installations quoted individually.',
    'services.c5.tag': 'Same Visit',
    'services.c5.title': 'Soundbars, PS5 & LED Backlights',
    'services.c5.desc': 'Center-aligned soundbars, flush wall-mounted PS5 consoles, and colorful LED bias light strips added cleanly during your TV visit.',
    'services.c6.tag': 'VESA Help',
    'services.c6.title': 'Bracket Guidance & Safety',
    'services.c6.desc': 'Prices exclude the bracket. We help you pick the right fixed, tilting, or full-motion VESA bracket for your screen size and wall.',

    'pricing.kicker': 'SIMPLE, UPFRONT PRICING',
    'pricing.title': 'Pick your TV size or two-TV package and quote in seconds.',
    'pricing.sub': 'Tap any service or multi-TV package below to load it straight into the interactive calculator.',
    'pricing.fromLabel': 'From',
    'pricing.perTv': 'per TV',
    'pricing.t1.title': 'TV up to 55 inches',
    'pricing.t1.cap': 'Typically 45 to 75 min · Bracket not included',
    'pricing.t1.f1': 'Level, secure mount calibrated on studs',
    'pricing.t1.f2': 'Safety lock check & workspace cleanup',
    'pricing.t1.f3': 'Drywall mounting at no extra cost',
    'pricing.selectBtn': 'Select in Calculator',
    'pricing.mostBooked': 'Most Booked',
    'pricing.t2.title': 'TV over 55 inches',
    'pricing.t2.cap': 'Typically 60 to 90 min · Bracket not included',
    'pricing.t2.f1': 'Two-person handling for large screens',
    'pricing.t2.f2': 'Level, secure anchoring on studs',
    'pricing.t2.f3': 'Drywall mounting at no extra cost',
    'pricing.t3.title': 'Frame TV & MantelMount',
    'pricing.t3.cap': 'Specialty setups quoted separately',
    'pricing.customWord': 'Custom Quote',
    'pricing.t3.f1': 'Samsung Frame slim-fit & Art Mode setup',
    'pricing.t3.f2': 'One Connect Box concealed cable planning',
    'pricing.t3.f3': 'Pull-down MantelMount clearance calibration',
    'pricing.loadPkg199': 'Select $199 Package',
    'pricing.loadPkg230': 'Select $230 Package',
    'pricing.loadPkg260': 'Select $260 Package',

    'bundles.badge': 'Two-TV Packages · Same Visit & Address',
    'bundles.title': 'Multi-TV Value Packages (Drywall Only · Not Over Fireplace)',
    'bundles.sub': 'Typical visit 90 to 150 min. Brackets not included. Exact price depends on wall type and mount difficulty.',
    'bundles.b1.title': '2 TVs, up to 55" max each',
    'bundles.b1.desc': 'Same visit, same address · drywall only · not over a fireplace · typically 90–120 min',
    'bundles.b2.title': '1 TV ≤55" + 1 TV ≤70" max',
    'bundles.b2.desc': 'Same visit, same address · drywall only · not over a fireplace · mixed size rooms',
    'bundles.b3.title': '2 TVs, up to 70" max each',
    'bundles.b3.desc': 'Same visit, same address · drywall only · not over a fireplace · includes two-person handling',

    'rates.wallTitle': 'Wall Surface & Fireplace Options',
    'rates.w1': 'Standard Drywall (with wood or metal studs)',
    'rates.free': 'No extra charge',
    'rates.w2': 'Over a fireplace (heat clearance & path check)',
    'rates.w3': 'Brick, stone, tile, concrete, or metal wall',
    'rates.addonsTitle': 'Cable Concealment Add-Ons',
    'rates.a1': 'Surface raceway (clean paintable channel)',
    'rates.a2': 'In-wall cable routing (drywall only)',
    'rates.a3': 'In-wall cable concealment kit with installation',

    'disclosure.title': 'Upfront Starting Prices · Bracket Not Included',
    'disclosure.text': 'Prices start from the amounts shown — your final cost depends on installation difficulty, wall type, and the mount being installed. Exact price is confirmed by our team before any work begins.',
    'disclosure.accTitle': 'Good to know before you book +',
    'disclosure.accBody': 'Pull-down mantel mounts (MantelMount and similar) and Samsung Frame TV installations are quoted separately. We do not sell mounts, but we help you choose the right VESA-compatible bracket for your TV and wall. Every job includes laser-level calibration, secure stud/masonry anchoring, and cleanup.',

    'quote.kicker': 'QUICK TV ESTIMATE',
    'quote.title': 'Get your price estimate in a minute.',
    'quote.sub': 'Configure your TV size or package, wall material, and cable concealment — then send the summary directly via WhatsApp or SMS.',
    'quote.s1': 'Select TV Size or Two-TV Package',
    'quote.s2': 'Wall Material',
    'quote.s3': 'Cable Concealment',
    'quote.s4': 'Fireplace & Extra Options',
    'quote.s5': 'Your Details & Preferred Time',

    'est.quoteWord': 'Quote',
    'est.b.tv55': 'TV up to 55 inches',
    'est.b.tvOver55': 'TV over 55 inches (Two-person handling)',
    'est.b.p199': '2 TVs up to 55" max each (drywall)',
    'est.b.p230': '1 TV ≤55" + 1 TV ≤70" (drywall)',
    'est.b.p260': '2 TVs up to 70" max each (drywall)',
    'est.b.custom': 'Samsung Frame TV / Pull-Down MantelMount',
    'est.pkgCondWarn': 'Note: Two-TV package rates ($199/$230/$260) apply to drywall walls not over a fireplace; hard surface or fireplace surcharges may adjust final quote.',

    'est.w.drywall': 'Drywall (No extra charge)',
    'est.w.hardwall': 'Brick, Stone, Tile, Concrete or Metal',
    'est.w.hintHardwall': 'Note: In-wall drywall routing ($70) and in-wall drywall kits ($250) require hollow drywall; surface raceway ($40/run) remains available for masonry/concrete walls.',

    'est.c.none': 'None (Standard neat tie)',
    'est.c.raceway': 'Surface raceway (per run)',
    'est.c.inwallDrywall': 'In-wall cable routing (drywall only)',
    'est.c.inwallKit': 'In-wall kit with installation (per kit)',

    'est.ad.fireplace': 'Mount over a fireplace (heat check)',
    'est.ad.bracketAdvice': 'Need help choosing my TV bracket',
    'est.ad.freeNote': 'Included ($0)',
    'est.ad.soundbar': 'Add soundbar mounting',
    'est.ad.ps5Led': 'Add PS5 wall mount or LED lights',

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
    'quote.f.notes': 'Optional Notes (TV sizes, bracket model, condo COI, handyman tasks)',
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
    'work.g1.sub': 'Heat-clearance calibration above hearth',
    'work.g2.title': 'TV + Soundbar + Red LED Ambience',
    'work.g2.sub': 'Concealed drywall cabling above outlets',
    'work.g3.title': 'Zero-Cord Drywall + Blue LED Glow',
    'work.g3.sub': 'Stud-anchored entertainment finish',
    'work.g4.title': 'High-Rise Condo Installation',
    'work.g4.sub': 'Concrete wall precision anchoring in Miami',
    'work.g5.title': 'TV + Wall-Mounted PS5 & Soundbar',
    'work.g5.sub': 'Airflow clearance & clean HDMI routing',
    'work.g6.title': 'Precision Leveling, Anchors & Cable Kits',
    'work.g6.sub': 'Calibrated tools for drywall, brick & concrete',

    'process.kicker': 'HOW BOOKING WORKS',
    'process.title': 'Four fast steps from quote to clean wall.',
    'process.sub': 'Up to 55" takes 45–75 min; larger screens 60–90 min with cleanup included.',
    'process.s1.t': 'Choose Size & Surface',
    'process.s1.d': 'Pick up to 55", over 55", or a Two-TV package, plus drywall or hard surface and cable concealment.',
    'process.s2.t': 'Confirm Bracket & Slot',
    'process.s2.d': 'We confirm your exact starting price, help verify your VESA bracket fit, and lock in a convenient arrival window.',
    'process.s3.t': 'Level, Anchor & Conceal',
    'process.s3.d': 'Anchored into real studs or masonry — surface raceway or in-wall drywall routing completed with dust cleanup.',
    'process.s4.t': 'Inspect & Settle',
    'process.s4.d': 'Test tilt/swivel action, verify dead-level symmetry, and check cable routing with our workmanship warranty.',

    'handyman.kicker': 'HOME INSTALLATIONS',
    'handyman.title': 'Bundle other wall & home installations on the same trip.',
    'handyman.sub': 'Already booking a TV mount? Tap any task below to add it to your inquiry notes — no second trip needed.',
    'handyman.h1.t': 'Floating Shelves & Millwork',
    'handyman.h1.d': 'Level floating media shelves, decorative ledges, cabinets, and console walls aligned under your TV.',
    'handyman.h2.t': 'Mirrors, Frames & Wall Decor',
    'handyman.h2.d': 'Heavy mirrors, gallery walls, artwork, and curtain rods or blinds mounted level and secure.',
    'handyman.h3.t': 'Furniture & Commercial Displays',
    'handyman.h3.d': 'TV stands, desks, dressers, and commercial office displays or conference-room screens installed cleanly.',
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
    'faq.title': 'Questions people ask before booking.',
    'faq.sub': 'Straight answers about brackets, cable concealment, hard walls, and warranty.',
    'faq.q1': 'Do you bring the TV bracket?',
    'faq.a1': 'Prices do not include the bracket, and we do not sell mounts. We help you choose the right VESA-compatible fixed, tilting, or full-motion bracket for your TV and wall, then mount and level it securely.',
    'faq.q2': 'Can you hide the cables, and how much does it cost?',
    'faq.a2': 'Yes. A surface raceway is $40 per run, routing inside drywall bays is $70 per run, and a complete in-wall cable kit with installation is $250 per kit.',
    'faq.q3': 'How long does installation take?',
    'faq.a3': 'TVs up to 55 inches usually take 45 to 75 minutes, and TVs over 55 inches take 60 to 90 minutes (two-TV packages range from 90 to 150 minutes depending on cable concealment and surfaces).',
    'faq.q4': 'What if my wall is brick, concrete, tile, stone or metal?',
    'faq.a4': 'Drywall has no extra charge ($0). Hard surfaces — brick, stone, tile, concrete, or metal — start at $25 extra to cover heavy masonry drilling and specialized anchors.',
    'faq.q5': 'Can you mount over a fireplace or handle Samsung Frame / MantelMounts?',
    'faq.a5': 'Yes. Fireplace mounting starts from $25 extra including heat-clearance and wire-path checks. Samsung Frame TVs and pull-down MantelMounts are quoted individually before any work starts.',
    'faq.q6': 'What languages does your crew speak?',
    'faq.a6': 'We speak English, Español, and Português — making communication simple with homeowners, property managers, and condo front desks across Miami-Dade and Broward.',
    'faq.q7': 'Is there a workmanship warranty, and do you offer same-day slots?',
    'faq.a7': 'Yes — every installation includes a workmanship warranty, level calibration, and cleanup. Same-day and next-day appointments are available when schedule capacity allows.',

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

    'footer.about': 'TV wall mounting, cable concealment (surface raceway & in-wall routing), fireplace setups, soundbars, PS5 mounts, and home installations across Miami-Dade & Broward.',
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
    'hero.lead': 'Fijación en vigas reales, concreto, ladrillo, piedra o mármol — sin atajos en drywall. Ocultado limpio de cables, manejo por dos personas en pantallas grandes y tarifas claras en Miami.',
    'hero.priceNote': 'Desde $110 por TV en montaje estándar · Paquetes de 2 TVs desde $199',
    'hero.ctaEstimate': 'Cotizar y Reservar',
    'hero.ctaWhatsapp': 'WhatsApp Ahora',
    'hero.insetTitle': 'Trabajos Reales en Miami',
    'hero.insetAction': 'Ver +300 trabajos en @yhchandymaxsolutions →',

    'trust.llcTitle': 'Empresa Activa en Florida',
    'trust.igTitle': 'Portafolio Real',
    'trust.igSub': 'Trabajos reales en @yhchandymaxsolutions',
    'trust.handlingTitle': '2 Personas (>55")',
    'trust.handlingSub': 'Manejo entre dos técnicos para TV grandes',
    'trust.langsTitle': 'Equipo EN · ES · PT',
    'trust.langsSub': 'Atención en Español, English y Português',

    'services.kicker': 'QUÉ INSTALAMOS',
    'services.title': 'Una pared limpia. Cero improvisación.',
    'services.sub': 'Equipados para casas y condominios del sur de Florida — drywall con vigas, ladrillo, piedra, cerámica, concreto, metal y paredes sobre chimenea.',
    'services.c1.tag': 'Desde $110',
    'services.c1.title': 'Montaje de TV (32"–85"+)',
    'services.c1.desc': 'Hasta 55" desde $110 (drywall sin cargo extra) o más de 55" desde $150 con manejo para pantallas grandes y calibración a nivel.',
    'services.c2.tag': 'Desde $40',
    'services.c2.title': 'Ocultado de Cables',
    'services.c2.desc': 'Canaleta exterior ($40/tramo), paso interno dentro de drywall ($70/tramo) o kit eléctrico empotrado completo ($250/kit).',
    'services.c3.tag': '+$25 extra',
    'services.c3.title': 'Chimeneas y Superficies Duras',
    'services.c3.desc': 'Revisión térmica sobre chimenea ($25+ extra) y anclaje para ladrillo, piedra, porcelanato, concreto o metal ($25+ extra).',
    'services.c4.tag': 'Cotización',
    'services.c4.title': 'Samsung Frame y MantelMount',
    'services.c4.desc': 'Alineación al ras de Samsung Frame con One Connect Box, Modo Arte y soportes abatibles MantelMount cotizados por separado.',
    'services.c5.tag': 'Misma Visita',
    'services.c5.title': 'Soundbars, PS5 y Luces LED',
    'services.c5.desc': 'Barras de sonido centradas, montaje vertical de PS5 en pared e iluminación LED trasera añadidos en la misma cita.',
    'services.c6.tag': 'Asesoría VESA',
    'services.c6.title': 'Guía de Soporte y Seguridad',
    'services.c6.desc': 'Los precios no incluyen la base. Te ayudamos a elegir el soporte fijo, inclinable o full-motion correcto para tu TV y pared.',

    'pricing.kicker': 'TARIFAS CLARAS',
    'pricing.title': 'Elige el tamaño de tu TV o paquete de 2 TVs y cotiza al instante.',
    'pricing.sub': 'Toca cualquier opción o paquete abajo para cargarlo directo en el cotizador interactivo.',
    'pricing.fromLabel': 'Desde',
    'pricing.perTv': 'por TV',
    'pricing.t1.title': 'TV hasta 55 pulgadas',
    'pricing.t1.cap': 'De 45 a 75 min aprox. · Base no incluida',
    'pricing.t1.f1': 'Montaje a nivel y fijación en vigas',
    'pricing.t1.f2': 'Prueba de seguridad y limpieza final',
    'pricing.t1.f3': 'Drywall sin costo adicional',
    'pricing.selectBtn': 'Elegir en Cotizador',
    'pricing.mostBooked': 'Más Pedido',
    'pricing.t2.title': 'TV mayor a 55 pulgadas',
    'pricing.t2.cap': 'De 60 a 90 min aprox. · Base no incluida',
    'pricing.t2.f1': 'Manejo de dos personas para pantallas grandes',
    'pricing.t2.f2': 'Anclaje preciso y nivelado en vigas',
    'pricing.t2.f3': 'Drywall sin costo adicional',
    'pricing.t3.title': 'Frame TV y MantelMount',
    'pricing.t3.cap': 'Montajes especiales cotizados aparte',
    'pricing.customWord': 'Cotizar Aparte',
    'pricing.t3.f1': 'Samsung Frame al ras y ajuste Modo Arte',
    'pricing.t3.f2': 'Ruta oculta de caja One Connect',
    'pricing.t3.f3': 'Calibración de brazo abatible MantelMount',
    'pricing.loadPkg199': 'Elegir Paquete $199',
    'pricing.loadPkg230': 'Elegir Paquete $230',
    'pricing.loadPkg260': 'Elegir Paquete $260',

    'bundles.badge': 'Paquetes de 2 TVs · Misma Visita y Dirección',
    'bundles.title': 'Paquetes Multi-TV (Solo Drywall · No Sobre Chimenea)',
    'bundles.sub': 'Tiempo estimado 90 a 150 min. Bases no incluidas. El monto final depende del muro y soporte.',
    'bundles.b1.title': '2 TVs hasta 55" máx. c/u',
    'bundles.b1.desc': 'Misma visita y dirección · solo drywall · no sobre chimenea · aprox. 90–120 min',
    'bundles.b2.title': '1 TV ≤55" + 1 TV ≤70" máx.',
    'bundles.b2.desc': 'Misma visita y dirección · solo drywall · no sobre chimenea · combinación de espacios',
    'bundles.b3.title': '2 TVs hasta 70" máx. c/u',
    'bundles.b3.desc': 'Misma visita y dirección · solo drywall · no sobre chimenea · incluye manejo entre dos',

    'rates.wallTitle': 'Superficies de Pared y Chimenea',
    'rates.w1': 'Drywall estándar (vigas de madera o metal)',
    'rates.free': 'Sin cargo extra',
    'rates.w2': 'Sobre chimenea (revisión térmica y cables)',
    'rates.w3': 'Pared de ladrillo, piedra, cerámica, concreto o metal',
    'rates.addonsTitle': 'Adicionales de Ocultado de Cables',
    'rates.a1': 'Canaleta exterior estética (surface raceway)',
    'rates.a2': 'Paso interno de cables en pared (solo drywall)',
    'rates.a3': 'Kit empotrado interno con instalación',

    'disclosure.title': 'Tarifas Base Claras · Soporte No Incluido',
    'disclosure.text': 'Los precios mostrados son tarifas iniciales — el costo final depende de la dificultad, el tipo de pared y el soporte a instalar. Confirmamos tu monto exacto antes de comenzar.',
    'disclosure.accTitle': 'Información importante antes de reservar +',
    'disclosure.accBody': 'Los brazos abatibles MantelMount y los televisores Samsung Frame se cotizan por separado. No vendemos soportes, pero te guiamos para comprar la base VESA ideal para tu televisor y pared. Incluye calibración con nivel y limpieza.',

    'quote.kicker': 'COTIZADOR RÁPIDO',
    'quote.title': 'Obtén tu estimado en un minuto.',
    'quote.sub': 'Selecciona tamaño de pantalla o paquete, material de pared y manejo de cables — envía el resumen por WhatsApp o SMS.',
    'quote.s1': 'Elige Tamaño de TV o Paquete de 2 TVs',
    'quote.s2': 'Material de la Pared',
    'quote.s3': 'Manejo de Cables',
    'quote.s4': 'Chimenea y Opciones Extra',
    'quote.s5': 'Tus Datos y Horario',

    'est.quoteWord': 'Cotizar',
    'est.b.tv55': 'TV hasta 55 pulgadas',
    'est.b.tvOver55': 'TV mayor a 55 pulgadas (Manejo 2 personas)',
    'est.b.p199': '2 TVs hasta 55" máx. c/u (drywall)',
    'est.b.p230': '1 TV ≤55" + 1 TV ≤70" (drywall)',
    'est.b.p260': '2 TVs hasta 70" máx. c/u (drywall)',
    'est.b.custom': 'Samsung Frame TV / Brazo MantelMount',
    'est.pkgCondWarn': 'Aviso: Los paquetes de 2 TVs ($199/$230/$260) aplican solo a paredes de drywall sin chimenea; muros duros o chimenea ajustan el presupuesto final.',

    'est.w.drywall': 'Drywall (Sin cargo extra)',
    'est.w.hardwall': 'Ladrillo, Piedra, Cerámica, Concreto o Metal',
    'est.w.hintHardwall': 'Nota: El paso interno en drywall ($70) y el kit empotrado ($250) requieren drywall hueco; en muro sólido puedes usar canaleta exterior ($40/tramo).',

    'est.c.none': 'Ninguno (Amarres ordenados estándar)',
    'est.c.raceway': 'Canaleta exterior (por tramo)',
    'est.c.inwallDrywall': 'Cables dentro de pared (solo drywall)',
    'est.c.inwallKit': 'Kit empotrado con instalación (por kit)',

    'est.ad.fireplace': 'Montar sobre chimenea (revisión térmica)',
    'est.ad.bracketAdvice': 'Necesito ayuda eligiendo soporte TV',
    'est.ad.freeNote': 'Incluido ($0)',
    'est.ad.soundbar': 'Agregar instalación de Soundbar',
    'est.ad.ps5Led': 'Agregar PS5 en pared o luces LED',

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

    'work.kicker': 'PORTAFOLIO EN MIAMI',
    'work.title': 'Líneas limpias, bases a nivel y cero cables sueltos.',
    'work.sub': 'Trabajos reales publicados en @yhchandymaxsolutions junto a montajes de precisión. Haz clic para ampliar cualquier foto.',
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
    'work.g2.title': 'TV + Soundbar + LED Rojo',
    'work.g2.sub': 'Cables ocultos en drywall sobre tomas',
    'work.g3.title': 'Drywall Sin Cables + Luz LED Azul',
    'work.g3.sub': 'Fijación sólida sobre vigas estructurales',
    'work.g4.title': 'Condominio en Altura en Miami',
    'work.g4.sub': 'Anclaje preciso en pared de concreto',
    'work.g5.title': 'TV + PS5 y Soundbar en Pared',
    'work.g5.sub': 'Espacio térmico libre y HDMI oculto',
    'work.g6.title': 'Nivelación, Anclajes y Kits de Cable',
    'work.g6.sub': 'Herramientas para drywall, ladrillo y concreto',

    'process.kicker': 'CÓMO FUNCIONA',
    'process.title': 'Cuatro pasos claros de la cotización a tu pared lista.',
    'process.sub': 'Hasta 55" toma de 45 a 75 min; pantallas más grandes 60–90 min con limpieza incluida.',
    'process.s1.t': 'Elige Tamaño y Pared',
    'process.s1.d': 'Escoge TV hasta 55", más de 55" o paquete de 2 TVs, junto al tipo de muro y ocultado de cables.',
    'process.s2.t': 'Confirmamos Base y Horario',
    'process.s2.d': 'Confirmamos tarifa inicial, verificamos compatibilidad VESA de tu soporte y apartamos tu turno.',
    'process.s3.t': 'Nivel, Anclaje y Cables',
    'process.s3.d': 'Fijación real sobre vigas o concreto, canaleta u ocultado interno y aspirado limpio.',
    'process.s4.t': 'Revisión y Garantía',
    'process.s4.d': 'Verificas nivel láser, inclinación y acabado final respaldados por garantía de instalación.',

    'handyman.kicker': 'INSTALACIONES DEL HOGAR',
    'handyman.title': 'Agrega otros montajes en casa en la misma visita.',
    'handyman.sub': '¿Ya agendas tu TV? Añade cualquiera de estas tareas a tus notas sin pagar doble viaje.',
    'handyman.h1.t': 'Repisas Flotantes y Carpintería',
    'handyman.h1.d': 'Instalación nivelada de repisas multimedia, gabinetes de pared y detalles bajo tu televisor.',
    'handyman.h2.t': 'Espejos, Cuadros y Cortinas',
    'handyman.h2.d': 'Espejos pesados, galerías de marcos, persianas y cortineros perforados con nivel láser.',
    'handyman.h3.t': 'Muebles y Pantallas Comerciales',
    'handyman.h3.d': 'Armado de consolas, escritorios y montaje comercial para oficinas y salas de reuniones.',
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
    'faq.title': 'Preguntas frecuentes antes de agendar.',
    'faq.sub': 'Respuestas directas sobre soportes, ocultado de cables, paredes duras y garantía.',
    'faq.q1': '¿Ustedes traen el soporte o bracket del televisor?',
    'faq.a1': 'Los precios no incluyen la base ni vendemos soportes. Te ayudamos a elegir el soporte fijo, inclinable o articulado VESA ideal para tu TV y muro, e instalamos el que adquieras.',
    'faq.q2': '¿Ocultan los cables y cuánto cuesta?',
    'faq.a2': 'Sí. Canaleta exterior estética vale $40 por tramo, paso interno en drywall vale $70 por tramo y el kit completo de cable oculto instalado vale $250 por kit.',
    'faq.q3': '¿Cuánto tarda una instalación?',
    'faq.a3': 'Pantallas hasta 55" suelen tomar de 45 a 75 minutos y mayores de 55" entre 60 y 90 minutos (paquetes de 2 TVs toman de 90 a 150 minutos).',
    'faq.q4': '¿Qué pasa si mi pared es de ladrillo, concreto, piedra, tile o metal?',
    'faq.a4': 'El drywall no tiene recargo ($0). Muros duros de ladrillo, piedra, cerámica, concreto o metal parten con $25 adicionales por brocas y taquetes de mampostería.',
    'faq.q5': '¿Montan sobre chimenea o trabajan Samsung Frame y MantelMount?',
    'faq.a5': 'Sí. Sobre chimenea parte desde $25 extras verificando distancia térmica. Samsung Frame TV y brazos abatibles MantelMount se cotizan de forma personalizada.',
    'faq.q6': '¿En qué idiomas atiende el equipo?',
    'faq.a6': 'Hablamos Español, English y Português para coordinar fácilmente en casas, apartamentos y recepciones de Miami-Dade y Broward.',
    'faq.q7': '¿Tienen garantía y citas para el mismo día?',
    'faq.a7': 'Sí — cada trabajo cuenta con garantía de mano de obra, calibración láser y limpieza, con turnos el mismo día o día siguiente según agenda.',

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

    'footer.about': 'Montaje de TV, ocultado de cables (canaleta y paso en drywall), instalaciones sobre chimenea, soundbars, PS5 y trabajos del hogar en Miami-Dade y Broward.',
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
    'hero.lead': 'Fixação em vigas reais, concreto, tijolo, pedra ou mármore — sem improvisos em drywall. Passagem limpa de cabos, equipe dupla em telas grandes e valores transparentes em Miami.',
    'hero.priceNote': 'A partir de $110 por TV padrão · Pacotes de 2 TVs a partir de $199',
    'hero.ctaEstimate': 'Simular e Agendar',
    'hero.ctaWhatsapp': 'WhatsApp Agora',
    'hero.insetTitle': 'Trabalhos Reais em Miami',
    'hero.insetAction': 'Ver +300 projetos no @yhchandymaxsolutions →',

    'trust.llcTitle': 'Empresa Ativa na Flórida',
    'trust.igTitle': 'Portfólio Real',
    'trust.igSub': 'Serviços reais no @yhchandymaxsolutions',
    'trust.handlingTitle': '2 Técnicos (>55")',
    'trust.handlingSub': 'Manuseio seguro para telas grandes',
    'trust.langsTitle': 'Equipe EN · ES · PT',
    'trust.langsSub': 'Atendimento em Português, English e Español',

    'services.kicker': 'O QUE INSTALAMOS',
    'services.title': 'Parede impecável. Zero improvisos.',
    'services.sub': 'Preparados para casas e condomínios no sul da Flórida — drywall, tijolo, pedra, porcelanato, concreto, metal e paredes com lareira.',
    'services.c1.tag': 'Desde $110',
    'services.c1.title': 'Montagem de TV (32"–85"+)',
    'services.c1.desc': 'Até 55" a partir de $110 (drywall sem taxa extra) ou acima de 55" desde $150 com manuseio duplo e nivelamento a laser.',
    'services.c2.tag': 'Desde $40',
    'services.c2.title': 'Ocultamento de Cabos',
    'services.c2.desc': 'Canaleta discreta ($40/trecho), passagem interna em drywall ($70/trecho) ou kit elétrico embutido completo ($250/kit).',
    'services.c3.tag': '+$25 extra',
    'services.c3.title': 'Lareiras e Paredes Maciças',
    'services.c3.desc': 'Altura segura sobre lareira ($25+ extra) e buchas pesadas para tijolo, pedra, porcelanato, concreto ou metal ($25+ extra).',
    'services.c4.tag': 'Sob Consulta',
    'services.c4.title': 'Samsung Frame e MantelMount',
    'services.c4.desc': 'Montagem rente da Samsung Frame com One Connect Box, Modo Arte e suportes retráteis MantelMount orçados separadamente.',
    'services.c5.tag': 'Mesma Visita',
    'services.c5.title': 'Soundbars, PS5 e Fitas LED',
    'services.c5.desc': 'Soundbars alinhadas, PS5 montado na parede e iluminação LED traseira colorida instalados na mesma visita.',
    'services.c6.tag': 'Guia VESA',
    'services.c6.title': 'Orientação de Suporte',
    'services.c6.desc': 'Valores não incluem o suporte. Ajudamos a escolher o suporte fixo, inclinável ou articulado VESA correto para sua TV e parede.',

    'pricing.kicker': 'PREÇOS DIRETOS',
    'pricing.title': 'Escolha o tamanho da TV ou pacote para 2 TVs em segundos.',
    'pricing.sub': 'Toque em qualquer serviço ou pacote abaixo para preencher a calculadora ao vivo.',
    'pricing.fromLabel': 'Desde',
    'pricing.perTv': 'por TV',
    'pricing.t1.title': 'TV até 55 polegadas',
    'pricing.t1.cap': '45 a 75 min · Suporte não incluído',
    'pricing.t1.f1': 'Nivelamento a laser e fixação em vigas',
    'pricing.t1.f2': 'Trava de segurança e limpeza do local',
    'pricing.t1.f3': 'Instalação em drywall sem taxa extra',
    'pricing.selectBtn': 'Selecionar na Calculadora',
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
    'bundles.sub': 'Visita típica de 90 a 150 min. Suportes não incluídos. Valor exato depende da parede e suporte.',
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
    'rates.a1': 'Canaleta externa aparente (surface raceway)',
    'rates.a2': 'Passagem interna de cabos (só drywall)',
    'rates.a3': 'Kit embutido completo com instalação',

    'disclosure.title': 'Valores Iniciais Claros · Suporte Não Incluído',
    'disclosure.text': 'Os valores mostrados são iniciais — o preço final depende da complexidade, tipo de parede e suporte instalado. Confirmamos tudo antes de iniciar.',
    'disclosure.accTitle': 'Saiba antes de agendar +',
    'disclosure.accBody': 'Suportes retráteis MantelMount e Samsung Frame TV são orçados separadamente. Não vendemos suportes, mas orientamos na escolha do modelo VESA certo. Toda visita inclui nivelamento, fixação segura e limpeza.',

    'quote.kicker': 'ORÇAMENTO RÁPIDO',
    'quote.title': 'Simule o valor do seu serviço em um minuto.',
    'quote.sub': 'Escolha o tamanho da TV ou pacote, material da parede e acabamento dos cabos — envie direto por WhatsApp ou SMS.',
    'quote.s1': 'Escolha Tamanho da TV ou Pacote de 2 TVs',
    'quote.s2': 'Material da Parede',
    'quote.s3': 'Ocultamento de Cabos',
    'quote.s4': 'Lareira e Extras',
    'quote.s5': 'Seus Dados e Horário',

    'est.quoteWord': 'Orçar',
    'est.b.tv55': 'TV até 55 polegadas',
    'est.b.tvOver55': 'TV acima de 55 polegadas (2 técnicos)',
    'est.b.p199': '2 TVs até 55" máx. cada (drywall)',
    'est.b.p230': '1 TV ≤55" + 1 TV ≤70" (drywall)',
    'est.b.p260': '2 TVs até 70" máx. cada (drywall)',
    'est.b.custom': 'Samsung Frame TV / Braço MantelMount',
    'est.pkgCondWarn': 'Obs.: Os pacotes de 2 TVs ($199/$230/$260) valem apenas para drywall sem lareira; paredes duras ou lareira ajustam o valor final.',

    'est.w.drywall': 'Drywall (Sem taxa extra)',
    'est.w.hardwall': 'Tijolo, Pedra, Cerâmica, Concreto ou Metal',
    'est.w.hintHardwall': 'Obs.: Cabos internos ($70) e kit embutido ($250) exigem drywall oco; em alvenaria ou concreto oferecemos canaleta externa ($40/trecho).',

    'est.c.none': 'Nenhum (Organização padrão)',
    'est.c.raceway': 'Canaleta externa (por trecho)',
    'est.c.inwallDrywall': 'Passagem interna na parede (só drywall)',
    'est.c.inwallKit': 'Kit embutido instalado (por kit)',

    'est.ad.fireplace': 'Instalar sobre lareira',
    'est.ad.bracketAdvice': 'Preciso de ajuda para escolher o suporte',
    'est.ad.freeNote': 'Incluído ($0)',
    'est.ad.soundbar': 'Incluir montagem de Soundbar',
    'est.ad.ps5Led': 'Incluir PS5 na parede ou fitas LED',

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
    'work.g6.title': 'Nivelamento, Buchas e Kits de Cabo',
    'work.g6.sub': 'Ferramentas para drywall, tijolo e concreto',

    'process.kicker': 'COMO FUNCIONA',
    'process.title': 'Quatro passos do cálculo à parede pronta.',
    'process.sub': 'Até 55" leva 45–75 min; TVs maiores 60–90 min com limpeza incluída.',
    'process.s1.t': 'Escolha Tamanho e Parede',
    'process.s1.d': 'Selecione até 55", acima de 55" ou pacote 2 TVs, além do tipo de parede e acabamento de cabos.',
    'process.s2.t': 'Confirme Suporte e Horário',
    'process.s2.d': 'Confirmamos seu valor inicial, conferimos o padrão VESA e agendamos o melhor horário.',
    'process.s3.t': 'Nível, Fixação e Cabos',
    'process.s3.d': 'Fixação firme em vigas ou alvenaria — canaleta ou embutimento com limpeza completa.',
    'process.s4.t': 'Vistoria e Garantia',
    'process.s4.d': 'Confira nível a laser, inclinação e passagem limpa de cabos com garantia de serviço.',

    'handyman.kicker': 'INSTALAÇÕES NO LAR',
    'handyman.title': 'Aproveite a visita para outros serviços de parede.',
    'handyman.sub': 'Já vai montar sua TV? Toque abaixo para incluir outras tarefas sem taxa extra de deslocamento.',
    'handyman.h1.t': 'Prateleiras e Marcenaria',
    'handyman.h1.d': 'Prateleiras flutuantes niveladas, nichos e gabinetes alinhados abaixo da tela.',
    'handyman.h2.t': 'Espelhos, Quadros e Cortinas',
    'handyman.h2.d': 'Espelhos pesados, quadros, persianas e varões instalados com nível a laser.',
    'handyman.h3.t': 'Móveis e Telas Comerciais',
    'handyman.h3.d': 'Racks, escrivaninhas e telas comerciais para escritórios e salas de reunião.',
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
    'faq.title': 'Dúvidas comuns antes da visita.',
    'faq.sub': 'Respostas diretas sobre suportes, ocultamento de cabos, concreto e garantia.',
    'faq.q1': 'Vocês levam o suporte de parede da TV?',
    'faq.a1': 'Os valores não incluem suporte e não vendemos suportes. Orientamos na compra do suporte VESA fixo, inclinável ou articulado ideal e realizamos a montagem completa.',
    'faq.q2': 'Vocês escondem os cabos e quanto custa?',
    'faq.a2': 'Sim. Canaleta externa custa $40 por trecho, passagem interna em drywall custa $70 por trecho e o kit completo embutido instalado custa $250 por kit.',
    'faq.q3': 'Quanto tempo demora a instalação?',
    'faq.a3': 'TVs até 55" levam 45 a 75 minutos e acima de 55" levam 60 a 90 minutos (pacotes de 2 TVs levam de 90 a 150 minutos).',
    'faq.q4': 'E se a parede for de tijolo, concreto, cerâmica, pedra ou metal?',
    'faq.a4': 'Drywall não tem taxa extra ($0). Paredes maciças começam com acréscimo de $25 para perfuração técnica e buchas especiais.',
    'faq.q5': 'Instalam sobre lareira ou trabalham Samsung Frame e MantelMount?',
    'faq.a5': 'Sim. Instalação sobre lareira começa com +$25 com checagem térmica. Samsung Frame e suportes retráteis MantelMount recebem orçamento sob medida.',
    'faq.q6': 'Em quais idiomas a equipe atende?',
    'faq.a6': 'Atendemos fluentemente em Português, Español e English em toda a região de Miami-Dade e Broward.',
    'faq.q7': 'Há garantia de serviço e atendimento no mesmo dia?',
    'faq.a7': 'Sim — toda instalação tem garantia de mão de obra, calibração a laser e limpeza, com encaixe no mesmo dia conforme agenda.',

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

    'footer.about': 'Montagem de TV na parede, acabamento de cabos (canaleta e embutimento em drywall), lareiras, soundbars, PS5 e instalações no lar em Miami-Dade e Broward.',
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
        'YHC HANDYMAX SOLUTIONS LLC (Florida Document #L24000195734) provides clear starting rates confirmed by our team prior to drilling or mounting.',
        'All installations include laser-level alignment, structural stud or masonry anchoring, safety-lock verification, basic cleanup, and a workmanship warranty.',
        'Two-TV value packages ($199 / $230 / $260) apply to same-visit, same-address standard drywall setups not over a fireplace; brackets are excluded unless purchased separately by the client.'
      ]
    },
    privacy: {
      title: 'Privacy Notice',
      paragraphs: [
        'Information you type in our estimator is processed locally in your browser purely to build your SMS, WhatsApp, or copied quote.',
        'We do not run third-party advertising trackers or store credit card details on this site.'
      ]
    },
    safety: {
      title: 'Wall & Safety Guidelines',
      paragraphs: [
        'Oversized TVs over 55 inches receive two-person handling for safe lifting onto the bracket.',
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
      title: 'Aviso de Privacidad',
      paragraphs: [
        'Los datos que ingresas en la calculadora se procesan localmente en tu navegador únicamente para generar tu resumen de WhatsApp, SMS o copia.',
        'No almacenamos tarjetas ni compartimos datos personales con terceros.'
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
        'Não armazenamos dados de pagamento nem utilizamos rastreadores de terceiros.'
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
  wall: 'drywall',
  cable: 'none',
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
  const wallMeta = WALLS[state.wall];
  const pkgWarn = document.getElementById('pkgConditionHint');
  const wallHint = document.getElementById('wallSurfaceHint');

  // Lock drywall-only cable routing on hard masonry walls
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
      ps5_led: 'est.ad.ps5Led'
    }
  };
}

function renderEstimate() {
  enforceEstimatorRules();

  const keys = getSelectedLabelMap();
  const baseMeta = BASES[state.base];
  const wallPrice = WALLS[state.wall].price;
  const cablePrice = CABLES[state.cable].price;

  let pricedSubtotal = (baseMeta.price || 0) + wallPrice + cablePrice;
  let hasQuoteExtras = baseMeta.isCustom;
  const lines = [];

  lines.push({
    label: t(keys.baseKey),
    val: baseMeta.isCustom ? t('est.quoteWord') : `${t('ticket.fromPrefix')} $${baseMeta.price}`
  });

  if (wallPrice > 0) {
    lines.push({ label: `${t('ticket.wallLabel')}: ${t(keys.wallKey)}`, val: `+$${wallPrice}` });
  } else {
    lines.push({ label: `${t('ticket.wallLabel')}: ${t(keys.wallKey)}`, val: '$0' });
  }

  if (cablePrice > 0) {
    lines.push({ label: `${t('ticket.cableLabel')}: ${t(keys.cableKey)}`, val: `+$${cablePrice}` });
  } else {
    lines.push({ label: `${t('ticket.cableLabel')}: ${t(keys.cableKey)}`, val: '$0' });
  }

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

  const mqDesktop = window.matchMedia('(min-width: 1081px)');
  mqDesktop.addEventListener('change', (e) => {
    if (e.matches) setDrawer(false);
  });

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
