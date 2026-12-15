import { site } from '../config.mjs';
import { hero, bookBtn, callBtn, ctaRow, mapBlock, socialLinks, icon, esc } from '../layout.mjs';

const services = [
  'Full Detail',
  'Interior Only',
  'Exterior Only',
  'Ceramic Coating: Crystal+ (2 Years)',
  'Ceramic Coating: Phantom 2K (Lifetime)',
  'Leather Seat Ceramic Coating',
  'Level 1 Paint Enhancement',
  'Level 2 Paint Correction',
  'Headlight Restoration',
  'Engine Detailing',
  '9 Month Renew Sealant',
  'Not sure, help me choose',
];

export default {
  path: '/contact',
  out: 'contact.html',
  title: 'Contact Us | Mobile Detailing Orlando, FL | YM Auto Detailing',
  description:
    'Request a free quote or schedule mobile detailing, ceramic coating or paint correction in Orlando, FL. Call (407) 779-9257.',
  body: `
${hero({
  title: 'Mobile Detailing Orlando, FL',
  eyebrow: "We're mobile! Serving the greater Orlando area",
  img: 'polishing-tools-rupes-ceramic-detailng-car',
  small: true,
  buttons: [`<a class="btn btn-primary" href="#quote">Get a Free Quote</a>`, callBtn()],
})}

<section class="section">
  <div class="container contact-grid">
    <div class="contact-info">
      <div class="info-card">${icon.pin}<div><h3>Our Location</h3><p>We're mobile! Serving the greater Orlando area.</p></div></div>
      <div class="info-card">${icon.phone}<div><h3>Call or Text</h3><p><a href="${site.phoneHref}">${site.phone}</a></p></div></div>
      ${site.email ? `<div class="info-card">${icon.sparkle}<div><h3>Email</h3><p><a href="mailto:${site.email}">${site.email}</a></p></div></div>` : ''}
      <div class="info-card">${icon.clock}<div><h3>Hours of Operation</h3><p>${site.hours}</p></div></div>
      <div class="info-card">${icon.calendar}<div><h3>Book Online</h3><p>Pick a time that works for you.</p>${bookBtn(site.bookingLabel, 'btn btn-primary btn-sm')}</div></div>
      <div class="info-card social-card"><div><h3>Social Media</h3>${socialLinks()}</div></div>
    </div>

   <div id="quote" class="quote-form">
  <h2>Quick Quote Form</h2>
  <div id="5ba41c26-14bb-4e09-9675-04bb70860622-675062"></div>
  <link rel="stylesheet" href="https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css" media="screen" />
  <script src="https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js" clienthub_id="5ba41c26-14bb-4e09-9675-04bb70860622-675062" form_url="https://clienthub.getjobber.com/client_hubs/5ba41c26-14bb-4e09-9675-04bb70860622/public/work_request/embedded_work_request_form?form_id=675062"></script>
</div>
  </div>
</section>

<section class="section section-alt">
  <div class="container split">
    <div class="split-body">
      <h2 class="section-title">About YM Auto Detailing</h2>
      <p>YM Auto Detailing, a premier vehicle detailing service provider based in Orlando, FL, goes above and beyond to offer an extensive range of top-tier services to clients throughout the area. YM Auto Detailing is committed to delivering exceptional results that exceed expectations.</p>
      <p>Our mobile-based operation brings our expert services directly to you, ensuring maximum convenience and efficiency. Whether you're at home, work, or anywhere in between, we'll go the extra mile to provide our meticulous detailing services right at your doorstep.</p>
      <p>At YM Auto Detailing, we take pride in our comprehensive approach to vehicle care. From thorough <a href="/paint-correction-orlando">paint correction</a> to comprehensive <a href="/full-detail">full detailing</a>, we address every aspect of your vehicle with the utmost precision and attention to detail. YM Auto Detailing specializes in <a href="/ceramic-coatings-orlando">ceramic coating</a>, a service that not only enhances the aesthetic appeal of your vehicle but also provides a sturdy and resilient shield against environmental factors, ensuring a long-lasting shine.</p>
      <p>We understand that your vehicle is more than just a mode of transportation; it reflects your style and personality. That's why we are dedicated to delivering unparalleled auto detailing services that keep your vehicle looking as good as new. Contact YM Auto Detailing at <a href="${site.phoneHref}">${site.phone}</a> to experience the difference.</p>
    </div>
    <div class="split-media portrait"><img src="/images/me-standing-yeah.webp" alt="The owner of YM Auto Detailing" loading="lazy"></div>
  </div>
</section>

<section class="section">
  <div class="container">
    <h2 class="section-title center">Our Service Area</h2>
    ${mapBlock()}
    ${ctaRow(bookBtn(), callBtn())}
  </div>
</section>
`,
};
