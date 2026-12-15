import { site } from '../config.mjs';
import { hero, bookBtn, callBtn, quoteBtn, ctaRow, mapBlock, areaList, socialLinks, ctaBand, icon } from '../layout.mjs';

const services = [
  {
    href: '/ceramic-coatings-orlando',
    img: 'ceramic-coating-pouring-on-pad',
    title: 'Ceramic Coating',
    from: 'From $800',
    text: 'System X coatings for long-lasting gloss, UV protection and easier washing.',
  },
  {
    href: '/paint-correction-orlando',
    img: 'polishing-black-c8-corvette-ceramic-coating-prep',
    title: 'Paint Correction',
    from: 'From $400',
    text: 'Machine polishing that removes swirls, light scratches and oxidation.',
  },
  {
    href: '/full-detail',
    img: 'detailing-door-brush-interior-cleaning-portrait',
    title: 'Full Detailing',
    from: 'From $200',
    text: 'Interior, exterior or both, done right in your driveway.',
  },
];

const gallery = [
  ['2023-ram-1500', 'Silver RAM 1500 after a detail'],
  ['2022-jeep-wrangler-unlimited-rubicon', 'Black Jeep Wrangler Rubicon after a detail'],
  ['2018-honda-accord', 'Black Honda Accord after a detail'],
  ['hyundai-sonata-exterior-detail', 'Hyundai Sonata exterior detail'],
  ['exterior-car-detail-lexus-rx350', 'Lexus RX350 exterior detail'],
  ['2020-mazda3', 'Red Mazda3 after paint correction'],
];

export default {
  path: '/',
  out: 'index.html',
  title: 'Mobile Car Detailing Orlando, FL | YM Auto Detailing',
  description:
    'YM Auto Detailing brings ceramic coating, paint correction and full interior & exterior detailing to your home or office in Orlando, FL. Certified System X installer.',
  body: `
${hero({
  eyebrow: 'Exceptional Mobile Detailing Services at Your Doorstep',
  title: 'Premier Vehicle Detailing in Orlando, FL',
  img: 'nsx-hood-after-polish-and-ceramic-coating',
  buttons: [quoteBtn('Get a Quote'), `<a class="btn btn-outline" href="#services">View Our Services</a>`],
})}

<section class="section intro">
  <div class="container narrow center">
    <h2 class="section-title">YM Auto Detailing Brings Mobile Detailing Services to You</h2>
    <p class="lead">At YM Auto Detailing in Orlando, FL, we offer a diverse range of high-quality mobile detailing services, ensuring your vehicle always looks its best. We specialize in multiple vehicle detailing techniques, including <a href="/ceramic-coatings-orlando">ceramic coating</a>, <a href="/paint-correction-orlando">paint correction</a>, and <a href="/full-detail">full detailing</a>, catering to a variety of vehicle types.</p>
    ${ctaRow(callBtn('btn btn-primary'))}
  </div>
</section>

<section class="section section-alt" id="services">
  <div class="container">
    <h2 class="section-title center">Detailing Services at <span class="accent">YM Auto Detailing</span></h2>
    <div class="cards-3">
      ${services
        .map(
          (s) => `
        <a class="service-card" href="${s.href}">
          <img src="/images/${s.img}.webp" alt="" loading="lazy">
          <div class="service-card-body">
            <span class="pill">${s.from}</span>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
            <span class="link-arrow">View pricing →</span>
          </div>
        </a>`,
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="split-body">
      <h2 class="section-title">Experience the Best in Vehicle Care with YM Auto Detailing</h2>
      <p>Ceramic coating is a cutting-edge innovation that provides a layer of defense against environmental contaminants and UV damage, ensuring your vehicle retains its gloss and shine for a prolonged period. Our paint correction service is another critical aspect of our mobile detailing suite. This service includes a comprehensive examination of your vehicle's paintwork, removing any swirls, minor scratches, and oxidation marks, bringing back the original color and shine that your vehicle may have lost over time. The full detailing service at YM Auto Detailing encompasses both the interior and exterior of your vehicle. We leave no stone unturned, attending to every inch of your vehicle to ensure it looks as good as new.</p>
      <p>Recognizing that every vehicle is unique and has distinct detailing requirements, we provide a comprehensive evaluation of your vehicle before beginning any work. This enables us to give an accurate quote, ensuring transparency and customer satisfaction. We extend our services to reach customers in Orlando, Lake Nona, Winter Park, Oviedo, St. Cloud, Lake Mary, Belle Isle, and Longwood. Reach us at <a href="${site.phoneHref}">${site.phone}</a> to schedule your mobile detailing appointment today.</p>
    </div>
    <div class="split-body card">
      <h3 class="card-title">Areas We Service Include:</h3>
      ${areaList()}
      ${quoteBtn('Get a Quote', 'btn btn-primary btn-block')}
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container">
    <h2 class="section-title center">Why Choose YM Auto Detailing?</h2>
    <p class="lead center narrow">While there are various detailing service providers in Orlando, Florida, not all of them offer the convenience and flexibility of mobile detailing. Unlike traditional detailing services, YM Auto Detailing comes to you, saving you time and effort. Here are a few more reasons why YM Auto Detailing stands apart from the local competition.</p>
    <div class="cards-3">
      <div class="feature">
        <div class="feature-icon">${icon.car}</div>
        <h3>Convenience</h3>
        <p>With YM Auto Detailing, you can say goodbye to the hassle of disrupting your busy schedule or spending precious time in traffic. We bring our service directly to your location, whether it's your home, your office, or any other preferred destination. Sit back, relax, and let us take care of all your <a href="/full-detail">vehicle detailing needs</a>, ensuring that your vehicle shines inside and out.</p>
      </div>
      <div class="feature">
        <div class="feature-icon">${icon.sparkle}</div>
        <h3>Comprehensive Service</h3>
        <p>YM Auto Detailing is your ultimate destination for top-notch vehicle care. Our extensive detailing services include professional <a href="/ceramic-coatings-orlando">ceramic coating</a>, expert paint correction, and comprehensive full detailing. We go above and beyond to cater to all your vehicle maintenance needs, leaving your vehicle looking pristine and immaculate.</p>
      </div>
      <div class="feature">
        <div class="feature-icon">${icon.shield}</div>
        <h3>Experienced and Professional</h3>
        <p>YM Auto Detailing is run by an experienced and skilled professional with the expertise and precision to consistently deliver impeccable service quality. We take pride in our commitment to excellence and unwavering dedication to customer satisfaction. When you choose YM Auto Detailing, you choose the best in the business.</p>
      </div>
    </div>
    ${ctaRow(quoteBtn('Get a Quote'))}
  </div>
</section>

<section class="section">
  <div class="container">
    <h2 class="section-title center">Recent Work</h2>
    <div class="gallery">
      ${gallery.map(([img, alt]) => `<figure><img src="/images/${img}.webp" alt="${alt}" loading="lazy"></figure>`).join('')}
    </div>
    <div class="center follow">
      <h3>Follow YM Auto Detailing on Social Media</h3>
      ${socialLinks('social social-lg')}
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="container split">
    <div class="split-body">
      <h2 class="section-title">We Come to You</h2>
      <p>YM Auto Detailing is fully mobile and serves the greater Orlando area, at your home, your office, or anywhere in between. Hours are by appointment only.</p>
      ${ctaRow(bookBtn(), callBtn())}
    </div>
    ${mapBlock()}
  </div>
</section>

${ctaBand()}
`,
};
