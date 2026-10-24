// ============================================================
// CENTRAL CONFIG — update all PLACEHOLDER values before launch
// ============================================================

export const CONFIG = {
  company: {
    name: 'Siddhanath Properties',
    tagline: 'Builders & Developers',
    address: '1486, Daji Peth, Near Ram Mandir & Sanga Bond Writer, Solapur – 413005',
    city: 'Solapur, Maharashtra',
    email: 'info@siddhanathproperties.com', // PLACEHOLDER
    established: '2015', // PLACEHOLDER — verify
  },
  contacts: [
    { name: 'Rakesh Sanga', phone: '+91 99210 29149', raw: '919921029149', role: 'Director' },
    { name: 'Umesh Sanga',  phone: '+91 98501 60159', raw: '919850160159', role: 'Director' },
  ],
  whatsapp: {
    primary: '919921029149',
    default: 'Hello, I would like to enquire about a plot at Siddhanath Properties.',
    upcoming: 'Hello, I am interested in your upcoming project. Please share details.',
    yuvaraj:  'Hello, I would like to enquire about Yuvaraj Premium Open Plots.',
  },
  nav: [
    { label: 'Home',        href: '#home'          },
    { label: 'Projects',    href: '#projects'      },
    { label: 'Master Plan', href: '#plot-explorer' },
    { label: 'Leadership',  href: '#leadership'    },
    { label: 'Services',    href: '#services'      },
    { label: 'Contact',     href: '#contact'       },
  ],
  projects: [
    {
      id: 'yuvaraj',
      name: 'Yuvaraj Premium',
      subtitle: 'Open Plots',
      location: 'Kumbhari–Hotagi Road, Solapur',
      status: 'sold-out',
      highlight: 'N.A.T.P. Approved · 30m Road Touch · Vastu Layout · Bank Loan',
      description:
        'A thoughtfully planned open-plot community on Shri Swaminarayan Gurukul Road, just 800 m from the Akkalkot Highway — with full infrastructure delivered before handover.',
      features: ['LED Street Lights', 'D.P. Transformer', 'Compound Wall', 'Drainage', 'Landscaped Greens', 'Play Park'],
      image: '/3d plot.jpg',
      gate: '/file.png',
    },
    {
      id: 'new-venture',
      name: 'New Venture',             // PLACEHOLDER
      subtitle: 'Open Plots',
      location: 'Solapur Region',       // PLACEHOLDER
      status: 'coming-soon',
      highlight: 'Details to be announced',
      description:
        'Our next carefully selected land parcel. Register your interest to be the first to receive full details, layout plans and pricing when we launch.',
      features: [],
      image: '/file.png',
      gate: '',
    },
  ],
  services: [
    {
      id: 'plotting',
      title: 'Plot Development',
      desc: 'End-to-end planning, layout design and infrastructure delivery with N.A.T.P. approvals and vastu-compliant design.',
    },
    {
      id: 'bond',
      title: 'Bond Writing',
      desc: 'Professional property document drafting — sale deeds, agreements, gift deeds — through Sanga Bond Writer, Solapur.',
    },
    {
      id: 'advisory',
      title: 'Land Advisory',
      desc: 'Guidance on land selection, legal due diligence and investment potential for buyers and development partners.',
    },
  ],
  faqs: [
    {
      q: 'What is N.A.T.P. approval and why does it matter?',
      a: 'N.A.T.P. (Non-Agricultural To Plotted) approval means the land has been legally converted from agricultural use and the plot layout has been sanctioned — making it eligible for bank loans and residential ownership.',
    },
    {
      q: 'Is Yuvaraj Premium still available for purchase?',
      a: 'No. All plots in Yuvaraj Premium have been sold. Please register your interest in our upcoming project via WhatsApp.',
    },
    {
      q: 'What documents are needed to purchase a plot?',
      a: 'Typically: Aadhaar, PAN, address proof and bank details. Our Sanga Bond Writer team handles the full documentation from agreement to registration.',
    },
    {
      q: 'Can I avail a bank loan to purchase a plot?',
      a: 'Yes. Our N.A.T.P.-approved layouts are bank loan eligible. We help connect buyers with the right banks and documentation.',
    },
    {
      q: 'What bond-writing services do you offer?',
      a: 'Sanga Bond Writer offers sale deeds, agreements to sell, gift deeds, power of attorney, partition deeds and more. Contact us for a consultation.',
    },
  ],
  milestones: [
    { year: 'Est. 2015', title: 'Founded',                  desc: 'Siddhanath Properties established in Solapur with a mission for honest land development.' },
    { year: 'First Project', title: 'First Plotting Layout', desc: 'Launched our inaugural N.A.T.P.-approved plotting project with full legal clarity.' },
    { year: 'Yuvaraj',  title: 'Landmark Sold Out',         desc: 'Yuvaraj Premium — every plot sold to happy landowners on Kumbhari–Hotagi Road.' },
    { year: 'Now',      title: 'Next Chapter',              desc: 'A new project is being planned. Register your interest to be the first to know.' },
  ],
}

export function waLink(msg) {
  return `https://wa.me/${CONFIG.whatsapp.primary}?text=${encodeURIComponent(msg)}`
}
