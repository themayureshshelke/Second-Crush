const business = {
  name: "The Second Crush",
  legalName: "The Second Crush Catering",
  tagline: "Where Every Bite Becomes A Memory",
  website: "https://www.thesecondcrush.com",
  phoneDisplay: "+91 8421430738",
  phoneHref: "+918421430738",
  whatsappNumber: "918421430738",
  email: "events@thesecondcrush.com",
  instagramUrl: "https://www.instagram.com/sec_ondercrush",
  instagramHandle: "@sec_ondercrush",
  serviceCities: ["Mumbai", "Nagpur", "Akola"],
  formAction: "https://formspree.io/f/xbjnqpkz",
  logo: "/assets/images/secondcrush_favicon.jpeg",
  socialImage: ""
};

const pages = [
  {
    key: "home",
    path: "/",
    title: "Pure Veg Catering in Mumbai, Nagpur & Akola",
    h1: "Pure Veg Catering for Weddings, Parties & Corporate Events",
    isProductionReady: false,
    todos: ["TODO: Complete final homepage hero section and verified copy in Phase 2."]
  },
  {
    key: "wedding",
    path: "/wedding-catering/",
    title: "Pure Veg Wedding Catering in Mumbai, Nagpur & Akola",
    h1: "Pure Veg Wedding Catering for Celebrations",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide verified wedding catering menus and package pricing."]
  },
  {
    key: "corporate",
    path: "/corporate-catering/",
    title: "Corporate Catering in Mumbai, Nagpur & Akola",
    h1: "Pure Veg Corporate Catering & Event Services",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide verified corporate menu packages."]
  },
  {
    key: "birthday",
    path: "/birthday-party-catering/",
    title: "Birthday & Party Catering in Mumbai, Nagpur & Akola",
    h1: "Pure Veg Catering for Birthdays & Parties",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide verified birthday party package details."]
  },
  {
    key: "house",
    path: "/house-function-catering/",
    title: "Pure Veg Catering for House Functions | Mumbai, Nagpur & Akola",
    h1: "Pure Veg Catering for House & Family Functions",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide verified house function catering options."]
  },
  {
    key: "jain",
    path: "/jain-catering/",
    title: "Jain Catering Services in Mumbai, Nagpur & Akola",
    h1: "Jain Catering Services & Custom Menus",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide verified Jain menu specifications."]
  },
  {
    key: "mumbai",
    path: "/mumbai-catering/",
    title: "Catering Services in Mumbai",
    h1: "Pure Veg Catering Services in Mumbai",
    isProductionReady: false,
    todos: [
      "TODO: Business owner to verify exact Mumbai service areas.",
      "TODO: Business owner to provide Mumbai operating details."
    ]
  },
  {
    key: "nagpur",
    path: "/nagpur-catering/",
    title: "Catering Services in Nagpur",
    h1: "Pure Veg Catering Services in Nagpur",
    isProductionReady: false,
    todos: [
      "TODO: Business owner to verify exact Nagpur service areas.",
      "TODO: Business owner to provide Nagpur operating details."
    ]
  },
  {
    key: "akola",
    path: "/akola-catering/",
    title: "Catering Services in Akola",
    h1: "Pure Veg Catering Services in Akola",
    isProductionReady: false,
    todos: [
      "TODO: Business owner to verify exact Akola service areas.",
      "TODO: Business owner to provide Akola operating details."
    ]
  },
  {
    key: "menu",
    path: "/menu/",
    title: "Pure Veg Catering Menu",
    h1: "Pure Veg Catering Menu",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide verified complete menu dish listing."]
  },
  {
    key: "packages",
    path: "/packages/",
    title: "Pure Veg Catering Packages",
    h1: "Pure Veg Catering Packages",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide verified catering package tiers."]
  },
  {
    key: "gallery",
    path: "/gallery/",
    title: "Catering Gallery",
    h1: "Catering Gallery",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide production high-resolution event photography."]
  },
  {
    key: "about",
    path: "/about/",
    title: "About The Second Crush | Pure Veg Catering",
    h1: "About The Second Crush",
    isProductionReady: false,
    todos: ["TODO: Business owner to provide brand story."]
  },
  {
    key: "faq",
    path: "/faq/",
    title: "Pure Veg Catering FAQs",
    h1: "Frequently Asked Questions",
    isProductionReady: false,
    todos: ["TODO: Business owner to verify exact FAQs."]
  },
  {
    key: "contact",
    path: "/contact/",
    title: "Contact The Second Crush | Get a Catering Quote",
    h1: "Contact & Get a Catering Quote",
    isProductionReady: false,
    todos: ["TODO: Verify Formspree endpoint and privacy/consent requirements."]
  }
];

