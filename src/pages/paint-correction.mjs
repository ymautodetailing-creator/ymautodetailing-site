import { site } from '../config.mjs';
import { hero, quoteBtn, callBtn, bookBtn, ctaRow, tiers, checklist, faq, faqSchema, split, ctaBand } from '../layout.mjs';

const base = [
  'Two bucket hand wash',
  'Hand wash wheels and tires',
  'Decontaminate paint to remove minor bugs/tar/grime',
  'Decontaminate remaining impurities with clay-bar',
];
const upgrade = 'Upgrade to <a href="/ceramic-coatings-orlando#packages">ceramic coating</a> (better than sealant)';

const faqs = [
  ["Does paint correction remove my vehicle's clear coat?", "No, paint correction does not remove your vehicle's clear coat. At YM Auto Detailing, we employ safe, professional techniques that work to restore and beautify the clear coat without damaging it. Our process involves polishing the clear coat to remove imperfections and enhance its shine rather than removing it. It's important to note that while paint correction can effectively address minor surface scratches and swirl marks, deeper scratches that penetrate the clear coat may require more intensive repairs."],
  ['Can a ceramic coating be included with a paint correction service?', "Absolutely! At YM Auto Detailing, we highly recommend opting for a ceramic coating after your paint correction service. This coating offers added protection to your vehicle's exterior, guarding against UV damage, oxidation, and chemical stains. It also enhances the shine of your vehicle's paint, providing a glossy, mirror-like finish that lasts. Moreover, ceramic coating makes your vehicle easier to clean and maintain, as dirt and grime are less likely to stick to the treated surface. If you want to ensure your vehicle's paint correction stands up to the elements of Orlando, FL, a ceramic coating is an excellent addition to your service."],
  ['Can paint correction be done on a new vehicle?', "Yes, paint correction can be beneficial for new vehicles as well. While you might expect a brand-new vehicle to have perfect paint, this is often not the case. Vehicles can acquire swirls, scratches, and other imperfections during the manufacturing, transportation, or dealership preparation processes. At YM Auto Detailing, we can enhance your new vehicle's appearance and protect its paint from future damage with our professional paint correction services. It's never too soon to give your vehicle the care it deserves."],
];

export default {
  path: '/paint-correction-orlando',
  out: 'paint-correction-orlando.html',
  title: 'Paint Correction Orlando, FL | YM Auto Detailing',
  description:
    'Mobile paint correction in Orlando, FL. Remove swirls, scratches and oxidation. Level 1 Paint Enhancement from $395, Level 2 Paint Correction from $695.',
  schema: [faqSchema(faqs)],
  body: `
${hero({
  eyebrow: 'Erase the Past, Embrace the Shine',
  title: 'Flawless Paint Correction Services in Orlando, FL',
  img: 'polishing-black-c8-corvette-ceramic-coating-prep',
  buttons: [quoteBtn('Schedule Service'), `<a class="btn btn-outline" href="#packages">View Packages</a>`],
})}

<section class="section intro">
  <div class="container narrow center">
    <h2 class="section-title">Your Journey to a Perfect Finish Begins with YM Auto Detailing</h2>
    <p class="lead">YM Auto Detailing specializes in providing top-tier paint correction services. Our mobile-based service for the Orlando, FL area is designed to erase imperfections from your vehicle's surfaces and deepen its original shine. When you choose us, you're not only choosing a service, you're choosing a partner dedicated to breathtaking results.</p>
  </div>
</section>

<section class="section section-alt" id="packages">
  <div class="container">
    <h2 class="section-title center">Paint Correction Packages</h2>
    <p class="center muted">Starting prices. Final price is confirmed after an in-person evaluation of your vehicle.</p>
    <div class="packages">
      <article class="package">
        <h3>Level 1 Paint Enhancement</h3>
        <p class="starting">Starting at:</p>
        ${tiers([400, 500, 600])}
        <h4>This service includes:</h4>
        ${checklist([...base, '1 step (or stage) polishing', 'We aim for 50%+ defect removal', 'Includes paint sealant', upgrade])}
        ${bookBtn('Schedule Online Now', 'btn btn-primary btn-block')}
      </article>
      <article class="package featured">
        <span class="ribbon">Most Correction</span>
        <h3>Level 2 Paint Correction</h3>
        <p class="starting">Starting at:</p>
        ${tiers([700, 800, 900])}
        <h4>This service includes:</h4>
        ${checklist([...base, '2 step (or stage) compound and polish', 'We aim for 90%+ defect removal', 'Includes paint sealant', 'Apply no-sling tire dressing', upgrade])}
        ${bookBtn('Schedule Online Now', 'btn btn-primary btn-block')}
      </article>
    </div>
  </div>
</section>

${split({
  img: 'c8-corvette-paint-correction-ceramic-coating',
  alt: 'Black C8 Corvette after paint correction and ceramic coating',
  body: `
    <h2 class="section-title">Reinvigorating All Types of Vehicles</h2>
    <p>Our paint correction process is much more than a simple wash and wax. It involves a meticulous step-by-step procedure to eliminate minor scratches, swirls, and other imperfections that keep your vehicle from looking its best. Whether your vehicle is new or a beloved classic, we aim to make it look like it just rolled off the showroom floor.</p>
    <p>Our dedication extends beyond the task; we're committed to your complete satisfaction. Remember, we are mobile-based and flexible to meet you wherever needed in the Orlando, FL area. Let the journey to a perfect finish begin with YM Auto Detailing.</p>`,
})}

