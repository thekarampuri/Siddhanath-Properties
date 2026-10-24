/**
 * ============================================================
 * SIDDHANATH PROPERTIES — CENTRAL CONFIGURATION
 * ============================================================
 * Replace all placeholder values before going live.
 * Search for "PLACEHOLDER" to find items that need updating.
 * ============================================================
 */

const CONFIG = {
  company: {
    name: "Siddhanath Properties",
    tagline: "Builders & Developers",
    address: "1486, Daji Peth, Near Ram Mandir & Sanga Bond Writer, Solapur – 413005",
    city: "Solapur, Maharashtra",
    email: "info@siddhanathproperties.com", // PLACEHOLDER — update email
    established: "2015", // PLACEHOLDER — update if different
  },

  contacts: [
    { name: "Rakesh Sanga", phone: "9921029149", role: "Director" },
    { name: "Umesh Sanga",  phone: "9850160159", role: "Director" },
  ],

  whatsapp: {
    // Primary WhatsApp number (with country code, no + or spaces)
    number: "919921029149",
    defaultMessage: "Hello, I would like to enquire about a plot at Siddhanath Properties.",
    projectMessages: {
      yuvaraj: "Hello, I would like to enquire about Yuvaraj Premium Open Plots.",
      comingSoon: "Hello, I am interested in your upcoming project. Please share details.",
    },
  },

  projects: [
    {
      id: "yuvaraj-premium",
      name: "Yuvaraj Premium",
      subtitle: "Open Plots",
      location: "Kumbhari–Hotagi Road, Solapur",
      status: "sold-out", // "sold-out" | "coming-soon" | "available"
      natp: true,        // NATP layout approved
      highlight: "N.A.T.P. Approved · 30m Road Touch · Vastu-compliant layout",
      description:
        "A thoughtfully planned open-plot community on the Shri Swaminarayan Gurukul Road, just 800 m from the Akkalkot Highway.",
      features: [
        "LED street lighting",
        "D.P. transformer",
        "Pre-cast compound wall",
        "Internal drainage line",
        "Landscaped greens",
        "Children's play park",
      ],
      gat: "Gat No. 238/1/2/2, Kumbhari–Hotagi Road, Shri Swaminarayan Gurukul Road, Dakshina Solapur, Solapur",
      image: "public/3d plot.jpg",         // actual 3D plot image
      sitePhoto: "public/file.png",        // entrance gate photo
    },
    {
      id: "new-project",
      name: "New Venture",               // PLACEHOLDER — update project name
      subtitle: "Open Plots",
      location: "Solapur Region",         // PLACEHOLDER — update location
      status: "coming-soon",
      natp: false,
      highlight: "Details to be announced",
      description:
        "Our next carefully selected land parcel. Register your interest and be the first to receive full details.",
      features: [],
      gat: "",                            // PLACEHOLDER
      image: "public/file.png",
      sitePhoto: "",
    },
  ],

  services: [
    {
      id: "plotting",
      title: "Plot Development",
      icon: "grid",
      description:
        "End-to-end planning, layout design and development of residential plot projects with N.A.T.P. approvals.",
    },
    {
      id: "bond-writing",
      title: "Bond Writing",
      icon: "pen",
      description:
        "Professional property document drafting, sale deeds, agreements and related bond-writing services through Sanga Bond Writer.",
    },
    {
      id: "advisory",
      title: "Land Advisory",
      icon: "map",
      description:
        "Guidance on land selection, legal due diligence and investment potential for buyers and landowners.",
    },
  ],

  social: {
    facebook: "", // PLACEHOLDER
    instagram: "", // PLACEHOLDER
    youtube: "",  // PLACEHOLDER
  },
};

export default CONFIG;
