import { site } from '../config.mjs';
import { hero, quoteBtn, callBtn, ctaBand, icon, esc } from '../layout.mjs';

const stars = (n = 5) => `<div class="stars" aria-label="${n} out of 5 stars">${icon.star.repeat(n)}</div>`;

const reviewGrid = () =>
  site.reviews.length
    ? `<div class="reviews">${site.reviews
        .map(
          (r) => `<figure class="review">${stars(r.rating)}<blockquote>“${esc(r.text)}”</blockquote><figcaption>${esc(r.name)}${r.source ? ` · <span>${esc(r.source)}</span>` : ''}</figcaption></figure>`,
        )
        .join('')}</div>`
    : '';

const gallery = [
  ['interior-detail-rhd-hondawagon', 'Honda wagon interior after a detail'],
  ['honda-accord-wagon-exterior-detail-shot', 'Honda Accord wagon exterior detail'],
  ['wiping-paint-after-ceramic-coating-application', 'Wiping down paint after ceramic coating'],
  ['1inch-polisher-polishing-gray-lexus', 'Polishing a gray Lexus'],
  ['checking-paint-after-polishing-wiping-car-detailing-toyoa-corolla', 'Inspecting paint after polishing'],
  ['honda-accord-rhd-exterior-detail-shot', 'Honda Accord exterior detail'],
];

export default {
  path: '/reviews',
  out: 'reviews.html',
  title: 'Customer Reviews | YM Auto Detailing Orlando, FL',
  description: 'See what customers say about YM Auto Detailing, mobile detailing, ceramic coating and paint correction in Orlando, FL.',
  body: `
${hero({
  title: 'Hear From Our Customers',
  img: 'interior-detail-rhd-hondawagon',
  small: true,
  buttons: [quoteBtn('Schedule Service'), callBtn()],
})}

<section class="section">
  <div class="container">
    ${reviewGrid()}
    <div class="review-cta">
      <div class="card center">
        <div class="big-icon">${icon.google}</div>
        <h2>Read our reviews on Google</h2>
        <p>See real customer reviews on our Google Business Profile, and if we've detailed your vehicle, we'd love to hear from you!</p>
        <a class="btn btn-primary" href="${site.social.google}" target="_blank" rel="noopener">See Google Reviews</a>
      </div>
      <div class="card center">
        <div class="big-icon">${icon.facebook}</div>
        <h2>Find us on Facebook</h2>
        <p>Follow along for before &amp; afters, recent jobs, and customer recommendations.</p>
        <a class="btn btn-outline" href="${site.social.facebook}" target="_blank" rel="noopener">Visit Facebook</a>
      </div>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <h2 class="section-title center">Recent Work</h2>
    <div class="gallery">
      ${gallery.map(([img, alt]) => `<figure><img src="/images/${img}.webp" alt="${alt}" loading="lazy"></figure>`).join('')}
    </div>
  </div>
</section>

${ctaBand()}
`,
};