const desktopNav = [
  { label: "Services", href: "/wedding-catering/" },
  { label: "Menu", href: "/menu/" },
  { label: "Packages", href: "/packages/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Locations", href: "/mumbai-catering/" },
  { label: "About", href: "/about/" },
  { label: "FAQ", href: "/faq/" }
];

const mobileNav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/wedding-catering/" },
  { label: "Menus", href: "/menu/" },
  { label: "Packages", href: "/packages/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Locations", href: "/mumbai-catering/" },
  { label: "About", href: "/about/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Contact", href: "/contact/" }
];

const servicePages = pages.filter((page) =>
  ["wedding", "corporate", "birthday", "house", "jain"].includes(page.key)
);

const locationPages = pages.filter((page) =>
  ["mumbai", "nagpur", "akola"].includes(page.key)
);

// Specific natural meta descriptions for each page
const metaDescriptions = {
  home: "Pure vegetarian catering in Mumbai, Nagpur, and Akola with customizable menus, Jain options, live counters, and complete buffet service. Request a catering quote.",
  wedding: "Pure veg wedding catering in Mumbai, Nagpur and Akola with customizable menus, Jain options and event-day catering support. Enquire with The Second Crush.",
  corporate: "Pure veg corporate catering in Mumbai, Nagpur and Akola for business events and gatherings, with customizable menus and Jain options. Request a catering quote.",
  birthday: "Pure veg birthday and party catering in Mumbai, Nagpur and Akola with customizable menus and Jain options. Plan your celebration with The Second Crush.",
  house: "Pure veg catering for house and family functions in Mumbai, Nagpur and Akola, with customizable menus and Jain options. Enquire about your event.",
  jain: "Jain catering options in Mumbai, Nagpur and Akola with pure vegetarian menus designed around Jain dietary requirements. Discuss your event with The Second Crush.",
  mumbai: "Pure veg catering services in Mumbai for weddings, corporate events, and family functions with customizable menus.",
  nagpur: "Pure veg catering services in Nagpur for celebrations, receptions, and gatherings with customizable menus.",
  akola: "Pure veg catering services in Akola for family functions, weddings, and special events with Jain options.",
  menu: "Explore pure vegetarian catering menu categories including welcome drinks, starters, live food stations, main courses, and desserts. Customizable for your event.",
  packages: "Explore Silver, Gold, Diamond, and Royal catering package options. Customized menu and service proposals tailored to your event, guest count, and preferences.",
  gallery: "Visual preview of pure vegetarian catering presentations, food counter setups, and dining arrangements for events across Mumbai, Nagpur, and Akola.",
  about: "Learn about The Second Crush, providing pure vegetarian and Jain catering across Mumbai, Nagpur, and Akola for weddings, corporate events, and family functions.",
  faq: "Frequently asked questions about pure vegetarian catering, Jain menu options, guest headcount requirements, custom menu planning, and quote requests.",
  contact: "Request a custom catering quote for your wedding, corporate event, birthday party, or house function. Contact The Second Crush via phone, email, or WhatsApp."
};

const seoTitles = {
  home: "Pure Veg Catering in Mumbai, Nagpur & Akola | The Second Crush",
  wedding: "Pure Veg Wedding Catering in Mumbai, Nagpur & Akola | The Second Crush",
  corporate: "Pure Veg Corporate Catering in Mumbai, Nagpur & Akola | The Second Crush",
  birthday: "Pure Veg Birthday & Party Catering in Mumbai, Nagpur & Akola | The Second Crush",
  house: "Pure Veg House Function Catering in Mumbai, Nagpur & Akola | The Second Crush",
  jain: "Pure Jain Catering Services in Mumbai, Nagpur & Akola | The Second Crush",
  mumbai: "Pure Veg Catering Services in Mumbai | The Second Crush",
  nagpur: "Pure Veg Catering Services in Nagpur | The Second Crush",
  akola: "Pure Veg Catering Services in Akola | The Second Crush",
  menu: "Pure Veg Catering Menu | The Second Crush",
  packages: "Pure Veg Catering Packages | The Second Crush",
  gallery: "Catering Gallery | The Second Crush",
  about: "About The Second Crush | Pure Veg Catering",
  faq: "Pure Veg Catering FAQs | The Second Crush",
  contact: "Contact The Second Crush | Get a Catering Quote"
};

const seo = Object.fromEntries(
  pages.map((page) => [
    page.key,
    {
      title: seoTitles[page.key] || `${page.title} | ${business.name}`,
      description: metaDescriptions[page.key] || `Pure vegetarian catering services for ${page.title}.`,
      canonical: page.path,
      robots: page.isProductionReady ? "index, follow" : "noindex, follow",
      ogType: "website",
      twitterCard: "summary_large_image",
      isDraft: !page.isProductionReady
    }
  ])
);

