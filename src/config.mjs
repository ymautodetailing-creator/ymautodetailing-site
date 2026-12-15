// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS: everything you'd normally want to change lives here.
//  After editing, run `npm run build` (or `npm run deploy`).
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'YM Auto Detailing',
  // Final public URL. Used for canonical links, sitemap and social previews.
  url: 'https://www.ymautodetailing.com',

  // Keep this FALSE while the site lives on a *.pages.dev preview address.
  // While false, search engines are told not to index the copy, so it can't
  // compete with the live site. Flip to true when the real domain points here.
  indexable: false,

  phone: '(407) 779-9257',
  phoneHref: 'tel:+14077799257',
  smsHref: 'sms:+14077799257',
  email: '', // e.g. 'info@ymautodetailing.com' once domain email is set up
  hours: 'By Appointment Only',
  city: 'Orlando',
  region: 'FL',
  geo: { lat: 28.5383, lng: -81.3792 },

  // ── Booking ────────────────────────────────────────────────
  // Every "Schedule Online" button points here. To switch away from Jobber
  // (Square Appointments, Cal.com, etc.), paste that booking link instead.
  bookingUrl:
    'https://clienthub.getjobber.com/client_hubs/5ba41c26-14bb-4e09-9675-04bb70860622/public/work_request/new?source=website',
  bookingLabel: 'Schedule Online',

  // ── Quote form delivery ────────────────────────────────────
  // Free option: get an access key at https://web3forms.com (enter the email
  // that should receive quote requests) and paste it below. Submissions then
  // arrive by email. Leave blank and the form opens a pre-filled text message
  // to the business phone instead (works on phones and on Macs).
  web3formsKey: '',

  social: {
    facebook: 'https://facebook.com/YMAutoDetailing',
    instagram: 'https://instagram.com/YmAutoDetailing',
    youtube: 'https://youtube.com/@ymautodetailing',
    google: 'https://maps.google.com/?cid=41807902537043576',
  },

  // Map shown on Home + Contact. A query map needs no API key.
  mapEmbed:
    'https://maps.google.com/maps?q=YM%20Auto%20Detailing%2C%20Orlando%2C%20FL&z=10&output=embed',

  certification: 'Certified System X Installer',

  serviceAreas: [
    'Avalon Park', 'Belle Isle', 'Dr. Phillips', 'Eastwood', 'Lake Mary', 'Lake Nona',
    'Longwood', 'Maitland', 'Oviedo', 'St. Cloud', 'Waterford Lakes', 'Windermere',
    'Winter Park', 'Winter Springs',
  ],

  // ── Reviews ────────────────────────────────────────────────
  // Paste real Google reviews here (copy them from the Google Business Profile).
  // Example: { name: 'Jane D.', text: 'Amazing job on my Tahoe…', rating: 5, source: 'Google' }
  // While this list is empty, the Reviews page links to Google & Facebook instead.
  reviews: [],
};

export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    children: [
      { label: 'Ceramic Coating Pricing', href: '/ceramic-coatings-orlando' },
      { label: 'Paint Correction Pricing', href: '/paint-correction-orlando' },
      { label: 'Detailing Pricing', href: '/full-detail' },
    ],
  },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
];
