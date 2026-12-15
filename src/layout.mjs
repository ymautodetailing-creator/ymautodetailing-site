import { site, nav } from './config.mjs';

// ── tiny helpers ────────────────────────────────────────────
export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ext = 'target="_blank" rel="noopener"';

export const icon = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zm-2 8h14v10H5zm2 2v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2z"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7m0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m1 10.4 3.5 2.1-.8 1.3L11 13V7h2z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 17.3 6.2 3.7-1.6-7 5.4-4.7-7.1-.6L12 2 9.1 8.7 2 9.3l5.4 4.7-1.6 7z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1 0-2 2-2h1.5V2.1A21 21 0 0 0 14.6 2C11.9 2 10 3.66 10 6.7v2.8H7v4h3V22h4z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10m0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4M17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4M21.9 7.1c-.1-1.6-.4-3-1.6-4.2S17.6 1.3 16 1.2C14.3 1.1 9.7 1.1 8 1.2c-1.6.1-3 .4-4.2 1.6S2.2 5.5 2.1 7.1C2 8.8 2 15.2 2.1 16.9c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.7.1 6.3.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.7.1-8.1 0-9.8m-2.2 12a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7a3.2 3.2 0 0 1 1.8-1.8c1.3-.5 4.3-.4 5.7-.4s4.4-.1 5.7.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.7s.1 4.4-.4 5.7"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8M9.6 15V9l5.8 3z"/></svg>',
  google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.35 11.1H12v2.98h5.35c-.5 2.43-2.57 3.82-5.35 3.82a5.9 5.9 0 1 1 3.86-10.36l2.2-2.2A9 9 0 1 0 12 21c4.5 0 8.6-3.27 8.6-9 0-.3-.1-.6-.25-.9"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M11 1h2v3h-2zm0 19h2v3h-2zM3.5 4.9l1.4-1.4L7 5.6 5.6 7zm13.4 13.5 1.4-1.4 2.2 2.1-1.5 1.4zM1 11h3v2H1zm19 0h3v2h-3zM3.5 19.1 5.6 17 7 18.4l-2.1 2.1zM17 5.6l2.1-2.1 1.4 1.4L18.4 7z"/></svg>',
  rain: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 4.1A6 6 0 0 0 6.2 6 4.5 4.5 0 0 0 6.5 15h11a5.5 5.5 0 0 0 0-10.9M8 17l-1.5 3.5M12 17l-1.5 3.5M16 17l-1.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  wave: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 18c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1 3 5v6c0 5.6 3.8 10.7 9 12 5.2-1.3 9-6.4 9-12V5zm-2 16-4-4 1.4-1.4 2.6 2.6 6.6-6.6L18 9z"/></svg>',
  car: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 6a1.5 1.5 0 0 0-1.4-1h-11a1.5 1.5 0 0 0-1.4 1L3 12v8a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-1h12v1a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-8zM6.5 16a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m11 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3M5 11l1.5-4.5h11L19 11z"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4zM19 15l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5z"/></svg>',
};

// ── reusable bits ──────────────────────────────────────────
export const bookBtn = (label = site.bookingLabel, cls = 'btn btn-primary') =>
  `<a class="${cls}" href="${esc(site.bookingUrl)}" ${ext}>${icon.calendar}<span>${label}</span></a>`;
export const callBtn = (cls = 'btn btn-outline') =>
  `<a class="${cls}" href="${site.phoneHref}">${icon.phone}<span>Call ${site.phone}</span></a>`;
export const quoteBtn = (label = 'Get a Quote', cls = 'btn btn-primary') =>
  `<a class="${cls}" href="/contact#quote">${label}</a>`;
export const ctaRow = (...btns) => `<div class="cta-row">${btns.join('')}</div>`;

export const checklist = (items) =>
  `<ul class="checklist">${items.map((i) => `<li>${icon.check}<span>${i}</span></li>`).join('')}</ul>`;