const locationVerification = {
  mumbai: {
    city: "Mumbai",
    verifiedServiceAreas: [],
    verifiedOperatingInformation: [],
    realEventExamples: [],
    realPhotos: [],
    realTestimonials: [],
    todos: [
      "TODO: Business owner to verify exact Mumbai service areas.",
      "TODO: Business owner to provide Mumbai operating details."
    ]
  },
  nagpur: {
    city: "Nagpur",
    verifiedServiceAreas: [],
    verifiedOperatingInformation: [],
    realEventExamples: [],
    realPhotos: [],
    realTestimonials: [],
    todos: [
      "TODO: Business owner to verify exact Nagpur service areas.",
      "TODO: Business owner to provide Nagpur operating details."
    ]
  },
  akola: {
    city: "Akola",
    verifiedServiceAreas: [],
    verifiedOperatingInformation: [],
    realEventExamples: [],
    realPhotos: [],
    realTestimonials: [],
    todos: [
      "TODO: Business owner to verify exact Akola service areas.",
      "TODO: Business owner to provide Akola operating details."
    ]
  }
};

const internalLinks = {
  home: [
    "wedding",
    "corporate",
    "birthday",
    "house",
    "jain",
    "mumbai",
    "nagpur",
    "akola",
    "menu",
    "packages",
    "gallery",
    "contact"
  ],
  servicePagesToLocations: ["mumbai", "nagpur", "akola"],
  locationPagesToServices: ["wedding", "corporate", "birthday", "house", "jain"],
  packages: ["contact"],
  menu: ["packages", "contact"],
  faq: ["contact"],
  footer: ["wedding", "corporate", "birthday", "house", "jain", "mumbai", "nagpur", "akola", "menu", "packages", "gallery", "about", "faq", "contact"]
};

const formFields = {
  current: ["name", "phone", "email", "city", "event type", "date", "guest count", "food preference", "package", "special requirements"],
  futureCandidates: ["venue area", "budget", "service style", "Jain requirement"],
  todos: [
    "TODO: Verify Formspree endpoint before launch.",
    "TODO: Confirm whether privacy/consent copy is required."
  ]
};

const imageArchitecture = {
  placeholderHero: {
    webp: "/assets/images/hero/hero_marriage_800w.webp",
    avif: "/assets/images/hero/hero_marriage_800w.avif",
    width: 800,
    height: 436,
    alt: "The Second Crush pure vegetarian catering setup"
  },
  services: {
    wedding: { src: "/assets/images/services/service_wedding_800w.webp", width: 800, height: 436, alt: "Pure vegetarian wedding catering spread" },
    corporate: { src: "/assets/images/services/service_corporate_800w.webp", width: 800, height: 436, alt: "Corporate event buffet setup" },
    birthday: { src: "/assets/images/services/service_birthday_800w.webp", width: 800, height: 436, alt: "Birthday party catering table" },
    events: { src: "/assets/images/services/service_events_800w.webp", width: 800, height: 436, alt: "Special event catering service" }
  }
};

const locationData = {
  mumbai: {
    slug: "mumbai-catering",
    name: "Mumbai",
    seoTitle: seoTitles.mumbai,
    metaDescription: metaDescriptions.mumbai,
    h1: "Pure Veg Catering in Mumbai",
    intro: "Pure veg catering services in Mumbai for weddings, corporate events, and family functions.",
    verifiedServiceAreas: [],
    verifiedEventTypes: ["wedding", "corporate", "birthday", "house", "jain"],
    verifiedOperationalFacts: [],
    verifiedLocalProof: [],
    faq: [],
    status: "needs-owner-verification"
  },
  nagpur: {
    slug: "nagpur-catering",
    name: "Nagpur",
    seoTitle: seoTitles.nagpur,
    metaDescription: metaDescriptions.nagpur,
    h1: "Pure Veg Catering in Nagpur",
    intro: "Pure veg catering services in Nagpur for weddings, corporate events, and family functions.",
    verifiedServiceAreas: [],
    verifiedEventTypes: ["wedding", "corporate", "birthday", "house", "jain"],
    verifiedOperationalFacts: [],
    verifiedLocalProof: [],
    faq: [],
    status: "needs-owner-verification"
  },
  akola: {
    slug: "akola-catering",
    name: "Akola",
    seoTitle: seoTitles.akola,
    metaDescription: metaDescriptions.akola,
    h1: "Pure Veg Catering in Akola",
    intro: "Pure veg catering services in Akola for weddings, corporate events, and family functions.",
    verifiedServiceAreas: [],
    verifiedEventTypes: ["wedding", "corporate", "birthday", "house", "jain"],
    verifiedOperationalFacts: [],
    verifiedLocalProof: [],
    faq: [],
    status: "needs-owner-verification"
  }
};

module.exports = {
  business,
  desktopNav,
  formFields,
  imageArchitecture,
  internalLinks,
  locationPages,
  locationVerification,
  mobileNav,
  pages,
  seo,
  servicePages
};