<section class="section section-alt">
  <div class="container">
    <h2 class="section-title center">A Detailed Process for Unmatched Results</h2>
    <ol class="steps">
      <li><h3>Evaluate</h3><p>Our paint correction process begins with a detailed evaluation of your vehicle's exterior. We inspect for various types of paint damage, such as swirls, scratches, and oxidation, using high-quality tools and techniques to identify areas that require our expert attention.</p></li>
      <li><h3>Wash &amp; Decontaminate</h3><p>We initiate the correction process with a thorough wash to remove any dust and debris. This stage is crucial as it gives us a clean slate to work on. Next, we use clay bars to remove any bonded contaminants, ensuring a smoother finish.</p></li>
      <li><h3>Machine Polish</h3><p>The heart of our service. Utilizing top-grade compounds, we meticulously buff your vehicle's exterior, working in stages to gradually eliminate imperfections and restore the paint's original luster for the deepest shine and the smoothest finish.</p></li>
      <li><h3>Protect</h3><p>After polishing, we apply a protective sealant to guard your newly restored shine against the elements. Upgrading to a ceramic coating at this time ensures your paint correction withstands the elements of Orlando, FL.</p></li>
    </ol>
    <p class="center narrow">Every step of our process is conducted with the utmost care and attention to detail, ensuring a flawless finish. For high-quality paint correction services in Orlando, FL, schedule an appointment online today! We're here to help enhance your vehicle's aesthetic appeal and safeguard it for the future.</p>
    ${ctaRow(quoteBtn('Get a Quote'))}
  </div>
</section>

${split({
  img: 'chevrolet-tahoe',
  alt: 'Chevrolet Tahoe after paint correction',
  reverse: true,
  tall: true,
  body: `
    <h2 class="section-title">Does Your Vehicle Need Paint Correction Service?</h2>
    <p>At YM Auto Detailing, we understand that it's not always clear when your vehicle might need a paint correction service. Damage to your vehicle's paint can be subtle and easy to overlook. Here's a checklist to help you spot the signs:</p>
    <ul class="signs">
      <li><strong>Visible Scratches:</strong> If your vehicle has visible scratches, it's a clear indicator that paint correction may be beneficial. Deep scratches might require more intensive repair, but minor ones can be treated effectively with our service.</li>
      <li><strong>Swirl Marks:</strong> Swirls are circular microscopic scratches on the paint surface, usually caused by improper car washing or drying techniques. If you notice these under direct sunlight or a bright light, it's time to consider paint correction.</li>
      <li><strong>Oxidation:</strong> Over time, exposure to sun and weather can cause the paint to oxidize, leading to a dull, faded appearance. Our paint correction service can restore its original shine.</li>
      <li><strong>Etching/Stains:</strong> Bird droppings, acid rain, or hard water may leave etchings or stains on the paint surface. Paint correction can help reverse these effects.</li>
      <li><strong>Holograms:</strong> These are buffer trails caused by improper machine polishing. If your vehicle has a rippled or distorted reflection, you're likely dealing with holograms, which our service can rectify.</li>
    </ul>
    <p>Don't let minor imperfections rob your vehicle of its shine. Reach out to us at <a href="${site.phoneHref}">${site.phone}</a>.</p>
    ${ctaRow(quoteBtn('Book Service'), callBtn())}`,
})}

${faq('Frequently Asked Questions About Paint Correction', faqs)}

${ctaBand('Bring Back That Showroom Shine')}
`,
};
