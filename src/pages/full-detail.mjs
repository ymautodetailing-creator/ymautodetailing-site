import { hero, quoteBtn, bookBtn, ctaRow, tiers, checklist, faq, faqSchema, split, ctaBand, icon } from '../layout.mjs';

const interior = [
  'Vacuum floors and trunk area',
  'Wipe down vinyl or plastic floor mats',
  'Vacuum cloth seats',
  'Clean console, cup holders, crevices and vents',
  'Clean dash and UV protect',
  'Clean all interior trim and plastics',
  'Clean door jambs',
  'Clean glass inside and out',
  'Clean vehicle headliner',
  'Deep clean and condition leather seats',
];
const exterior = [
  'Scratch free wash',
  'Hand wash wheels and tires',
  'Decontaminate paint to remove minor bugs/tar/grime',
  'Decontaminate remaining impurities with clay-bar',
  'Apply no-sling tire dressing',
  'Apply paint sealant',
];
const ceramicUpgrade = 'Upgrade to entry level <a href="/ceramic-coatings-orlando">ceramic coating</a> (better than sealant)';

const addOns = `
  <div class="addons">
    <h4>Add On:</h4>
    <dl>
      <div><dt>Cloth Seat Shampoo / Water Extraction</dt><dd>$100</dd></div>
      <div><dt>Carpet Shampoo / Water Extraction</dt><dd>$100</dd></div>
      <div><dt>Shampoo Both</dt><dd>$150</dd></div>
      <div><dt>Clean Baby Car Seat</dt><dd>$20</dd></div>
    </dl>
  </div>`;

const extras = [
  {
    img: 'before-headlight-restoration',
    title: 'Headlight Restoration',
    price: 'Starting at $80',
    text: 'Over time, headlights can become foggy or yellowed due to oxidation, significantly reducing visibility at night and during poor weather conditions. We use high-grade materials and proven techniques to restore your headlights to their original clarity and brightness.',
  },
  {
    img: 'supra-engine-bay-detail',
    title: 'Engine Detailing',
    price: 'Starting at $50',
    text: 'YM Auto Detailing utilizes advanced techniques and high-quality products to ensure your engine is exceptionally clean and well-maintained. Our engine detailing service not only improves visual aesthetics but also targets the removal of grime and debris that can impact performance.',
  },
  {
    img: 'renew-concealment',
    title: '9 Month System X Renew Sealant',
    price: 'Starting at $50',
    text: 'Our specially formulated sealant ensures that your vehicle maintains its shine and luster, safeguarding it against harsh weather and road conditions for up to 9 months.',
  },
];

const faqs = [
  ['How long does a full vehicle detailing service usually take at YM Auto Detailing?', 'At YM Auto Detailing, we prioritize quality and precision over speed. As such, the duration of a full vehicle detailing service can vary depending on the size and condition of the vehicle. However, we are highly efficient and strive to provide a top-notch service in a timely manner. What\'s more, as a mobile detailing company, we bring our services right to your doorstep, ensuring ultimate convenience. This means you can carry on with your day while we diligently work on rejuvenating your vehicle.'],
  ['Do you offer specialized detailing services for luxury or classic cars?', "Absolutely! At YM Auto Detailing, we offer specialized detailing services tailored to suit all types of vehicles. Whether it's a brand new luxury car, a vintage classic, or a well-loved used vehicle, YM Auto Detailing is equipped with the necessary skills and tools to provide the highest level of care. We understand the unique requirements of different vehicles and adapt our techniques accordingly to ensure optimal results. No matter the make, model, or age of your vehicle, you can trust YM Auto Detailing to deliver an exceptional detailing service."],
  ['How often should I get a full vehicle detailing service for my vehicle?', 'The frequency of full vehicle detailing services is largely dependent on your vehicle usage, parking conditions, and personal preference. However, as a general rule of thumb, we recommend a full vehicle detailing service at YM Auto Detailing every three to four months. Regular detailing not only maintains the aesthetic appeal of your vehicle but also extends its lifespan by protecting it from harmful elements.'],
  ['Does the steam cleaning process in interior detailing service eliminate odors?', "Yes, our steam cleaning process effectively eliminates odors and other common contaminants that can accumulate in your vehicle's interior. The high-temperature steam penetrates deep into fabric fibers, breaking down and removing stubborn pet hair and unpleasant odors. However, it's important to note that the extent of contamination can affect both the pricing and the turnaround time for our interior detailing service. Heavier contamination may require more extensive cleaning and, thus, could incur additional costs and extend the time required to complete the service. At YM Auto Detailing, we're committed to providing you with the highest level of service and will always communicate any potential changes to cost or timing upfront."],
];