/** Starting-price tiers: [cars, mid, trucks] */
export const tiers = ([a, b, c]) => `
  <div class="tiers" role="list">
    <div class="tier" role="listitem"><span class="tier-price">$${a}</span><span class="tier-label">Cars</span></div>
    <div class="tier" role="listitem"><span class="tier-price">$${b}</span><span class="tier-label">Mid-Size</span></div>
    <div class="tier" role="listitem"><span class="tier-price">$${c}</span><span class="tier-label">Trucks / SUVs / Vans</span></div>
  </div>`;

export const faq = (title, items) => `
  <section class="section" id="faq">
    <div class="container narrow">
      <h2 class="section-title center">${title}</h2>
      <div class="faq">
        ${items.map(([q, a]) => `<details><summary>${q}</summary><div class="faq-a"><p>${a}</p></div></details>`).join('')}
      </div>
    </div>
  </section>`;

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') },
  })),
});

export const hero = ({ eyebrow, title, img, buttons, small = false, position = 'center' }) => `
  <section class="hero${small ? ' hero-sm' : ''}">
    <img class="hero-bg" src="/images/${img}.webp" alt="" fetchpriority="high" style="object-position:${position}">
    <div class="container hero-inner">
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      <h1>${title}</h1>
      ${buttons ? ctaRow(...buttons) : ''}
    </div>
  </section>`;

export const split = ({ img, alt, body, reverse = false, id = '', tall = false }) => `
  <section class="section"${id ? ` id="${id}"` : ''}>
    <div class="container split${reverse ? ' reverse' : ''}">
      <div class="split-media${tall ? ' tall' : ''}"><img src="/images/${img}.webp" alt="${esc(alt)}" loading="lazy"></div>
      <div class="split-body">${body}</div>
    </div>
  </section>`;

export const mapBlock = () => `
  <div class="map-wrap">
    <iframe title="Map of the ${esc(site.name)} service area in ${site.city}, ${site.region}" src="${site.mapEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
  </div>`;

export const areaList = () =>
  `<ul class="areas">${site.serviceAreas.map((a) => `<li>${icon.pin}${a}</li>`).join('')}</ul>`;

export const socialLinks = (cls = 'social') => `
  <div class="${cls}">
    <a href="${site.social.facebook}" ${ext} aria-label="Facebook">${icon.facebook}</a>
    <a href="${site.social.instagram}" ${ext} aria-label="Instagram">${icon.instagram}</a>
    <a href="${site.social.youtube}" ${ext} aria-label="YouTube">${icon.youtube}</a>
    <a href="${site.social.google}" ${ext} aria-label="Google Maps listing">${icon.google}</a>
  </div>`;

export const ctaBand = (title = 'Ready to Make Your Vehicle Shine?', text = `Mobile detailing anywhere in the greater ${site.city} area. We come to your home or office.`) => `
  <section class="cta-band">
    <div class="container cta-band-inner">
      <div>
        <h2>${title}</h2>
        <p>${text}</p>
      </div>
      ${ctaRow(bookBtn(), callBtn())}
    </div>
  </section>`;

// ── page shell ─────────────────────────────────────────────
const navHtml = (current) =>
  nav
    .map((item) => {
      if (item.children) {
        const active = item.children.some((c) => c.href === current);
        return `<li class="has-dropdown${active ? ' active' : ''}">
          <button class="dropdown-toggle" aria-expanded="false">${item.label}${icon.chevron}</button>
          <ul class="dropdown">${item.children
            .map((c) => `<li><a href="${c.href}"${c.href === current ? ' aria-current="page"' : ''}>${c.label}</a></li>`)
            .join('')}</ul>
        </li>`;
      }
      const isCurrent = item.href === current || (item.href === '/blog' && current.startsWith('/blog'));
      return `<li${isCurrent ? ' class="active"' : ''}><a href="${item.href}"${item.href === current ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
    })
    .join('');

const localBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'AutoWash',
  '@id': `${site.url}/#business`,
  name: site.name,
  url: site.url,
  telephone: '+1-407-779-9257',
  image: `${site.url}/images/og-image.jpg`,
  logo: `${site.url}/images/logo.svg`,
  priceRange: '$$',
  description:
    'Mobile auto detailing in Orlando, FL. Certified System X ceramic coating installer offering ceramic coating, paint correction and full interior/exterior detailing.',
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
  areaServed: site.serviceAreas.map((a) => ({ '@type': 'City', name: `${a}, FL` })),
  sameAs: Object.values(site.social),
});

