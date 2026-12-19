export const SITE = {
  name: "Aureole Process Equipment Pvt. Ltd.",
  short: "Aureole Process Equipment",
  tagline: "Autoclave & Pharmaceutical Process Equipment Manufacturer in India",
  address: "Plot no. B-33, Malegaon MIDC, Sinnar, Tal. Sinnar, Dist. Nashik - 422 113. INDIA.",
  phone: "+91 8956 643 205",
  phoneHref: "tel:+918956643205",
  whatsapp: "https://wa.me/918956643205",
  email: "info@aureoleproequip.com",
  maps: "https://www.google.com/maps/search/?api=1&query=Malegaon+MIDC+Sinnar+Nashik+422113",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aureoleproequip.com",
  // Images are stored in /public/images (run `npm run images` once to download them).
  remoteImages: "/images",
};

export type Product = {
  slug: string;
  name: string;
  category: "Sterilization" | "Process Equipment" | "Utilities";
  summary: string;
  applications: string[];
  image: string;
};

const img = (p: string) => `${SITE.remoteImages}/${p}`;

export const PRODUCTS: Product[] = [
  { slug: "vertical-autoclave", name: "Vertical Autoclave", category: "Sterilization", summary: "A vertical autoclave is a sterilization device widely used in laboratories, medical, and research facilities.", applications: ["Laboratories", "Medical facilities", "Research institutes"], image: img("products/verticle-autoclave-swing.jpg") },
  { slug: "horizontal-autoclave", name: "Horizontal Autoclave", category: "Sterilization", summary: "A horizontal autoclave is a sterilization device commonly used in laboratories, hospitals, and industrial applications.", applications: ["Laboratories", "Hospitals", "Industrial sterilization"], image: img("products/horizontal-autoclave-rectanguler.jpg") },
  { slug: "table-top-autoclave", name: "Table Top Autoclave", category: "Sterilization", summary: "A tabletop autoclave is a compact and versatile sterilization device commonly used in medical and laboratory settings.", applications: ["Medical settings", "Laboratories"], image: img("products/table-top-autoclave.jpg") },
  { slug: "fermenter", name: "Fermenter", category: "Process Equipment", summary: "A fermenter is a device used to carry out fermentation processes in a controlled environment.", applications: ["Biotechnology", "Pharmaceutical production", "Research"], image: img("products/lab-fermenter2.jpg") },
  { slug: "pure-steam-generator", name: "Pure Steam Generator", category: "Utilities", summary: "Aureole's Pure Steam Generator meets the ASME, BPE & cGMP specifications for clean steam generation.", applications: ["Pharmaceutical sterilization", "Clean steam supply"], image: img("products/pure-steam-generator.jpg") },
  { slug: "sterilizer", name: "Sterilizer", category: "Sterilization", summary: "Sterilizers are devices used to eliminate all forms of microbial life, including bacteria and spores, from equipment and surfaces.", applications: ["Pharmaceutical", "Healthcare", "Industrial"], image: img("products/super-heated-water-spray-sterilizer.jpg") },
  { slug: "steam-sterilizer-cum-bung-processor", name: "Steam Sterilizer Cum Bung Processor", category: "Sterilization", summary: "A specialized device designed to sterilize rubber stoppers (bungs) used in pharmaceutical and biotech applications.", applications: ["Pharmaceutical", "Biotechnology"], image: img("products/steam-sterilizer-cum-bung-processor.jpg") },
  { slug: "multicolumn-distillation-plant", name: "Multicolumn Distillation Plant", category: "Utilities", summary: "Uses superior technology for producing sterile, pyrogen free water of USP quality for pharmaceutical use.", applications: ["Pharmaceutical water systems", "Injectable water production"], image: img("products/multicolumn-distillation-plant.jpg") },
];

export const INDUSTRIES = [
  { name: "Pharmaceutical Industry", icon: "Pill", text: "Sterilization and process equipment for drug manufacturing.", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80" },
  { name: "Chemical Industry", icon: "FlaskConical", text: "Reliable equipment for chemical processing environments.", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80" },
  { name: "Oil & Gas Industry", icon: "Fuel", text: "Engineered solutions for demanding operating conditions.", image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80" },
  { name: "Steel Industry", icon: "Factory", text: "Equipment built for heavy industrial operations.", image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80" },
  { name: "Construction Industry", icon: "HardHat", text: "Process equipment for construction-related applications.", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80" },
  { name: "Textile Industry", icon: "Shirt", text: "Steam and processing solutions for textile units.", image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&w=1200&q=80" },
] as const;

export const STATS = [
  { n: 2000, label: "Units Sold" },
  { n: 1422, label: "Installations Done" },
  { n: 150, label: "Employees" },
  { n: 558, label: "Happy Clients" },
];

export const CAPABILITIES = [
  { title: "Design & Engineering", text: "Engineered solutions tailored to application and process requirements.", href: "/infrastructure" },
  { title: "Production & Technical Capability", text: "Manufacturing capability to deliver reliable process equipment.", href: "/infrastructure" },
  { title: "Quality Assurance", text: "Quality-focused manufacturing with attention to every detail.", href: "/quality" },
  { title: "Testing Process", text: "Thorough testing to ensure performance and dependability.", href: "/quality" },
];

export const CLIENTS = Array.from({ length: 24 }, (_, i) => img(`client/client-${i + 1}.png`));

export const HERO_SLIDES = [img("slide01.jpg"), img("slide02.jpg"), img("slide03.jpg")];
export const ABOUT_IMAGE = img("industry.jpeg");
export const DIRECTOR_IMAGE = img("director-desk-1.jpg");
export const DIRECTOR_IMAGE_ALT = img("about2.jpg");
export const LOGO = "/images/Aureole%20process%20equipment%20logo.png";
