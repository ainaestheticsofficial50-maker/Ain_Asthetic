const path = require('path');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const site = require('./data/site');
const llmsTxt = require('./data/llms');

const app = express();
const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
// Appended to CSS/JS URLs so browsers fetch fresh files after every deploy. On Vercel the
// commit SHA keeps it stable across serverless cold starts, so cached files stay valid.
const assetVersion = (process.env.VERCEL_GIT_COMMIT_SHA || Date.now().toString(36)).slice(0, 12);
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:'],
        mediaSrc: ["'self'"],
        frameSrc: ['https://www.google.com', 'https://maps.google.com'],
        scriptSrc: ["'self'"],
      },
    },
  })
);
app.use(compression());
app.use(express.static(path.join(__dirname, 'public'), { maxAge: isProd ? '30d' : 0 }));

// Pages only change on deploy, so let Vercel's CDN serve them for a day (a new deploy
// starts with an empty cache). Requests with a query string, e.g. /contact?service=, skip it.
app.use((req, res, next) => {
  if (isProd && req.method === 'GET' && !req.url.includes('?')) {
    res.set('Cache-Control', 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800');
  }
  next();
});

app.use((req, res, next) => {
  res.locals.site = site;
  res.locals.path = req.path;
  res.locals.year = new Date().getFullYear();
  res.locals.v = assetVersion;
  next();
});

const pages = {
  '/': { view: 'index', fullTitle: 'Ain Aesthetics & Medical Center | Skin, Hair & Laser Clinic in Lahore', title: 'Skin, Hair & Laser Clinic in Lahore', description: 'Dermatologist-led skin care, laser hair removal, HydraFacial, Botox and fillers, acne scar and pigmentation treatment, hair loss PRP and exosomes, and anti-ageing care at Ain Aesthetics & Medical Center.' },
  '/treatments': { view: 'treatments', waText: 'Hi, I need advice on which treatment is right for me.', title: 'Treatments', description: 'HydraFacial, carbon laser, BioRePeel, Botox, RF microneedling, exosomes, hair PRP and laser hair removal in DHA Lahore.' },
  '/doctors': { view: 'doctors', waText: 'Hi, I would like to book a consultation with one of your doctors.', title: 'Our Doctors', description: 'Meet the dermatologists and aesthetic physicians at Ain Aesthetics & Medical Center, Lahore.' },
  '/prices': { view: 'prices', waText: 'Hi, I would like a price quote for a treatment.', title: 'Price List', description: 'Prices for HydraFacial, carbon laser, laser hair removal, Botox, fillers, PRP, exosomes, IV drips and more at Ain Aesthetics, DHA Lahore.' },
  '/results': { view: 'results', waText: 'Hi, I saw your before & after results. Could you tell me which treatment would suit me?', title: 'Before & After Results', description: 'Real before and after results for acne scars, melasma, Botox and laser hair removal.' },
  '/offers': { view: 'offers', waText: site.waAbout('your current offers'), title: 'Current Offers', description: 'Limited-time offers on hair exosomes, PRP and Botox + RF microneedling.' },
  '/academy': { view: 'academy', waText: site.waAbout(`the ${site.academy.title}`), title: 'Aesthetics Training Academy', description: 'CPD-verified aesthetics training in DHA Lahore: four levels from foundation knowledge to advanced injectables and complication management.', ogImage: 'posters/training-academy.jpg' },
  '/contact': { view: 'contact', title: 'Contact Us', description: 'Message Ain Aesthetics on WhatsApp or call 0310-6563444 / 0322-6294982. Y Block, 20th Plaza, DHA Phase 8, Lahore.' },
};

// /contact?service=<treatment title> pre-fills the WhatsApp message with that treatment.
function contactText(service) {
  const t = site.treatments.find((x) => x.title === service);
  return t ? { service: t.title, waText: site.waAbout(t.title) } : { waText: site.waDefault };
}

for (const [route, page] of Object.entries(pages)) {
  app.get(route, (req, res) =>
    res.render(page.view, { ...page, ...(route === '/contact' && contactText(req.query.service)), query: req.query })
  );
}

app.get('/treatments/:slug', (req, res, next) => {
  const treatment = site.treatmentBySlug[req.params.slug];
  if (!treatment) return next();
  const offer = site.offerById[treatment.offer];
  res.render('treatment', {
    price: site.priceFor(treatment.slug),
    waText: offer ? site.waOffer(offer) : site.waAbout(treatment.title),
    title: `${treatment.title} in Lahore`,
    description: treatment.summary,
    ogImage: treatment.poster,
    treatment,
    category: site.categoryBySlug[treatment.category],
    offer,
    results: (treatment.results || []).map((id) => site.resultById[id]).filter(Boolean),
    compare: site.treatmentBySlug[treatment.compare],
    related: site.treatments.filter((t) => t.category === treatment.category && t.slug !== treatment.slug),
  });
});

// Old URLs from the first version of the site
app.get('/about', (req, res) => res.redirect(301, '/doctors'));
app.get('/services', (req, res) => res.redirect(301, '/treatments'));

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
});

app.get('/llms.txt', (req, res) => res.type('text/plain; charset=utf-8').send(llmsTxt(site)));

app.get('/favicon.ico', (req, res) => res.redirect(301, '/img/favicon.png'));

// Sitemap in the order a visitor would explore the site: home, treatments (grouped by
// category), then prices, offers, results, doctors, academy and contact.
// /site-map shows the same list to visitors.
const xmlEscape = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function sitemapSections() {
  return [
    { title: 'Home', urls: [{ path: '/', label: 'Home' }] },
    { title: 'Treatments', urls: [{ path: '/treatments', label: 'All treatments' }] },
    ...site.categories.map((c) => ({
      title: `Treatments: ${c.title}`,
      urls: site.treatments.filter((t) => t.category === c.slug)
        .map((t) => ({ path: `/treatments/${t.slug}`, label: t.title })),
    })),
    {
      title: 'Clinic',
      urls: [
        { path: '/prices', label: 'Price list' },
        { path: '/offers', label: 'Current offers' },
        { path: '/results', label: 'Before & after results' },
        { path: '/doctors', label: 'Our doctors' },
        { path: '/academy', label: 'Training academy' },
        { path: '/contact', label: 'Contact us' },
        { path: '/site-map', label: 'Sitemap' },
      ],
    },
  ].filter((sec) => sec.urls.length);
}

app.get('/sitemap.xml', (req, res) => {
  // Main pages first, then every treatment page (new treatments are added automatically).
  const paths = [
    '/', '/treatments', '/prices', '/doctors', '/results', '/offers', '/academy', '/contact', '/site-map',
    ...site.treatments.map((t) => `/treatments/${t.slug}`),
  ];
  const urls = paths.map((p) => `  <url>
    <loc>${xmlEscape(site.url + p)}</loc>
  </url>`);
  res.set('Content-Security-Policy', "frame-ancestors 'self'; base-uri 'self'; object-src 'none'");
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`);
});

app.get('/site-map', (req, res) =>
  res.render('site-map', {
    title: 'Sitemap',
    description: `Every page on the ${site.name} website: treatments, prices, offers, results, doctors, academy and contact.`,
    sections: sitemapSections(),
  })
);

app.use((req, res) => res.status(404).render('404', { title: 'Page not found', noindex: true }));

app.use((err, req, res, next) => {
  console.error(err);
  res.set('Cache-Control', 'no-store').status(500).render('404', { title: 'Something went wrong', error: true, noindex: true });
});

app.listen(PORT, () => console.log(`Ain Aesthetics running at http://localhost:${PORT}`));
