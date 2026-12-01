// All clinic content lives here so it can be edited without touching templates.
// Wording for treatments, offers and reviews is taken from the clinic's own posters.
// Image paths are relative to /public/img/.
module.exports = {
  name: 'Ain Aesthetics & Medical Center',
  shortName: 'Ain Aesthetics',
  tagline: 'Skin · Hair · Wellness',
  // SITE_URL wins (set it once a custom domain is live); on Vercel fall back to the production domain.
  url: process.env.SITE_URL
    || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    || 'http://localhost:3000',

  // Google Search Console "HTML tag" verification code (just the content="..." value).
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION || '',

  phones: ['0310-6563444', '0322-6294982'],
  whatsapp: '923106563444',
  instagram: 'ainaestheticofficial',
  address: {
    // Confirmed by the client on 2026-12-01.
    lines: [
      'Y Block, 20th Plaza',
      'Near 5th Generation Sport Complex',
      'DHA Phase 8, Lahore, 54000',
    ],
    full: 'Y Block, 20th Plaza, near 5th Generation Sport Complex, DHA Phase 8, Lahore, 54000',
    street: 'Y Block, 20th Plaza, near 5th Generation Sport Complex, DHA Phase 8',
    city: 'Lahore',
    postalCode: '54000',
    short: 'DHA Lahore',
    mapQuery: 'Y Block 20th Plaza DHA Phase 8 Lahore 54000',
  },

  // ---------------------------------------------------------------- Doctors
  // Name and title only, as sent by the clinic. The doctor whose `position` starts with
  // "Founder" is named in the home hero. Doctors without a `photo` show initials.
  doctors: [
    { slug: 'dr-ghulam-sughra', name: 'Dr. Ghulam Sughra', position: 'Founder & Chairperson, Ain Aesthetics & Medical Center', photo: 'doctors/ghulam-sughra.jpg' },
    { slug: 'dr-asim-farooq-virk', name: 'Dr. Asim Farooq Virk', position: 'Co-Chairman, Ain Aesthetics & Medical Center', photo: 'doctors/asim.jpg' },
    { slug: 'dr-sadaf-khan', name: 'Dr. Sadaf Khan', position: 'Consultant Dermatologist', photo: 'doctors/sadaf-khan.jpg' },
    { slug: 'dr-aneela-iqbal', name: 'Dr. Aneela Iqbal', position: 'Clinical Dermatologist', photo: 'doctors/aneela-iqbal.jpg' },
    { slug: 'dr-hamid-elahi-dar', name: 'Dr. Hamid Elahi Dar', position: 'Medical Officer', photo: 'doctors/hamid-elahi-dar.jpg' },
    { slug: 'dr-nabeel-hussain', name: 'Dr. Nabeel Hussain', position: 'Medical Officer', photo: 'doctors/nabeel-hussain.jpg' },
  ],

  // ------------------------------------------------------------- Treatments
  // `description` paragraphs show in the Description section of each treatment page;
  // `priceItems` are price-list item names shown under "<Treatment> Price in Lahore".
  // `icon` keys map to inline SVGs in views/partials/icon.ejs
  categories: [
    { slug: 'skin', title: 'Skin & Facials', icon: 'sparkle', blurb: 'Glow, clarity and texture: facials, peels and targeted skin treatments.' },
    { slug: 'anti-ageing', title: 'Anti-Ageing', icon: 'face', blurb: 'Soften lines, lift and tighten with doctor-performed treatments.' },
    { slug: 'hair', title: 'Hair Restoration', icon: 'hair', blurb: 'Reduce hair fall and support thicker, healthier-looking hair.' },
    { slug: 'laser', title: 'Laser Hair Removal', icon: 'sun', blurb: 'Smooth skin with long-lasting results, for face and body.' },
  ],

  // `offer` links to an id in `offers`; `results` lists ids in `results`;
  // `compare` links to a treatment shown in a "which is right for you" box.
  treatments: [
    {
      slug: 'hydrafacial',
      category: 'skin',
      title: 'HydraFacial',
      summary: 'Does your skin look dull and tired? A HydraFacial deeply cleanses and hydrates for an instant refresh.',
      description: [
        "HydraFacial is a medical-grade facial that cleanses, exfoliates, extracts and hydrates the skin in a single session. Using gentle vortex suction, it lifts dirt, oil and dead skin from the pores, then infuses the skin with hydrating serums. There is no downtime, so you can return to your day straight after the treatment.",
        "At Ain Aesthetics in Lahore, HydraFacial is a popular choice before weddings and events, and as a regular treatment for dull, dehydrated or congested skin. Your doctor assesses your skin first and adjusts the treatment to your skin type.",
      ],
      priceItems: ["HydraFacial", "Aqua Facial"],
      benefits: ['Deep hydration', 'Fresh, glowing skin', 'Clean & refined pores', 'Instant refresh'],
      bestFor: ['Dull, tired-looking skin', 'Dehydrated skin', 'Overall radiance and refresh'],
      poster: 'treatments/hydrafacial.jpg',
      compare: 'carbon-laser-facial',
    },
    {
      slug: 'carbon-laser-facial',
      category: 'skin',
      title: 'Carbon Laser Facial',
      summary: 'Keep your skin looking healthy and vibrant. The carbon laser facial deep-cleans pores and refines texture.',
      description: [
        "The carbon laser facial, often called the carbon peel or Hollywood peel, uses a thin layer of medical carbon lotion and a laser to deep-clean the pores. The carbon draws out oil and impurities, and the laser pulses lift it away, leaving the skin smoother and more even.",
        "It is well suited to oily skin, enlarged pores and dull or uneven texture. Carbon laser can also be used on the neck, underarms, elbows, feet and bikini area. At our Lahore clinic, a doctor checks your skin before the treatment and explains the aftercare.",
      ],
      priceItems: ["Face Carbon", "Neck Carbon", "Underarms Carbon", "Elbow Carbon", "Feet Carbon", "Bikini Carbon"],
      benefits: ['Detoxify', 'Rejuvenate', 'Protect'],
      bestFor: ['Oily skin', 'Enlarged pores', 'Improving skin texture'],
      poster: 'treatments/carbon-laser.jpg',
      compare: 'hydrafacial',
    },
    {
      slug: 'biorepeel',
      category: 'skin',
      title: 'BioRePeel',
      summary: 'Advanced skin rejuvenation with BioRePeel, a 35% TCA biostimulating, revitalising peel.',
      description: [
        "BioRePeel is a biostimulating peel based on 35% TCA combined with vitamins, amino acids and other active ingredients. Unlike traditional TCA peels, it works in the deeper layers of the skin with little visible peeling, so most people return to normal activities quickly.",
        "BioRePeel is used for dull or uneven skin, pigmentation, acne marks and early signs of ageing. At Ain Aesthetics in Lahore, your doctor decides whether BioRePeel suits your skin and how many sessions you are likely to need.",
      ],
      priceItems: ["BioRePeel"],
      benefits: ['Glow', 'Smoother texture', 'Reduced pigmentation', 'Faded acne marks'],
      bestFor: ['Dull or uneven skin', 'Pigmentation', 'Acne marks'],
      poster: 'treatments/biorepeel.jpg',
    },
    {
      slug: 'acne-scar-treatment',
      category: 'skin',
      title: 'Acne & Acne Scars',
      summary: 'Treat breakouts and smooth pitted scarring with a staged, doctor-led plan.',
      description: [
        "Acne and acne scar treatment at Ain Aesthetics is a staged, doctor-led plan. Active acne is controlled first, then scars are treated with procedures matched to the scar type, such as ice-pick, boxcar or rolling scars. Options include chemical peels, TCA Cross, microneedling and RF microneedling.",
        "Because every case is different, your doctor examines your skin, explains which scars respond to which treatment and sets realistic expectations before you start. Most acne scar plans in Lahore need several sessions spaced a few weeks apart.",
      ],
      priceItems: ["Chemical Peel", "TCA Cross", "Microneedling (Face)", "RF Microneedling"],
      benefits: ['Reduces acne scars', 'Improves skin texture', 'Clearer, smoother skin', 'Healthy, natural results'],
      bestFor: ['Acne scars', 'Uneven texture', 'Dull skin'],
      poster: 'posters/dr-asim-scar-types.jpg',
      results: ['acne2', 'acne', 'skin'],
    },
    {
      slug: 'melasma-pigmentation',
      category: 'skin',
      title: 'Melasma & Pigmentation',
      summary: 'Fade melasma, dark spots and uneven tone for clearer, brighter, healthier skin.',
      description: [
        "Melasma and pigmentation treatment targets dark patches, sun spots and uneven skin tone. Depending on your skin, your doctor may combine medical-grade peels such as glycolic or mandelic peels, photo facials and a home skincare routine with daily sun protection.",
        "Melasma is common in Pakistan's strong sun and often returns without proper care, so treatment focuses on both fading the pigment and keeping it under control. At our Lahore clinic, the plan is set after a skin assessment.",
      ],
      priceItems: ["Chemical Peel", "Glycolic Peel", "Mandelic Peel", "Photo Facial"],
      benefits: ['Clearer skin', 'Brighter tone', 'Healthier-looking skin'],
      bestFor: ['Melasma', 'Dark spots', 'Uneven skin tone'],
      poster: 'posters/melasma-results.jpg',
      results: ['melasma'],
    },
    {
      slug: 'botox',
      category: 'anti-ageing',
      title: 'Botox',
      summary: 'It’s time to reverse the signs of ageing. Botox softens expression lines for a refreshed, natural look.',
      description: [
        "Botox is a quick injectable treatment that relaxes the muscles that cause expression lines. It is most often used for forehead lines, frown lines between the eyebrows and crow's feet around the eyes. The treatment takes minutes and results usually appear within a few days.",
        "At Ain Aesthetics in Lahore, Botox is given by our doctors, who aim for a refreshed, natural look rather than a frozen one. Baby Botox, a lighter dose for subtle results, and eyebrow Botox for a gentle brow lift are also available.",
      ],
      priceItems: ["Botox", "Baby Botox", "Eyebrow Botox"],
      benefits: ['Softens fine lines', 'Smooths forehead & frown lines', 'Natural-looking results'],
      bestFor: ['Forehead lines', 'Frown lines', 'Early signs of ageing'],
      poster: 'posters/dr-asim-botox.jpg',
      results: ['botox'],
    },
    {
      slug: 'botox-rf-microneedling',
      category: 'anti-ageing',
      title: 'Botox + RF Microneedling',
      summary: 'A combined treatment to lift, tighten and rejuvenate, smoothing lines while improving firmness and texture.',
      description: [
        "Botox + RF microneedling combines two treatments in one plan. Botox softens expression lines, while RF microneedling uses fine needles and radiofrequency energy to stimulate collagen, tightening the skin and improving texture.",
        "The combination suits fine lines and wrinkles, mild skin laxity and uneven texture. At our Lahore clinic, your doctor plans the timing and number of sessions after assessing your skin.",
      ],
      priceItems: ["Botox", "RF Microneedling"],
      benefits: ['Lift', 'Tighten', 'Rejuvenate'],
      bestFor: ['Fine lines & wrinkles', 'Skin laxity', 'Uneven texture'],
      poster: 'treatments/botox-rf.jpg',
      offer: 'botox-rf',
    },
    {
      slug: 'exosomes',
      category: 'anti-ageing',
      title: 'Exosome Therapy (Exovex)',
      summary: 'Exovex 12 Billion exosomes to restore, rejuvenate and regenerate skin and hair.',
      description: [
        "Exosome therapy uses exosomes, tiny messengers that cells use to communicate, to support skin repair and rejuvenation. Exovex delivers 12 billion exosomes and is used to restore tired, ageing skin and to support hair health.",
        "Exosomes are often combined with microneedling so they reach deeper into the skin. At Ain Aesthetics in Lahore, your doctor recommends exosome therapy as part of a plan for your skin or hair concern.",
      ],
      priceItems: ["Face Exosomes (Korean)"],
      benefits: ['Healthier skin', 'Stronger hair', 'Cellular repair', 'Natural glow'],
      bestFor: ['Tired, ageing skin', 'Skin repair', 'Thinning hair'],
      poster: 'treatments/exosomes.jpg',
    },
    {
      slug: 'face-prp',
      category: 'anti-ageing',
      title: 'Face PRP',
      summary: 'Platelet-rich plasma from your own blood to revitalise skin with natural, gradual results.',
      description: [
        "Face PRP (platelet-rich plasma) uses a small sample of your own blood. It is processed to concentrate the platelets and growth factors, then applied to or injected into the skin to support natural renewal. Because it comes from your own body, it is a natural approach to rejuvenation.",
        "Face PRP is used for dull skin, texture concerns and early signs of ageing, and results build gradually over several sessions. At our Lahore clinic, PRGF, a related growth-factor treatment, is also available.",
      ],
      priceItems: ["Face PRP", "PRGF"],
      benefits: ['Revitalised skin', 'Natural glow', 'Uses your own plasma'],
      bestFor: ['Dull skin', 'Texture concerns', 'Natural rejuvenation'],
      poster: 'treatments/prp.jpg',
      offer: 'prp',
    },
    {
      slug: 'hair-prp',
      category: 'hair',
      title: 'Hair PRP',
      summary: 'Regrow, strengthen, restore. PRP for hair targets thinning and hair fall at the root.',
      description: [
        "Hair PRP uses platelet-rich plasma from your own blood, injected into the scalp to support the hair follicles. It is one of the most common treatments for hair fall and thinning hair in both men and women.",
        "Results build over a course of sessions, usually a few weeks apart, and PRP is often combined with hair microneedling. At Ain Aesthetics in Lahore, your doctor first looks for the cause of your hair loss and plans the course with you.",
      ],
      priceItems: ["Hair PRP", "Hair Microneedling"],
      benefits: ['Reduces hair fall', 'Boosts growth', 'Thicker & stronger hair'],
      bestFor: ['Hair fall', 'Thinning hair', 'Weak hair'],
      poster: 'treatments/hair-prp.jpg',
      photo: 'hair-prp-team.jpg',
      offer: 'prp',
    },
    {
      slug: 'hair-exosomes',
      category: 'hair',
      title: 'Hair Exosomes',
      summary: 'Your hair needs a boost: advanced hair regeneration for stronger, fuller, healthier hair.',
      description: [
        "Hair exosome therapy is an advanced treatment for thinning hair and hair fall. Exosomes carry growth signals that support the scalp and hair follicles, helping hair look fuller and healthier over time.",
        "It is suited to hair thinning, weak or dull hair and scalp revitalisation, and can be used alone or alongside PRP. At our Lahore clinic, your doctor assesses your scalp before recommending a plan.",
      ],
      priceItems: ["Hair Exosomes (Korean)"],
      benefits: ['Supports healthier-looking hair', 'Helps improve hair appearance', 'Promotes a fuller-looking scalp'],
      bestFor: ['Hair thinning', 'Weak or dull hair', 'Scalp revitalisation'],
      poster: 'treatments/hair-exosomes.jpg',
      offer: 'exosomes',
    },
    {
      slug: 'laser-hair-removal',
      category: 'laser',
      title: 'Laser Hair Removal',
      summary: 'Time to switch to laser: painless, quick and precise hair removal for face and body.',
      description: [
        "Laser hair removal uses laser energy to target the hair follicle and reduce hair growth over time. It is quick, precise and suitable for most areas, including the face and upper lip, underarms, arms, legs, back and bikini area.",
        "Hair grows in cycles, so a course of sessions spaced a few weeks apart gives the best long-lasting results. At Ain Aesthetics in Lahore, sessions are planned by our doctors, with full-body and single-area options.",
      ],
      priceItems: ["Full Body", "Legs", "Half Legs", "Arms", "Half Arms", "Face", "Underarms", "Genital"],
      benefits: ['Reduces hair growth', 'Smooth & soft skin', 'Long-lasting results', 'Safe & effective'],
      bestFor: ['Upper lip & face', 'Underarms', 'Back, arms & legs'],
      poster: 'treatments/laser-upper-lip.jpg',
      results: ['back', 'underarm'],
    },
  ],

  // -------------------------------------------------------- Training academy
  // From the clinic's "Aesthetics Training Academy: Fast Track" poster.
  academy: {
    title: 'Aesthetics Training Academy',
    tagline: 'Find the right qualification route for your career in aesthetics.',
    poster: 'posters/training-academy.jpg',
    photo: 'academy-trainers.jpg',
    levels: [
      {
        level: 1,
        items: ['Pathway to aesthetics: foundation knowledge for beginners entering the beauty aesthetics industry', 'Anatomy & physiology', 'Health safety (PHC)', 'Client care', 'Ethics protocol', 'Aesthetics practice in the Middle East'],
      },
      {
        level: 2,
        items: ['Skin qualification', 'Introduction to facials', 'Skin analysis', 'Treatment planning', 'Non-invasive treatment', 'Clinical communication skills', 'Advanced skin rejuvenation'],
        for: 'AHS, BS Aesthetics and Cosmetology',
      },
      {
        level: 3,
        items: ['Advanced aesthetics', 'Mesotherapy', 'RF microneedling', 'Face exosomes', 'IV therapy', 'PRP / PRGF', 'Semi-permanent makeup'],
        for: 'Aestheticians and non-core specialists with 2 years’ experience in the medical industry',
      },
      {
        level: 4,
        items: ['Complication management', 'Safety protocol', 'Patient assessment', 'Evidence-based practice', 'Advanced injectables', 'Master-level aesthetics'],
        for: 'MBBS, MCPS, D-Derm, FCPS, MRCP',
      },
    ],
    directEntry: 'With 8+ years of experience and relevant qualifications, you can enter directly at Level 4.',
    directEntryTopics: ['Middle East ethical practice', 'Complication handling strategies'],
    route: ['Top-notch dermatologist supervision', 'Career progression support', 'Accredited CPD programme', 'Programme guidance available'],
  },

  // ------------------------------------------------------------- Price list
  // From the clinic's price list, in PKR. `treatment` links a row to its treatment page
  // (that page then shows the price); `unit` is shown after the price, e.g. "per ml".
  priceGroups: [
    {
      slug: 'facials', title: 'Facials & Peels', icon: 'sparkle',
      items: [
        { name: 'HydraFacial', price: 10000, treatment: 'hydrafacial' },
        { name: 'Aqua Facial', price: 10000 },
        { name: 'Photo Facial', price: 6000 },
        { name: 'BioRePeel', price: 25000, treatment: 'biorepeel' },
        { name: 'Chemical Peel', price: 5000 },
        { name: 'Glycolic Peel', price: 5000 },
        { name: 'Mandelic Peel', price: 5000 },
        { name: 'TCA Cross', price: 10000 },
      ],
    },
    {
      slug: 'carbon', title: 'Carbon Laser', icon: 'sun',
      items: [
        { name: 'Face Carbon', price: 8000, treatment: 'carbon-laser-facial' },
        { name: 'Neck Carbon', price: 5000 },
        { name: 'Underarms Carbon', price: 5000 },
        { name: 'Elbow Carbon', price: 5000 },
        { name: 'Feet Carbon', price: 5000 },
        { name: 'Bikini Carbon', price: 8000 },
      ],
    },
    {
      slug: 'laser', title: 'Laser Hair Removal', icon: 'sun',
      items: [
        { name: 'Full Body', price: 25000, treatment: 'laser-hair-removal' },
        { name: 'Legs', price: 15000, treatment: 'laser-hair-removal' },
        { name: 'Half Legs', price: 8000, treatment: 'laser-hair-removal' },
        { name: 'Arms', price: 15000, treatment: 'laser-hair-removal' },
        { name: 'Half Arms', price: 7000, treatment: 'laser-hair-removal' },
        { name: 'Face', price: 5000, treatment: 'laser-hair-removal' },
        { name: 'Underarms', price: 4000, treatment: 'laser-hair-removal' },
        { name: 'Genital', price: 5000, treatment: 'laser-hair-removal' },
      ],
    },
    {
      slug: 'injectables', title: 'Botox, Fillers & Injectables', icon: 'face',
      items: [
        { name: 'Botox', price: 35000, unit: 'per ml', treatment: 'botox' },
        { name: 'Baby Botox', price: 20000, unit: 'per ml' },
        { name: 'Eyebrow Botox', price: 12000 },
        { name: 'Fillers', price: 25000, unit: 'per ml' },
        { name: 'Fat Dissolving Injection', price: 10000, unit: 'per ml' },
        { name: 'Skin Booster', price: 30000 },
        { name: 'Profhilo', price: 75000 },
        { name: 'PDRN', price: 70000 },
      ],
    },
    {
      slug: 'regenerative', title: 'Microneedling, PRP & Exosomes', icon: 'drop',
      items: [
        { name: 'RF Microneedling', price: 25000 },
        { name: 'Face + Neck RF Microneedling', price: 35000 },
        { name: 'Microneedling (Face)', price: 12000 },
        { name: 'Mesotherapy', price: 15000 },
        { name: 'Face PRP', price: 10000, treatment: 'face-prp' },
        { name: 'PRGF', price: 15000 },
        { name: 'Face Exosomes (Korean)', price: 50000 },
      ],
    },
    {
      slug: 'hair', title: 'Hair Restoration', icon: 'hair',
      items: [
        { name: 'Hair PRP', price: 10000, treatment: 'hair-prp' },
        { name: 'Hair Microneedling', price: 12000 },
        { name: 'Hair Exosomes (Korean)', price: 60000, treatment: 'hair-exosomes' },
      ],
    },
    {
      slug: 'drips', title: 'IV Drips', icon: 'drop',
      items: [
        { name: 'Hydration Drip', price: 7000 },
        { name: 'Energy Drip', price: 10000 },
        { name: 'Immunity Drip', price: 10000 },
        { name: 'Vitamin C Drip', price: 12000 },
        { name: 'Detox Drip', price: 15000 },
        { name: 'Iron Drip', price: 15000 },
        { name: 'Glutathione Drip', price: 25000 },
      ],
    },
    {
      slug: 'procedures', title: 'Skin Procedures', icon: 'shield',
      items: [
        { name: 'Mole Removal', price: 5000 },
        { name: 'Skin Tag Removal', price: 10000 },
        { name: 'Tattoo Removal', price: 15000 },
        { name: 'Lip Tinting', price: 15000 },
      ],
    },
  ],

  // ----------------------------------------------------------------- Offers
  // Set `active: false` when an offer ends; it disappears from every page.
  offers: [
    { id: 'exosomes', active: true, badge: '40% OFF', title: 'Hair Exosomes', text: 'Flat 40% off advanced hair regeneration for stronger, fuller, healthier hair.', poster: 'offers/exosomes.jpg', treatment: 'hair-exosomes' },
    { id: 'prp', active: true, badge: 'Up to 40% OFF', title: 'Face & Hair PRP', text: 'Up to 40% off PRP to revitalise the scalp, hair and skin.', poster: 'treatments/prp.jpg', treatment: 'hair-prp' },
    { id: 'botox-rf', active: true, badge: '20% OFF', title: 'Botox + RF Microneedling', text: 'Flat 20% off the lift, tighten & rejuvenate combo.', poster: 'treatments/botox-rf.jpg', treatment: 'botox-rf-microneedling' },
  ],

  // ---------------------------------------------------------------- Results
  results: [
    { id: 'acne2', title: 'Acne Scars', before: 'acne2-before.jpg', after: 'acne2-after.jpg', note: 'Clearer, smoother & healthier-looking skin', treatment: 'acne-scar-treatment' },
    { id: 'botox', title: 'Botox: Forehead Lines', before: 'botox-before.jpg', after: 'botox-after.jpg', note: 'Smoother forehead, natural expression', treatment: 'botox' },
    { id: 'back', title: 'Laser Hair Removal: Back', before: 'back-before.jpg', after: 'back-after.jpg', note: 'Smooth skin, longer-lasting results', treatment: 'laser-hair-removal' },
    { id: 'melasma', title: 'Melasma Treatment', before: 'melasma-before.jpg', after: 'melasma-after.jpg', note: 'Clearer, brighter, healthier skin', treatment: 'melasma-pigmentation' },
    { id: 'acne', title: 'Acne Scar Treatment', before: 'acne-before.jpg', after: 'acne-after.jpg', note: 'Smoother texture, reduced scarring', treatment: 'acne-scar-treatment' },
    { id: 'underarm', title: 'Laser Hair Removal: Underarms', before: 'underarm-before.jpg', after: 'underarm-after.jpg', note: 'Visibly reduced hair growth', treatment: 'laser-hair-removal' },
    { id: 'skin', title: 'Skin Rejuvenation', before: 'skin-before.jpg', after: 'skin-after.jpg', note: 'Even tone and refreshed complexion', treatment: 'acne-scar-treatment' },
  ],

  // Full result posters on the Results page (in /img/posters/)
  resultPosters: [
    { file: 'acne-3stage.jpg', title: 'Acne scar results: before, between sessions and after' },
    { file: 'laser-back.jpg', title: 'Laser hair removal results: back' },
    { file: 'melasma-results.jpg', title: 'Melasma treatment results' },
    { file: 'acne-scar-results.jpg', title: 'Acne scar results' },
    { file: 'skin-results.jpg', title: 'Skin rejuvenation results' },
    { file: 'underarm.jpg', title: 'Laser hair removal results: underarms' },
  ],

  // Clinic life gallery on the Doctors page (in /img/posters/)
  clinicPosters: [
    { file: 'meet-dr-asim.jpg', title: 'Meet Dr. Asim Farooq Virk' },
    { file: 'dr-asim-botox.jpg', title: 'Dr Asim Farooq Virk about Botox treatment' },
    { file: 'dr-asim-scar-types.jpg', title: 'Dr Asim Farooq Virk about scar types' },
    { file: 'happy-face.jpg', title: 'Dr Asim Virk with a patient' },
    { file: 'consent.jpg', title: 'Consent before every procedure' },
    { file: 'aesthetic-treatments.jpg', title: 'Aesthetic treatments by Dr Asim Virk' },
    { file: 'review-time.jpg', title: 'Your feedback matters' },
    { file: 'meet-dr-asim-contact.jpg', title: 'Book with Dr. Asim' },
  ],

  // ---------------------------------------------------------------- Reviews
  // Only real reviews from real clients. `photo`, `treatment`, `source` (e.g. 'Google review',
  // default 'Verified client') and `stars` (default 5) are optional; no photo shows an initial.
  reviews: [
    { quote: 'The staff is very cooperative and professional. My experience at Aesthetics & Medical Center was excellent. I am really happy with the results and highly recommend this place!', name: 'Happy Client', photo: 'reviews/woman.jpg' },
    { quote: 'Amazing experience at Aesthetics & Medical Center! The staff is professional, friendly and very cooperative. Highly recommended for anyone looking for quality aesthetic treatments and excellent care.', name: 'Happy Client', photo: 'reviews/man.jpg' },
    { quote: 'The staff is very professional, friendly and cooperative. Highly recommended for anyone looking for quality aesthetic treatments and excellent care.', name: 'Happy Clients', photo: 'reviews/couple.jpg' },
  ],

  // Middle slot is the doctor treating a male patient
  videos: ['clinic-1.mp4', 'clinic-3.mp4', 'clinic-2.mp4'],
};

