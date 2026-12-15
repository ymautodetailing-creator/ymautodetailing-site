import { site } from '../config.mjs';
import { hero, quoteBtn, bookBtn, callBtn, ctaRow, tiers, checklist, faq, faqSchema, split, ctaBand, icon } from '../layout.mjs';

const prep = [
  'Two bucket hand wash',
  'Hand wash wheels and tires',
  'Decontaminate paint',
  'Decontaminate remaining impurities with clay-bar',
  'Level 1 Paint Enhancement',
];

const faqs = [
  ['What is a ceramic coating?', "Ceramic coating, a liquid polymer, is meticulously applied by hand to the exterior of a vehicle. Through a chemical bonding process with the factory paint, it forms a durable layer that shields against various environmental elements, such as UV rays, oxidation, and contaminants. This advanced coating enhances the vehicle's gloss and provides long-lasting protection, ensuring a pristine, well-maintained appearance for years."],
  ['Will a ceramic coating harm the exterior of the vehicle?', "Absolutely not. In fact, a ceramic coating enhances the exterior of the vehicle. It provides a protective layer over the factory paint, shielding it from various environmental factors like UV rays, bird droppings, and acid rain. At YM Auto Detailing, we use System X ceramic coating, renowned for its superior quality and longevity. It's a safe, effective way to maintain your vehicle's aesthetic appeal and protect it from potential damage."],
  ['Will a ceramic coating change the color of my paintwork?', "No. Ceramic coating enhances the depth and clarity of your vehicle's paintwork but does not alter its original color. It forms a transparent protective layer that brings out the richness of the paint beneath. You will notice a glossier finish, but the base color of your vehicle will remain the same. At YM Auto Detailing in Orlando, FL, we ensure that our application of the System X ceramic coating enhances the visual appeal of your vehicle without changing its fundamental look."],
  ['Does a ceramic coating need to be reapplied?', "Yes, ceramic coatings do need to be reapplied, but not very frequently. The longevity of a ceramic coating largely depends on the type of coating applied, the vehicle's usage, and how well it is maintained. However, for optimum performance and visual appeal, we recommend having the coating inspected by professionals like us at least once a year. If required, a fresh coat can be reapplied to ensure your vehicle continues to stay protected and looks as good as new."],
];

