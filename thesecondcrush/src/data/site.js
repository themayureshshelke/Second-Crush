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
  { key: "home", path: "/", title: "Home", h1: "Pure veg catering for weddings, parties and corporate events" },
  { key: "wedding", path: "/wedding-catering/", title: "Wedding catering", h1: "Wedding catering" },
  { key: "corporate", path: "/corporate-catering/", title: "Corporate catering", h1: "Corporate catering" },
  { key: "birthday", path: "/birthday-party-catering/", title: "Birthday party catering", h1: "Birthday party catering" },
  { key: "house", path: "/house-function-catering/", title: "House function catering", h1: "House function catering" },
  { key: "jain", path: "/jain-catering/", title: "Jain catering", h1: "Jain catering" },
  { key: "mumbai", path: "/mumbai-catering/", title: "Mumbai catering", h1: "Mumbai catering" },
  { key: "nagpur", path: "/nagpur-catering/", title: "Nagpur catering", h1: "Nagpur catering" },
  { key: "akola", path: "/akola-catering/", title: "Akola catering", h1: "Akola catering" },
  { key: "menu", path: "/menu/", title: "Menu", h1: "Menu" },
  { key: "packages", path: "/packages/", title: "Packages", h1: "Packages" },
  { key: "gallery", path: "/gallery/", title: "Gallery", h1: "Gallery" },
  { key: "about", path: "/about/", title: "About", h1: "About The Second Crush" },
  { key: "faq", path: "/faq/", title: "FAQ", h1: "Frequently asked questions" },
  { key: "contact", path: "/contact/", title: "Contact", h1: "Contact The Second Crush" }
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

const seo = Object.fromEntries(
  pages.map((page) => [
    page.key,
    {
      title: `${page.title} | ${business.name}`,
      description: `TODO: Write unique verified meta description for ${page.title}.`,
      canonical: page.path,
      robots: "index, follow",
      ogType: "website",
      twitterCard: "summary_large_image"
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
      "TODO: Business owner to provide Mumbai operating details.",
      "TODO: Business owner to provide real Mumbai event examples.",
      "TODO: Business owner to provide real Mumbai event photos.",
      "TODO: Business owner to provide real Mumbai testimonials."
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
      "TODO: Business owner to provide Nagpur operating details.",
      "TODO: Business owner to provide real Nagpur event examples.",
      "TODO: Business owner to provide real Nagpur event photos.",
      "TODO: Business owner to provide real Nagpur testimonials."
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
      "TODO: Business owner to provide Akola operating details.",
      "TODO: Business owner to provide real Akola event examples.",
      "TODO: Business owner to provide real Akola event photos.",
      "TODO: Business owner to provide real Akola testimonials."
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
    "TODO: Confirm whether privacy/consent copy is required.",
    "TODO: Confirm whether future fields should be added."
  ]
};

module.exports = {
  business,
  desktopNav,
  formFields,
  internalLinks,
  locationPages,
  locationVerification,
  mobileNav,
  pages,
  seo,
  servicePages
};