// ---- Derived lookups (used by routes and templates) ----
const m = module.exports;
m.activeOffers = m.offers.filter((o) => o.active);
m.offerById = Object.fromEntries(m.activeOffers.map((o) => [o.id, o]));
m.treatmentBySlug = Object.fromEntries(m.treatments.map((t) => [t.slug, t]));
m.resultById = Object.fromEntries(m.results.map((r) => [r.id, r]));
m.categoryBySlug = Object.fromEntries(m.categories.map((c) => [c.slug, c]));
m.founder = m.doctors.find((d) => /^Founder/.test(d.position || '')) || m.doctors[0];
// schema.org data for search engines: the site name, the clinic, and on treatment
// pages a breadcrumb trail. `page` is the template's locals.
m.structuredData = (page) => {
  const prices = m.priceGroups.flatMap((g) => g.items.map((i) => i.price));
  const clinicId = `${m.url}/#clinic`;
  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${m.url}/#website`,
      url: `${m.url}/`,
      name: m.shortName,
      alternateName: [m.name, 'Ain Aesthetics Lahore', 'Ain Aesthetic'],
      publisher: { '@id': clinicId },
    },
    {
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': clinicId,
      name: m.name,
      alternateName: m.shortName,
      url: `${m.url}/`,
      logo: `${m.url}/img/logo.png`,
      image: [`${m.url}/img/clinic-lounge.jpg`],
      description: `${m.name} is a doctor-led skin, hair and laser clinic in DHA Phase 8, Lahore.`,
      telephone: m.phones.map((p) => `+92${p.replace(/-/g, '').slice(1)}`),
      priceRange: `${m.formatPrice(Math.min(...prices))} - ${m.formatPrice(Math.max(...prices))}`,
      currenciesAccepted: 'PKR',
      address: {
        '@type': 'PostalAddress',
        streetAddress: m.address.street,
        addressLocality: m.address.city,
        postalCode: m.address.postalCode,
        addressRegion: 'Punjab',
        addressCountry: 'PK',
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.address.mapQuery)}`,
      medicalSpecialty: 'Dermatology',
      sameAs: [`https://www.instagram.com/${m.instagram}`],
      founder: { '@type': 'Person', name: m.founder.name },
      employee: m.doctors.map((d) => ({ '@type': 'Physician', name: d.name, jobTitle: d.position })),
      availableService: m.treatments.map((t) => ({
        '@type': 'MedicalProcedure', name: t.title, url: `${m.url}/treatments/${t.slug}`,
      })),
    },
  ];
  if (page && page.path === '/') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: m.faqs.map((f) => ({
        '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  const t = page && page.treatment;
  if (t) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${m.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Treatments', item: `${m.url}/treatments` },
        { '@type': 'ListItem', position: 3, name: t.title, item: `${m.url}/treatments/${t.slug}` },
      ],
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
};
m.formatPrice = (n) => `Rs ${n.toLocaleString('en-US')}`;
// Price shown on a treatment page: the single linked price, or "From" the lowest of several.
m.priceFor = (slug) => {
  const items = m.priceGroups.flatMap((g) => g.items).filter((i) => i.treatment === slug);
  if (!items.length) return null;
  const min = Math.min(...items.map((i) => i.price));
  const unit = items.length === 1 ? items[0].unit : null;
  return { from: items.length > 1, label: m.formatPrice(min) + (unit ? ` ${unit}` : '') };
};
m.priceItem = (name) => m.priceGroups.flatMap((g) => g.items).find((i) => i.name === name);
m.waLink = (text) => `https://wa.me/${m.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
// Pre-filled WhatsApp messages name the treatment or deal the visitor was looking at.
m.waDefault = 'Hi, I would like to book an appointment.';

// Home page FAQ. Answers are built from the data above so prices, numbers and offers
// stay correct; the same text feeds the FAQPage structured data.
m.faqs = (() => {
  const price = (name) => {
    const item = m.priceGroups.flatMap((g) => g.items).find((i) => i.name === name);
    return item ? m.formatPrice(item.price) + (item.unit ? ` ${item.unit}` : '') : '';
  };
  const laser = m.priceGroups.find((g) => g.slug === 'laser').items;
  const sorted = [...laser].sort((a, b) => a.price - b.price);
  const cheapest = sorted[0];
  const dearest = sorted[sorted.length - 1];
  const dermatologists = m.doctors.filter((d) => /Dermatologist/.test(d.position)).map((d) => d.name);
  const list = [
    {
      q: `Where is ${m.shortName} located?`,
      a: `${m.name} is at ${m.address.full}. You can open the location in Google Maps from our contact page.`,
    },
    {
      q: 'How do I book an appointment?',
      a: `Message us on WhatsApp or call ${m.phones.join(' or ')}. Tell us your concern and we will confirm a time for your consultation.`,
    },
    {
      q: 'Who performs the treatments?',
      a: `Treatments are planned and performed by our doctors, led by founder ${m.founder.name}, with dermatologists ${dermatologists.join(' and ')}.`,
    },
    {
      q: 'What treatments do you offer?',
      a: `We treat skin, anti-ageing, hair loss and unwanted hair, including HydraFacial, carbon laser facial, chemical peels, Botox, fillers, RF microneedling, PRP, exosomes, laser hair removal and IV drips.`,
    },
    {
      q: 'How much does laser hair removal cost?',
      a: `Laser hair removal ranges from ${m.formatPrice(cheapest.price)} (${cheapest.name.toLowerCase()}) to ${m.formatPrice(dearest.price)} (${dearest.name.toLowerCase()}). See the price list for every area.`,
    },
    {
      q: 'How much do HydraFacial and Botox cost?',
      a: `HydraFacial is ${price('HydraFacial')} and Botox is ${price('Botox')}. Your doctor confirms the final plan and cost at your consultation.`,
    },
    {
      q: 'Do I need a consultation before treatment?',
      a: 'Yes. Your doctor first assesses your skin or hair, explains the plan and aftercare, and you sign consent only when you are comfortable.',
    },
    {
      q: 'Do you offer aesthetics training?',
      a: `Yes. The ${m.academy.title} runs ${m.academy.levels.length} CPD-verified levels, from foundation knowledge to advanced injectables and complication management.`,
    },
  ];
  if (m.activeOffers.length) {
    list.splice(6, 0, {
      q: 'Are there any discounts right now?',
      a: `Current offers: ${m.activeOffers.map((o) => `${o.badge} ${o.title}`).join(', ')}.`,
    });
  }
  return list;
})();
m.waAbout = (subject) => `Hi, I need info about ${subject}. Could you share the details?`;
m.waOffer = (o) => m.waAbout(`the ${o.title} offer (${o.badge})`);
