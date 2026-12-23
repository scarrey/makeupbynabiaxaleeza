/* ============================================================
   SITE CONFIG  —  edit this file to update the website.
   Everything marked TODO needs your real details.
   ============================================================ */

const SITE = {

  /* ---- CONTACT -------------------------------------------- */
  // TODO: replace with the real WhatsApp number.
  // Format: country code + number, digits only, no + and no spaces.
  // Pakistan example: 923001234567
  whatsapp: "923000000000",

  // TODO: replace with the real Instagram handle (no @).
  instagram: "makeupbynabiaxaleeza",

  // TODO: replace with the real email, or set to null to hide it.
  email: null,

  // TODO: city / service area — used on the page and in SEO data.
  city: "Karachi",
  region: "Sindh",
  country: "PK",

  domain: "makeupbynabiaxaleeza.com",

  /* ---- PRICING -------------------------------------------- */
  currency: "PKR",

  party: {
    name: "Party Makeup",
    price: "15,000",
    included: "Skin Prep, Hairstyle, Lashes, Jewellery setting ONLY."
  },

  bridal: {
    included: "Skin Prep, Hairstyle, Lashes, Dupatta Setting, Stuffings, Jewellery setting ONLY.",
    items: [
      { name: "Mayun / Dholki",            price: "30,000" },
      { name: "Engagement / Nikkah",       price: "35,000" },
      { name: "Mehndi / Qawali",           price: "35,000" },
      { name: "Barat / Walima / Shalima",  price: "50,000" }
    ]
  },

  additional: [
    { name: "Dupatta setting",  price: "Rs. 500/-" },
    { name: "Hair extensions",  price: "Rs. 3,500/-" },
    { name: "Hair accessories", price: "Rs. 500 - 1,000/-" }
  ],

  /* ---- POLICIES ------------------------------------------- */
  // `open: true` pins a policy open on page load.
  policies: [
    { title: "50% advance confirms your booking",   text: "Bookings are only confirmed upon 50% advance payment.", open: true },
    { title: "Advance is non-refundable",           text: "Advance is non-refundable & non-transferable at any cost.", open: true },
    { title: "No studio visits",                    text: "Studio visits are not allowed. All bookings are made online and concerns can be discussed on text or scheduled call for your satisfaction.", open: true },
    { title: "Brides cannot book party makeup",     text: "Brides cannot book party makeup at any cost. If done so, we reserve every right to cancel the appointment on the spot." },
    { title: "Makeup and hairstyle only",           text: "We offer only makeup and hairstyle services. Nails and pre-bridal services are not available." },
    { title: "No attendants or children",           text: "No attendants or children are allowed. However, brides may bring one attendant only." },
    { title: "Keep to your time slot",              text: "Please follow your allotted time slot. Being late disrupts our entire schedule (fine applies)." },
    { title: "Early morning charges",               text: "Early morning charges apply for arrivals before 9am." },
    { title: "High-end products, no discounts",     text: "All products used in our makeup are high end and branded. No local products are used, therefore refrain from asking for discounts." },
    { title: "Read everything before booking",      text: "Before booking, please make sure you've reviewed all policies and fully agree to them." }
  ],

  /* ---- PORTFOLIO ------------------------------------------
     To use real photos: drop them into assets/img/ and change
     the `src` values below. Any size works; portrait is best.
     `tag` must be one of: bridal | party | mehndi
     --------------------------------------------------------- */
  hero:  "assets/img/hero.svg",
  about: "assets/img/about.svg",

  portfolio: [
    { src: "assets/img/portfolio-01.svg", tag: "bridal", alt: "Barat bridal makeup" },
    { src: "assets/img/portfolio-02.svg", tag: "mehndi", alt: "Mehndi makeup look" },
    { src: "assets/img/portfolio-03.svg", tag: "party",  alt: "Party makeup look" },
    { src: "assets/img/portfolio-04.svg", tag: "bridal", alt: "Nikkah bridal makeup" },
    { src: "assets/img/portfolio-05.svg", tag: "bridal", alt: "Walima bridal makeup" },
    { src: "assets/img/portfolio-06.svg", tag: "party",  alt: "Evening party makeup" },
    { src: "assets/img/portfolio-07.svg", tag: "mehndi", alt: "Qawali night makeup" },
    { src: "assets/img/portfolio-08.svg", tag: "bridal", alt: "Engagement bridal makeup" },
    { src: "assets/img/portfolio-09.svg", tag: "party",  alt: "Soft glam party makeup" },
    { src: "assets/img/portfolio-10.svg", tag: "bridal", alt: "Mayun bridal makeup" },
    { src: "assets/img/portfolio-11.svg", tag: "party",  alt: "Guest makeup look" },
    { src: "assets/img/portfolio-12.svg", tag: "mehndi", alt: "Dholki makeup look" }
  ],

  /* ---- BOOKING FORM --------------------------------------- */
  packages: [
    "Party Makeup — 15,000",
    "Mayun / Dholki — 30,000",
    "Engagement / Nikkah — 35,000",
    "Mehndi / Qawali — 35,000",
    "Barat / Walima / Shalima — 50,000"
  ]
};
