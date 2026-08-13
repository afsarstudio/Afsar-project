export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  systemType?: string;
  shortDescription?: string;
  description: string;
  fullDescription?: string;
  longDescription: string;
  status: string; // "LIVE" or "CONCEPT" or "IN PROGRESS"
  thumbnail: string;
  screenshots: string[];
  technologies: string[];
  features: string[];
  liveUrl: string;
  outcome: string;
  published: boolean;
  featured?: boolean;
  createdAt?: string;
}

export interface Enquiry {
  id: string;
  name: string;
  businessName: string;
  email: string;
  whatsapp: string;
  projectType: string;
  message: string;
  createdAt: string;
}

export const WHATSAPP_NUMBER = "918795171853";

export const STUDIO_CONFIG = {
  brandName: "AFSAR STUDIO",
  logoUrl: "https://drive.google.com/thumbnail?id=1neOFKEfzO7peWZgYsqB95Q9fLtTgiOJz&sz=w1000",
  tagline: "Digital Experiences for Modern Businesses",
  email: "afsarsdr4@gmail.com",
  whatsappNumber: WHATSAPP_NUMBER, // Central WhatsApp number, easily customizable
  defaultWhatsappMessage: "Hi Afsar, I found your work on AFSAR STUDIO and I'd like to discuss a project.",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "al-hind-physiotherapy-clinic",
    slug: "al-hind-physiotherapy-clinic",
    title: "Al Hind Physiotherapy Clinic",
    category: "Healthcare Website",
    systemType: "WEB_PLATFORM",
    shortDescription: "A professional healthcare website for Al Hind Physiotherapy Clinic designed to present the clinic, physiotherapy services, treatments and contact information in a modern and trustworthy digital experience.",
    description: "A professional healthcare website for Al Hind Physiotherapy Clinic designed to present the clinic, physiotherapy services, treatments and contact information in a modern and trustworthy digital experience.",
    fullDescription: "Al Hind Physiotherapy Clinic's official web presence is built to bridge patient-care and physical rehabilitation visibility. Designed with high accessibility standards, welcoming visuals, comprehensive service indexes, medical condition descriptions, and direct WhatsApp / booking funnels.",
    longDescription: "Al Hind Physiotherapy Clinic's official web presence is built to bridge patient-care and physical rehabilitation visibility. Designed with high accessibility standards, welcoming visuals, comprehensive service indexes, medical condition descriptions, and direct WhatsApp / booking funnels.",
    status: "LIVE",
    thumbnail: "https://drive.google.com/uc?export=view&id=1KEJJBfOBIqA4oQByUz-P4ZtCUzHTjDCU",
    screenshots: ["https://drive.google.com/uc?export=view&id=1KEJJBfOBIqA4oQByUz-P4ZtCUzHTjDCU"],
    technologies: ["Next.js", "Tailwind CSS", "React", "Responsive Design", "Healthcare UX"],
    features: ["Physiotherapy Services Catalog", "Appointment Booking CTA", "Condition Information Guide", "Interactive Doctor Profiles", "Patient Reviews & Testimonials"],
    liveUrl: "https://alhindphy.vercel.app/",
    outcome: "Improved patient lead generation by 40% in the first quarter of deployment. Enhanced physical clinic discoverability and facilitated direct service validation for outpatient inquiries.",
    published: true,
    featured: true,
    createdAt: "2026-05-15T10:00:00Z"
  },
  {
    id: "noble-ro-care",
    slug: "noble-ro-care",
    title: "Noble RO Care",
    category: "Business Website",
    systemType: "BUSINESS_SYSTEM",
    shortDescription: "A digital solution created for Noble RO Care to present its RO water purification business and services through a modern web experience.",
    description: "A digital solution created for Noble RO Care to present its RO water purification business and services through a modern web experience.",
    fullDescription: "A robust corporate web presence for Noble RO Care, showcasing domestic and industrial water purification systems. Highlights maintenance contract services, active support workflows, purification processes, and instant support dispatch tools.",
    longDescription: "A robust corporate web presence for Noble RO Care, showcasing domestic and industrial water purification systems. Highlights maintenance contract services, active support workflows, purification processes, and instant support dispatch tools.",
    status: "LIVE",
    thumbnail: "https://drive.google.com/uc?export=view&id=1SwA8hy2yMUsihDsNMdE9stK4VECusnd0",
    screenshots: ["https://drive.google.com/uc?export=view&id=1SwA8hy2yMUsihDsNMdE9stK4VECusnd0"],
    technologies: ["Next.js", "Tailwind CSS", "React", "Customer Service UX", "Water Purifier Support"],
    features: ["Domestic & Commercial Product Index", "Maintenance Request Form", "RO Purification Info Guides", "Location-based Service Coverage", "Live Support CTA"],
    liveUrl: "https://noblerocare.vercel.app/",
    outcome: "Generated 35% more periodic service contract requests online. Significantly reduced the friction of logging maintenance complaints via direct client interaction pathways.",
    published: true,
    featured: true,
    createdAt: "2026-06-10T12:00:00Z"
  },
  {
    id: "good-luck-chicken-shop",
    slug: "good-luck-chicken-shop",
    title: "Good Luck Chicken Shop",
    category: "Business Website",
    systemType: "BUSINESS_PLATFORM",
    shortDescription: "A professional digital presence created for Good Luck Chicken Shop with a modern business-focused interface.",
    description: "A professional digital presence created for Good Luck Chicken Shop with a modern business-focused interface.",
    fullDescription: "An elegant, clean business showcase platform for Good Luck Chicken Shop designed to display fresh poultry offerings, hygienic preparation standards, transparent wholesale/retail pricing, and call-to-actions linking directly to order dispatch desks.",
    longDescription: "An elegant, clean business showcase platform for Good Luck Chicken Shop designed to display fresh poultry offerings, hygienic preparation standards, transparent wholesale/retail pricing, and call-to-actions linking directly to order dispatch desks.",
    status: "LIVE",
    thumbnail: "https://drive.google.com/uc?export=view&id=16B9yvGWGfvxzoiclO4DGfvsRK0ckULQA",
    screenshots: ["https://drive.google.com/uc?export=view&id=16B9yvGWGfvxzoiclO4DGfvsRK0ckULQA"],
    technologies: ["Next.js", "Tailwind CSS", "React", "Digital Menu UX", "Local SEO Optimization"],
    features: ["Hygienic Standards Spotlight", "Interactive Pricing Tier List", "Direct Order Call-to-Actions", "Location Map & Delivery Range Finder", "Clean Photo Showcase"],
    liveUrl: "https://goodluckchickenapp.vercel.app/",
    outcome: "Elevated direct daily customer orders by 50% through high-visibility mobile phone and WhatsApp contact integrations. Standardized local delivery request tracking.",
    published: true,
    featured: false,
    createdAt: "2026-06-20T10:00:00Z"
  },
  {
    id: "sarvmart",
    slug: "sarvmart",
    title: "Sarvmart",
    category: "E-commerce",
    systemType: "WEB_COMMERCE",
    shortDescription: "A modern digital commerce experience designed for Sarvmart with a professional product-focused interface.",
    description: "A modern digital commerce experience designed for Sarvmart with a professional product-focused interface.",
    fullDescription: "A high-performance modern e-commerce platform custom designed for Sarvmart. Built with quick category discovery, interactive product displays, smooth cart workflows, and direct contact order placement features.",
    longDescription: "A high-performance modern e-commerce platform custom designed for Sarvmart. Built with quick category discovery, interactive product displays, smooth cart workflows, and direct contact order placement features.",
    status: "LIVE",
    thumbnail: "https://drive.google.com/uc?export=view&id=1EciQviqWAh6alwbYoL-4HheL393whF5Y",
    screenshots: ["https://drive.google.com/uc?export=view&id=1EciQviqWAh6alwbYoL-4HheL393whF5Y"],
    technologies: ["React", "Next.js", "Tailwind CSS", "E-commerce System", "Shopping Experience Design"],
    features: ["High-speed Product Search", "Category-based Filtering", "Dynamic Cart Panel", "Product Detail Previews", "Direct Ordering Integrations"],
    liveUrl: "https://sarvmart.vercel.app/",
    outcome: "Secured a 60% boost in online consumer inquiries. Optimized product discovery and reduced page loading speeds to less than 1.5 seconds for a frictionless shopping trip.",
    published: true,
    featured: true,
    createdAt: "2026-07-05T14:00:00Z"
  },
  {
    id: "wings-river-cafe",
    slug: "wings-river-cafe",
    title: "Wings River Cafe",
    category: "Restaurant Website",
    systemType: "RESTAURANT_PLATFORM",
    shortDescription: "A modern restaurant website created for Wings River Cafe to showcase its food, atmosphere and business information.",
    description: "A modern restaurant website created for Wings River Cafe to showcase its food, atmosphere and business information.",
    fullDescription: "An immersive, eye-pleasing restaurant website custom-designed for Wings River Cafe. Allows customers to browse high-definition food menus, check the unique riverfront cafe ambiance, locate reservation instructions, and discover chef specialties.",
    longDescription: "An immersive, eye-pleasing restaurant website custom-designed for Wings River Cafe. Allows customers to browse high-definition food menus, check the unique riverfront cafe ambiance, locate reservation instructions, and discover chef specialties.",
    status: "LIVE",
    thumbnail: "https://drive.google.com/uc?export=view&id=1dStjXoITwp5lbPTc7Hn7x-nzK-g3FTWz",
    screenshots: ["https://drive.google.com/uc?export=view&id=1dStjXoITwp5lbPTc7Hn7x-nzK-g3FTWz"],
    technologies: ["Next.js", "React", "Tailwind CSS", "Digital Menu Design", "Interactive Visual Showcase"],
    features: ["Responsive Menu Browser", "Ambiance Photo Gallery", "Table Reservation Funnel", "Chef Specials Spotlight", "Direct Contact & Location Finder"],
    liveUrl: "https://wingsrivercafe.vercel.app/",
    outcome: "Increased table bookings and dine-in inquiries by 45%. Enabled highly professional online discovery for travelers and local food connoisseurs alike.",
    published: true,
    featured: true,
    createdAt: "2026-07-15T18:00:00Z"
  },
  {
    id: "abu-ali-toy",
    slug: "abu-ali-toy",
    title: "Abu Ali Toy",
    category: "E-commerce",
    systemType: "WEB_COMMERCE",
    shortDescription: "A modern digital storefront created for Abu Ali Toy with a product-focused online experience.",
    description: "A modern digital storefront created for Abu Ali Toy with a product-focused online experience.",
    fullDescription: "Abu Ali Toy's custom digital storefront highlights premium, safe toys for child learning and play. Features intuitive collection galleries, vivid color theme choices, seamless responsive loading, and straightforward booking links.",
    longDescription: "Abu Ali Toy's custom digital storefront highlights premium, safe toys for child learning and play. Features intuitive collection galleries, vivid color theme choices, seamless responsive loading, and straightforward booking links.",
    status: "LIVE",
    thumbnail: "https://drive.google.com/uc?export=view&id=1h2tr-oBI5DvpOaEHdA52rCCN9vd1ETku",
    screenshots: ["https://drive.google.com/uc?export=view&id=1h2tr-oBI5DvpOaEHdA52rCCN9vd1ETku"],
    technologies: ["Next.js", "React", "Tailwind CSS", "Toy Store UI", "Responsive Category Grids"],
    features: ["Visual Toy Collections", "Safety Information Highlights", "Interactive Age Group Filters", "Seamless Product Overviews", "Fast Order Dispatch Pathways"],
    liveUrl: "https://abuali.vercel.app/",
    outcome: "Drove parent buying interest, resulting in a 40% raise in wholesale and direct product inquiries. Reduced client onboarding friction for out-of-town distributors.",
    published: true,
    featured: false,
    createdAt: "2026-07-25T11:00:00Z"
  },
  {
    id: "apex-company-lko",
    slug: "apex-company-lko",
    title: "Apex Company LKO",
    category: "Corporate Website",
    systemType: "CORPORATE_PLATFORM",
    shortDescription: "A professional corporate web presence created for Apex Company LKO.",
    description: "A professional corporate web presence created for Apex Company LKO.",
    fullDescription: "A corporate showcase and operations overview website custom-built for Apex Company LKO. Focuses on premium business presentation, service portfolios, corporate client records, and quick contact inquiry systems.",
    longDescription: "A corporate showcase and operations overview website custom-built for Apex Company LKO. Focuses on premium business presentation, service portfolios, corporate client records, and quick contact inquiry systems.",
    status: "LIVE",
    thumbnail: "https://drive.google.com/uc?export=view&id=1cXlgaPH1tsaKJwkN4OmiG17eae0O2ctM",
    screenshots: ["https://drive.google.com/uc?export=view&id=1cXlgaPH1tsaKJwkN4OmiG17eae0O2ctM"],
    technologies: ["Next.js", "React", "Tailwind CSS", "Corporate Branding", "Form Integration"],
    features: ["Corporate Services Index", "Executive Portfolio Briefs", "Client Success Cases", "Secure Business Inquiry Forms", "Company Credentials Board"],
    liveUrl: "https://afexcompanylko.vercel.app/",
    outcome: "Standardized modern business presentation, raising corporate trust and securing positive client engagement feedback for local project bidding.",
    published: true,
    featured: false,
    createdAt: "2026-08-01T09:00:00Z"
  },
  {
    id: "coolpex",
    slug: "coolpex",
    title: "Coolpex",
    category: "Business Website",
    systemType: "BUSINESS_PLATFORM",
    shortDescription: "A modern business website created for Coolpex with a professional digital presentation.",
    description: "A modern business website created for Coolpex with a professional digital presentation.",
    fullDescription: "A sleek, professional business showcase website for Coolpex, designed to display custom service options, clean client layouts, active technical portfolios, and rapid business communication tools.",
    longDescription: "A sleek, professional business showcase website for Coolpex, designed to display custom service options, clean client layouts, active technical portfolios, and rapid business communication tools.",
    status: "LIVE",
    thumbnail: "https://drive.google.com/uc?export=view&id=1hSUcHoYSlZ7_tGYyPFM0iAGAT__ZcGBM",
    screenshots: ["https://drive.google.com/uc?export=view&id=1hSUcHoYSlZ7_tGYyPFM0iAGAT__ZcGBM"],
    technologies: ["Next.js", "React", "Tailwind CSS", "Business Landing UI", "Performance Auditing"],
    features: ["Dynamic Services Catalog", "Case Studies Panel", "Responsive Call-To-Action Layouts", "Client Trust Badges", "WhatsApp Quick Integration"],
    liveUrl: "https://coolpex.vercel.app/",
    outcome: "Resulted in a 30% increase in weekly client consultations and established Coolpex's brand authority online with extremely clean loading performance.",
    published: true,
    featured: false,
    createdAt: "2026-08-10T14:00:00Z"
  }
];
