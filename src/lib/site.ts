export const CATEGORIES = [
  "ECONOMY",
  "SEDAN",
  "SUV",
  "FAMILY",
  "PREMIUM",
  "VAN",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const BRANDS = ["Toyota", "Honda", "Suzuki", "Kia", "Land Rover"] as const;

export const LOCATIONS = [
  "Lahore — Allama Iqbal International Airport",
  "Lahore — Sabzazar",
  "Lahore — Marghzar",
  "Lahore — DHA",
  "Lahore — Gulberg",
  "Lahore — Johar Town",
  "Lahore — Model Town",
  "Lahore — Allama Iqbal Town",
  "Lahore — Township",
  "Lahore — Cantt",
  "Lahore — Bahria Town",
  "Lahore — Thokar Niaz Baig",
  "Lahore — Home / hotel delivery",
  "Lahore — Agreed pickup point",
] as const;

/** Local areas used for SEO copy and pickup coverage. */
export const serviceAreas = [
  { name: "Lahore", phrase: "Rent a car in Lahore" },
  { name: "Sabzazar", phrase: "Rent a car near Sabzazar" },
  { name: "Marghzar", phrase: "Rent a car in Marghzar" },
  { name: "DHA", phrase: "Rent a car in DHA Lahore" },
  { name: "Gulberg", phrase: "Rent a car in Gulberg" },
  { name: "Johar Town", phrase: "Rent a car in Johar Town" },
  { name: "Model Town", phrase: "Rent a car in Model Town" },
  { name: "Allama Iqbal Town", phrase: "Rent a car in Allama Iqbal Town" },
  { name: "Township", phrase: "Rent a car in Township Lahore" },
  { name: "Cantt", phrase: "Rent a car in Lahore Cantt" },
  { name: "Bahria Town", phrase: "Rent a car in Bahria Town Lahore" },
  { name: "Thokar Niaz Baig", phrase: "Rent a car near Thokar Niaz Baig" },
  { name: "Multan Road", phrase: "Rent a car on Multan Road Lahore" },
  { name: "Faisal Town", phrase: "Rent a car in Faisal Town" },
  { name: "Garden Town", phrase: "Rent a car in Garden Town" },
  { name: "Wapda Town", phrase: "Rent a car in Wapda Town" },
  { name: "Valencia", phrase: "Rent a car in Valencia Lahore" },
  { name: "Raiwind Road", phrase: "Rent a car near Raiwind Road" },
  { name: "Allama Iqbal Airport", phrase: "Rent a car at Lahore Airport" },
] as const;

export const seoKeywords = [
  "rent a car in Lahore",
  "rent a car Lahore",
  "car rental Lahore",
  "rent a car near Sabzazar",
  "rent a car in Marghzar",
  "rent a car in DHA Lahore",
  "rent a car in Gulberg",
  "rent a car in Johar Town",
  "rent a car in Model Town",
  "rent a car in Allama Iqbal Town",
  "rent a car in Township Lahore",
  "rent a car in Lahore Cantt",
  "rent a car in Bahria Town Lahore",
  "rent a car near Thokar Niaz Baig",
  "Lahore airport car rental",
  "self drive car Lahore",
  "car with driver Lahore",
  "cheap rent a car Lahore",
  "SUV rent a car Lahore",
  "Corolla rent a car Lahore",
] as const;

export const BOOKING_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "ACTIVE",
  "COMPLETED",
  "CANCELLED",
] as const;

export const CHAUFFEUR_DAILY_RATE = 2500;

export const site = {
  name: "Ali Baba Rent a Car",
  shortName: "Ali Baba",
  tagline: "Rent a car in Lahore — city or outstation",
  description:
    "Rent a car in Lahore with Ali Baba Rent a Car. Self-drive or with driver near Sabzazar, Marghzar, DHA, Gulberg, Johar Town, Model Town, Township, Cantt, Bahria Town and Lahore Airport. Toyota, Honda, Suzuki and SUV hire for daily, weekly and monthly use.",
  phone: "+92 321 8366776",
  phoneHref: "tel:+923218366776",
  /** Add more desk numbers here when provided. */
  phones: [
    { label: "+92 321 8366776", href: "tel:+923218366776" },
  ] as const,
  whatsapp: "https://wa.me/923218366776",
  instagram: "https://www.instagram.com/official_alibabatourrentacar_1/",
  facebook: "https://www.facebook.com/Alibabarentacab",
  address:
    "Lahore, Punjab — pickup and delivery across Sabzazar, Marghzar, DHA, Gulberg, Johar Town, Model Town, Township, Cantt, Bahria Town and Allama Iqbal Airport",
  hours: "24 hours, 7 days a week",
  cities: ["Lahore"],
  owner: "Muhammad Ali",
} as const;

export const routes = [
  { from: "Lahore", to: "Islamabad", note: "Motorway, sedan or premium SUV" },
  { from: "Lahore", to: "Karachi", note: "Long route, driver recommended" },
  { from: "Lahore", to: "Sialkot", note: "Same-day business and family travel" },
  { from: "Lahore", to: "Multan", note: "Family SUV or Grande" },
  { from: "Lahore Airport", to: "DHA / Gulberg", note: "Meet & greet on arrival" },
  { from: "Lahore", to: "Murree / Naran", note: "Tour cars with driver" },
];
