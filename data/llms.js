// Builds /llms.txt (https://llmstxt.org): a Markdown summary of the whole site for AI
// assistants and search tools. Everything comes from data/site.js, so it stays in sync.
module.exports = function llmsTxt(site) {
  const u = (p) => `${site.url}${p}`;
  const intl = (p) => `+92 ${p.replace(/-/g, '').slice(1)}`;
  const lines = [];
  const add = (...l) => lines.push(...l);

  add(
    `# ${site.name}`,
    '',
    `> ${site.name} (${site.shortName}) is a doctor-led skin, hair and laser clinic in ${site.address.lines.join(', ')}. ` +
      `It offers facials, peels, laser hair removal, Botox, fillers, PRP, exosomes, microneedling and IV drips, ` +
      `and runs a CPD aesthetics training academy. Bookings are by phone or WhatsApp.`,
    '',
    `- Founded by: ${site.founder.name} (${site.founder.position})`,
    `- Phone / WhatsApp: ${site.phones.join(', ')} (${site.phones.map(intl).join(', ')})`,
    `- WhatsApp chat: https://wa.me/${site.whatsapp}`,
    `- Address: ${site.address.lines.join(', ')}`,
    `- Map: https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapQuery)}`,
    `- Instagram: https://www.instagram.com/${site.instagram}`,
    `- Prices are in Pakistani rupees (PKR); the doctor confirms the final plan and cost at consultation.`,
    '',
    '## Main pages',
    '',
    `- [Home](${u('/')}): Overview of the clinic, current offers, doctors and results`,
    `- [Treatments](${u('/treatments')}): All treatments grouped by concern`,
    `- [Price list](${u('/prices')}): Prices for every treatment`,
    `- [Doctors](${u('/doctors')}): The clinic's doctors and how consultations work`,
    `- [Before & after results](${u('/results')}): Real patient results`,
    `- [Offers](${u('/offers')}): Current limited-time discounts`,
    `- [Training academy](${u('/academy')}): ${site.academy.title}, four CPD levels`,
    `- [Contact](${u('/contact')}): Phone, WhatsApp, address and map`,
    '',
    '## Treatments',
    ''
  );
  site.categories.forEach((c) => {
    const ts = site.treatments.filter((t) => t.category === c.slug);
    if (!ts.length) return;
    add(`### ${c.title}`, '');
    ts.forEach((t) => {
      const price = site.priceFor(t.slug);
      const priceText = price ? ` ${price.from ? 'From' : 'Price:'} ${price.label}.` : '';
      add(`- [${t.title}](${u(`/treatments/${t.slug}`)}): ${t.summary}${priceText}`);
    });
    add('');
  });

  add('## Price list (PKR)', '');
  site.priceGroups.forEach((g) => {
    add(`### ${g.title}`, '');
    g.items.forEach((i) => add(`- ${i.name}: ${site.formatPrice(i.price)}${i.unit ? ` ${i.unit}` : ''}`));
    add('');
  });

  if (site.activeOffers.length) {
    add('## Current offers', '');
    site.activeOffers.forEach((o) => {
      const t = site.treatmentBySlug[o.treatment];
      add(`- ${o.badge} ${o.title}: ${o.text}${t ? ` See ${u(`/treatments/${t.slug}`)}` : ''}`);
    });
    add('');
  }

  add('## Doctors', '');
  site.doctors.forEach((d) => add(`- ${d.name}: ${d.position}`));
  add('', `Details: ${u('/doctors')}`, '');

  add(`## ${site.academy.title}`, '', site.academy.tagline, '');
  site.academy.levels.forEach((l) => {
    add(`- Level ${l.level}: ${l.items.join(', ')}${l.for ? ` (for ${l.for})` : ''}`);
  });
  if (site.academy.directEntry) add('', site.academy.directEntry);
  add('', `Details: ${u('/academy')}`, '');

  add(
    '## Optional',
    '',
    `- [Sitemap](${u('/site-map')}): Every page on the website`,
    `- [sitemap.xml](${u('/sitemap.xml')}): Sitemap for search engines`,
    ''
  );

  return lines.join('\n');
};