export function layout({ path, title, description, body, schema = [], image = '/images/og-image.jpg', type = 'website' }) {
  const canonical = site.url + (path === '/' ? '/' : path);
  const schemas = [localBusinessSchema(), ...schema].map(
    (s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`,
  );
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${site.indexable ? `<link rel="canonical" href="${canonical}">` : '<meta name="robots" content="noindex, nofollow">'}
<meta name="theme-color" content="#0b0d10">
<link rel="icon" href="/images/logo.svg" type="image/svg+xml">
<link rel="icon" href="/images/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Teko:wght@500;600&display=swap">
<link rel="stylesheet" href="/css/styles.css">
${schemas.join('\n')}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="logo" href="/" aria-label="${esc(site.name)} home"><img src="/images/logo.svg" alt="${esc(site.name)}" width="150" height="80"></a>
    <nav class="main-nav" aria-label="Main">
      <ul>${navHtml(path)}</ul>
      <div class="nav-ctas">${bookBtn(site.bookingLabel, 'btn btn-primary btn-sm')}${callBtn('btn btn-outline btn-sm')}</div>
    </nav>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">${icon.menu}</button>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-about">
      <a href="/" class="footer-logo"><img src="/images/logo.svg" alt="${esc(site.name)}" width="170" height="90" loading="lazy"></a>
      <p>${esc(site.name)}, based in ${site.city}, ${site.region}, offers exceptional mobile detailing services delivered right to your doorstep. We are a certified System X installer offering ceramic coating, paint correction, and full detailing for all types of vehicles, with a comprehensive evaluation of your vehicle before every service.</p>
    </div>
    <div>
      <h3>Quick Links</h3>
      <ul class="footer-links">
        <li><a href="/">Home</a></li>
        <li><a href="/ceramic-coatings-orlando">Ceramic Coating Pricing</a></li>
        <li><a href="/paint-correction-orlando">Paint Correction Pricing</a></li>
        <li><a href="/full-detail">Detailing Pricing</a></li>
        <li><a href="/reviews">Reviews</a></li>
        <li><a href="/blog">Blog</a></li>
        <li><a href="/contact">Contact Us</a></li>
      </ul>
    </div>
    <div>
      <h3>Connect With Us</h3>
      <ul class="footer-contact">
        <li>${icon.phone}<a href="${site.phoneHref}">${site.phone}</a></li>
        ${site.email ? `<li>${icon.sparkle}<a href="mailto:${site.email}">${site.email}</a></li>` : ''}
        <li>${icon.pin}<span>Mobile service: we come to you</span></li>
        <li>${icon.clock}<span>${site.hours}</span></li>
      </ul>
      ${quoteBtn('Get a Quote', 'btn btn-primary btn-sm')}
    </div>
    <div>
      <h3>Follow Us</h3>
      ${socialLinks()}
      <p class="badge">${icon.shield}<span>${site.certification}</span></p>
    </div>
  </div>
  <div class="container footer-bottom">
    <p>© <span data-year>${new Date().getFullYear()}</span> ${esc(site.name)}. All rights reserved.</p>
  </div>
</footer>
<div class="mobile-bar">
  <a href="${site.phoneHref}">${icon.phone}<span>Call</span></a>
  <a href="/contact#quote">${icon.sparkle}<span>Quote</span></a>
  <a href="${esc(site.bookingUrl)}" ${ext}>${icon.calendar}<span>Book</span></a>
</div>
<script src="/js/main.js" defer></script>
</body>
</html>`;
}