export default {
  path: '/full-detail',
  out: 'full-detail.html',
  title: 'Full Vehicle Detailing Orlando, FL | YM Auto Detailing',
  description:
    'Mobile full detailing in Orlando, FL: interior, exterior or both. Full Detail from $200, Interior Only from $150, Exterior Only from $100. We come to you.',
  schema: [faqSchema(faqs)],
  body: `
${hero({
  eyebrow: 'Bring Back the New Car Feeling',
  title: 'The Best Vehicle Detailing in Orlando, FL',
  img: 'detailing-door-brush-interior-cleaning',
  buttons: [quoteBtn('Schedule Service'), `<a class="btn btn-outline" href="#packages">View Packages</a>`],
})}

<section class="section intro">
  <div class="container narrow center">
    <h2 class="section-title">Trust YM Auto Detailing to Take Care of Your Vehicle</h2>
    <p class="lead">While we do offer interior and exterior detailing as separate packages, why not indulge your vehicle in a comprehensive makeover? Our full vehicle detailing package is the epitome of quality and precision. From vacuuming and steam cleaning to leather treatment and odor elimination, we care for every tiny detail. And because we're a mobile detailing company, we come to you, at home, at work, or anywhere in Orlando, FL.</p>
  </div>
</section>

<section class="section section-alt" id="packages">
  <div class="container">
    <h2 class="section-title center">Detailing Services</h2>
    <p class="notice">Prices listed are starting prices. Prices may increase due to excessive dirt and/or staining. A final price will be given upon inspection and prior to the service being performed.</p>
    <div class="packages packages-3">
      <article class="package featured">
        <span class="ribbon">Most Popular</span>
        <h3>Full Detail</h3>
        <p class="starting">Starting at:</p>
        ${tiers([200, 240, 280])}
        <h4>Interior</h4>
        ${checklist(interior)}
        <h4>Exterior</h4>
        ${checklist([...exterior.slice(0, 5), 'Apply paint sealant (lasts 2–3 months)', ceramicUpgrade])}
        ${addOns}
        ${bookBtn('Book Now', 'btn btn-primary btn-block')}
      </article>
      <article class="package">
        <h3>Interior Only</h3>
        <p class="starting">Starting at:</p>
        ${tiers([140, 160, 180])}
        <h4>This service includes:</h4>
        ${checklist(interior)}
        ${addOns}
        ${bookBtn('Book Now', 'btn btn-primary btn-block')}
      </article>
      <article class="package">
        <h3>Exterior Only</h3>
        <p class="starting">Starting at:</p>
        ${tiers([100, 125, 150])}
        <h4>This service includes:</h4>
        ${checklist([...exterior, ceramicUpgrade])}
        ${bookBtn('Book Now', 'btn btn-primary btn-block')}
      </article>
    </div>

    <h2 class="section-title center addon-title">Additional Add-On Services</h2>
    <div class="cards-3">
      ${extras
        .map(
          (e) => `
        <article class="extra">
          <img src="/images/${e.img}.webp" alt="${e.title}" loading="lazy">
          <div class="extra-body">
            <h3>${e.title}</h3>
            <p class="price-tag">${e.price}</p>
            <p>${e.text}</p>
            ${bookBtn('Book Now', 'btn btn-outline btn-sm')}
          </div>
        </article>`,
        )
        .join('')}
    </div>
  </div>
</section>

${split({
  img: 'leather-seat-cleaning-after',
  alt: 'Leather seats after deep cleaning and conditioning',
  body: `
    <h2 class="section-title">Redefining Vehicle Detailing Standards in Orlando, FL</h2>
    <p>At YM Auto Detailing, we pride ourselves in using advanced tools and innovative techniques that set us apart in the vehicle detailing industry. Based in Orlando, FL, we are committed to elevating each detailing service we provide, ensuring unmatched quality and precision. We are equipped with industry-leading equipment and use superior methods to rejuvenate your vehicle, delivering an experience that transcends conventional detailing.</p>`,
})}

${split({
  img: 'wagoneer-interior-detail-leather-cleaning',
  alt: 'Wagoneer interior during a steam cleaning detail',
  reverse: true,
  tall: true,
  body: `
    <h2 class="section-title">Revolutionizing Cleanliness: Innovative Steam Cleaning Services</h2>
    <p>Steam cleaning is a powerful tool in our arsenal at YM Auto Detailing, particularly when it comes to thoroughly cleaning your vehicle's interior. It penetrates deep into the fabric and carpet fibers, effectively dislodging stubborn dirt, grime, and stains. Moreover, steam cleaning efficiently kills bacteria, germs, dust mites, and other allergens that are often overlooked but can accumulate over time.</p>
    <p>With steam cleaning included with your interior detailing service, you're not just ensuring a visibly cleaner vehicle but also a healthier environment for you and your passengers. It's about more than just aesthetics: it's about creating a fresher, more sanitary space.</p>
    ${ctaRow(bookBtn('Make an Appointment'))}`,
})}

${split({
  img: 'audi-etron-exterior-detail-ceramic-coating',
  alt: 'Audi e-tron after an exterior detail with ceramic coating',
  tall: true,
  body: `
    <h2 class="section-title">A Built-In Upgrade with Every Service</h2>
    <p>The exterior detailing service at YM Auto Detailing is engineered to give your vehicle a radiant shine and ensure the longevity of the detailing job. We are thrilled to offer an upgrade to a ceramic coating as part of our exterior detailing service. Ceramic coating is renowned for its exceptional hydrophobic properties and durability, acting as an extra layer against environmental damage, dirt, and grime.</p>
    <p>This upgrade doesn't just elevate the overall shine of your vehicle's exterior; it significantly extends the life of the detail, ensuring that your vehicle maintains its impressive luster for a prolonged period.</p>
    ${ctaRow(bookBtn('Schedule an Appointment'))}`,
})}

<section class="section section-alt">
  <div class="container">
    <h2 class="section-title center">Expert in Florida Vehicle Care</h2>
    <p class="lead center narrow">Floridian elements are notorious for their excessive wear and tear on vehicles. Our exterior detailing service is specifically designed to prepare your vehicle to withstand Florida's harsh weather conditions.</p>
    <div class="cards-3">
      <div class="feature"><div class="feature-icon">${icon.sun}</div><h3>Sun Protection</h3><p>Florida is known for its intense sunshine. Our ceramic coating and sealant options serve as a barrier against harmful ultraviolet rays, preventing fading and cracking of your vehicle's paintwork.</p></div>
      <div class="feature"><div class="feature-icon">${icon.rain}</div><h3>Rain Guard</h3><p>Ceramic coating is hydrophobic, meaning it repels water. In Florida's frequent downpours, this helps water bead and roll off your vehicle's surface, reducing the risk of rust and keeping your vehicle looking its best.</p></div>
      <div class="feature"><div class="feature-icon">${icon.wave}</div><h3>Salt-Resistance</h3><p>Living near the coast means exposure to salt air, which can corrode your vehicle's exterior. Our ceramic coating and paint sealant help guard against salt damage.</p></div>
    </div>
    ${ctaRow(quoteBtn('Get a Quote'))}
  </div>
</section>

${faq('Frequently Asked Questions About Full Vehicle Detailing Services', faqs)}

${ctaBand()}
`,
};