export default {
  path: '/ceramic-coatings-orlando',
  out: 'ceramic-coatings-orlando.html',
  title: 'Professional Ceramic Coating Orlando, FL | YM Auto Detailing',
  description:
    'System X ceramic coating in Orlando, FL. Crystal+ (2 years) from $800 and Phantom 2K (lifetime warranty) from $1,600. Mobile service by a certified System X installer.',
  schema: [faqSchema(faqs)],
  body: `
${hero({
  eyebrow: 'Keep Your Vehicle Shining',
  title: 'Ceramic Coating Services in Orlando, FL',
  img: 'ceramic-coating-pouring-on-pad',
  buttons: [quoteBtn('Schedule Service'), `<a class="btn btn-outline" href="#packages">View Packages</a>`],
})}

<section class="section intro">
  <div class="container narrow center">
    <h2 class="section-title">Redefine Your Ride with YM Auto Detailing's Ceramic Coating</h2>
    <p class="lead">At YM Auto Detailing located in Orlando, FL, we specialize in providing top-tier ceramic coating services that give your vehicle an extra boost of shine and gloss. YM Auto Detailing utilizes ceramic coating to deliver a finish that is not only visually stunning but also highly resilient.</p>
  </div>
</section>

<section class="section section-alt" id="packages">
  <div class="container">
    <h2 class="section-title center">Ceramic Coating Packages</h2>
    <p class="center muted">Starting prices. Final price is confirmed after an in-person evaluation of your vehicle.</p>
    <div class="packages">
      <article class="package">
        <div class="package-head">
          <img src="/images/crystal-700.webp" alt="System X Crystal+ ceramic coating" loading="lazy" width="120" height="120">
          <div>
            <h3>System X Crystal+ <span class="accent">(2 Years)</span></h3>
            <p class="turnaround">${icon.clock} Turnaround: approximately 1 day</p>
          </div>
        </div>
        <p class="starting">Starting at:</p>
        ${tiers([800, 1000, 1200])}
        <p>This package uses a high-quality ceramic coating that enhances gloss, adds durable paint protection, and offers self-cleaning properties that make maintenance easier for up to 3 years.</p>
        <h4>This service includes:</h4>
        ${checklist([...prep, 'Application of ceramic coating to paintwork', 'Headlights and taillights coated'])}
        <p class="optional"><strong>Optional:</strong> Upgrade to Level 2 paint correction: $300</p>
        ${quoteBtn('Get a Quote', 'btn btn-primary btn-block')}
      </article>

      <article class="package featured">
        <span class="ribbon">Best Protection</span>
        <div class="package-head">
          <img src="/images/phanom-01.webp" alt="System X Phantom 2K ceramic coating" loading="lazy" width="120" height="120">
          <div>
            <h3>System X Phantom 2K <span class="accent">(Lifetime)</span></h3>
            <p class="turnaround">${icon.clock} Turnaround: approximately 2 days</p>
          </div>
        </div>
        <p class="starting">Starting at:</p>
        ${tiers([1600, 1800, 2000])}
        <p>This package features the best ceramic coating on the market that delivers intense gloss, superior slickness, and long-lasting paint protection. It's designed to enhance shine while maintaining exceptional durability and gloss retention over time.</p>
        <p>For matte paint or matte PPF, we use a specialized ceramic coating formulated to protect and preserve the original satin or matte finish without adding unwanted shine.</p>
        <h4>This service includes:</h4>
        ${checklist([...prep, 'Lifetime warranty (see detailer for information)', 'Application of ceramic coating to paint and bodywork', 'Windshield coated', 'Headlights and taillights coated', 'Registered with Carfax'])}
        <p class="optional"><strong>Optional:</strong> Upgrade to Level 2 paint correction: $300<br><strong>Optional:</strong> Upgrade for wheels: contact for pricing</p>
        ${quoteBtn('Get a Quote', 'btn btn-primary btn-block')}
      </article>
    </div>

    <h2 class="section-title center addon-title">Additional Add-On Service</h2>
    <article class="addon-wide">
      <img src="/images/red-interior-ceramic.webp" alt="Red leather interior after ceramic coating" loading="lazy">
      <div>
        <h3>System X Leather Seat Ceramic Coating</h3>
        <p class="price-tag">$250</p>
        <p>System X LVP provides exceptional, long-lasting protection for your interior surfaces. With a durable 3-year lifespan, this advanced ceramic coating guards against spills, stains, wear, and UV damage, while maintaining the pristine look of your leather/vinyl seats. Easy to clean and highly resistant to daily use, it enhances your vehicle's leather with lasting elegance and effortless maintenance.</p>
        ${quoteBtn('Get a Quote')}
      </div>
    </article>
  </div>
</section>

${split({
  img: '2023-ram-1500',
  alt: 'Silver RAM 1500 after ceramic coating',
  tall: true,
  body: `
    <h2 class="section-title">High Standard Products and Service</h2>
    <p>System X ceramic coating is renowned for its superior quality and longevity, creating a hard, durable, glossy layer over the vehicle's paint surface. This ceramic coating can withstand various environmental factors such as bird droppings, UV rays, and acid rain, and also offers an impressive level of shine and ease all vehicle owners appreciate.</p>
    <p>One of the distinguishing features of YM Auto Detailing is our commitment to convenience. As a completely mobile business, we bring our services right to your doorstep. Whether at your home or your workplace, we will deliver the highest quality of products and services, ensuring your vehicle gets the care it deserves. For exceptional ceramic coating services in Orlando, FL, don't hesitate to reach out to us at <a href="${site.phoneHref}">${site.phone}</a>.</p>
    ${ctaRow(callBtn('btn btn-primary'))}`,
})}

${split({
  img: 'interior-ceramic-suede',
  alt: 'Suede interior protected with ceramic coating',
  reverse: true,
  body: `
    <h2 class="section-title">Ceramic Coatings: Not Just for Exteriors</h2>
    <p>In addition to our exterior services, YM Auto Detailing also offers interior ceramic coating as an add-on service. Our interior ceramic coating protects your vehicle's interiors from everyday wear and tear, helping to maintain the pristine condition of your seats, dashboard, and other surfaces. It acts as a barrier against spills, stains, and UV damage, keeping your interiors looking fresh and new for a longer time.</p>
    <p>This service is especially beneficial for those who value maintaining the inside of their vehicle as much as the outside. For an all-round protective solution, consider adding our interior ceramic coating service to your package.</p>
    ${ctaRow(bookBtn())}`,
})}

<section class="section section-alt">
  <div class="container">
    <h2 class="section-title center">The Benefits of Ceramic Coating</h2>
    <p class="center lead">We've curated a list to help you understand what a ceramic coating can and can't do for your vehicle.</p>
    <div class="can-cant">
      <div class="card">
        <h3 class="can">${icon.check} What Ceramic Coating Can Do</h3>
        <ol>
          <li><strong>Enhances Visual Appeal:</strong> It adds an extra layer of shine and gloss to your vehicle, enhancing its overall aesthetic appeal.</li>
          <li><strong>Prevents Oxidation:</strong> Ceramic coating can protect your vehicle's paint from oxidizing, preventing it from fading and bearing a dull look.</li>
          <li><strong>Chemical Resistance:</strong> It can withstand a significant amount of chemical compounds without deteriorating, maintaining your vehicle's pristine condition.</li>
          <li><strong>Ease of Cleaning:</strong> With a ceramic coating applied, dirt and grime find it hard to stick to your vehicle, making it easier to clean and maintain.</li>
        </ol>
      </div>
      <div class="card">
        <h3 class="cant">${icon.x} What Ceramic Coating Can't Do</h3>
        <ol>
          <li><strong>Prevent Deep Scratches:</strong> Ceramic coating cannot provide protection against deep scratches or chips from rocks or road debris.</li>
          <li><strong>Self-Heal:</strong> Ceramic coatings do not have self-healing properties. If the coating gets damaged, it would require professional attention.</li>
          <li><strong>Eliminate the Need for Washing:</strong> Although ceramic coating makes cleaning your vehicle easier, it does not completely eliminate the need for washing.</li>
          <li><strong>Last Forever:</strong> Even though it lasts longer than traditional wax or paint sealants, ceramic coating isn't permanent. It requires reapplication after a certain period, typically a few years.</li>
          <li><strong>Provide Protection from Dents or Physical Impacts:</strong> Ceramic coating protects the paint, but it does not safeguard against physical impacts or dents.</li>
        </ol>
      </div>
    </div>
    ${ctaRow(quoteBtn('Get a Quote'))}
  </div>
</section>

${faq('Frequently Asked Questions about Ceramic Coatings', faqs)}

${ctaBand('Protect Your Paint for Years', 'Certified System X installer. Mobile service anywhere in the greater Orlando area.')}
`,
};
