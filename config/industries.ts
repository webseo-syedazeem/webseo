import type { FeatureIconName } from "@/components/icons/feature-icon";

import { sectionImages } from "./images";

export type IndustryIconName =
  | "education"
  | "healthcare"
  | "retail"
  | "finance"
  | "logistics"
  | "manufacturing";

export type IndustryItem = {
  description: string;
  href: string;
  icon: IndustryIconName;
  title: string;
};

export type IndustryDetail = {
  slug: string;
  icon: IndustryIconName;
  title: string;
  /** Short label shown under the card title, e.g. "School & LMS" */
  tagline: string;
  solution: {
    name: string;
    summary: string;
    image?: string;
    imageAlt?: string;
  };
  hero: {
    title: string;
    description: string;
  };
  modules: readonly { icon: FeatureIconName; title: string; description: string }[];
  benefits: readonly { icon: FeatureIconName; title: string; description: string }[];
  relatedServices: readonly string[];
  seo: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
};

export const industries: readonly IndustryDetail[] = [
  {
    slug: "education",
    icon: "education",
    title: "Education",
    tagline: "School & LMS",
    solution: {
      name: "School Management System",
      summary: "Complete student, staff and academic management.",
      image: "/images/projects/school-management.webp",
      imageAlt:
        "Laptop displaying a school management dashboard with student, teacher and analytics modules",
    },
    hero: {
      title: "Digital Solutions for Schools, Colleges & E-Learning",
      description:
        "Manage admissions, academics, fees and online learning from one secure platform — built for schools, colleges, academies and training institutes.",
    },
    modules: [
      { icon: "users", title: "Student Information", description: "Admissions, profiles, attendance and records in one place." },
      { icon: "calendar", title: "Timetable & Exams", description: "Class schedules, exams, grading and report cards." },
      { icon: "wallet", title: "Fee Management", description: "Invoices, online payments, reminders and receipts." },
      { icon: "book", title: "Learning Management", description: "Courses, assignments, quizzes and video lessons." },
      { icon: "chat", title: "Parent Communication", description: "Notices, SMS and app notifications for parents." },
      { icon: "chart", title: "Reports & Analytics", description: "Performance, attendance and finance dashboards." },
    ],
    benefits: [
      { icon: "zap", title: "Less Paperwork", description: "Automate routine admin so staff can focus on students." },
      { icon: "smartphone", title: "Anywhere Access", description: "Web and mobile access for staff, students and parents." },
      { icon: "lock", title: "Secure Records", description: "Role-based access keeps student data protected." },
      { icon: "layers", title: "Scales With You", description: "From one campus to multi-branch institutions." },
    ],
    relatedServices: ["custom-software-development", "mobile-app-development", "website-development"],
    seo: {
      title: "Education Software & School Management System",
      description:
        "School management systems, LMS platforms and education apps — admissions, fees, exams, attendance and online learning in one platform.",
      keywords: ["school management system", "LMS development", "education software", "e-learning platform"],
    },
  },
  {
    slug: "healthcare",
    icon: "healthcare",
    title: "Healthcare",
    tagline: "Hospital & Clinic",
    solution: {
      name: "Hospital Management System",
      summary: "End-to-end hospital and clinic operations.",
      image: "/images/projects/hospital-management.webp",
      imageAlt:
        "Laptop displaying a hospital management dashboard with patient, appointment, billing and pharmacy modules",
    },
    hero: {
      title: "Healthcare Software for Hospitals & Clinics",
      description:
        "Streamline patient care with secure systems for appointments, records, billing, pharmacy and labs — designed around clinical workflows.",
    },
    modules: [
      { icon: "users", title: "Patient Records", description: "Registration, history and electronic medical records." },
      { icon: "calendar", title: "Appointments", description: "Online booking, queues and doctor schedules." },
      { icon: "card", title: "Billing & Insurance", description: "Invoices, payments and insurance claims." },
      { icon: "box", title: "Pharmacy & Inventory", description: "Stock, expiry tracking and dispensing." },
      { icon: "file", title: "Lab & Reports", description: "Test orders, results and printable reports." },
      { icon: "smartphone", title: "Telemedicine", description: "Video consultations and patient apps." },
    ],
    benefits: [
      { icon: "heart", title: "Better Patient Care", description: "Faster access to accurate patient information." },
      { icon: "zap", title: "Shorter Wait Times", description: "Smart scheduling and digital queues." },
      { icon: "lock", title: "Data Privacy", description: "Secure, role-based access to sensitive records." },
      { icon: "chart", title: "Operational Insight", description: "Dashboards for revenue, occupancy and performance." },
    ],
    relatedServices: ["custom-software-development", "mobile-app-development", "ai-automation"],
    seo: {
      title: "Healthcare Software & Hospital Management System",
      description:
        "Hospital and clinic management software — patient records, appointments, billing, pharmacy, lab and telemedicine solutions.",
      keywords: ["hospital management system", "clinic software", "healthcare software development", "telemedicine app"],
    },
  },
  {
    slug: "retail-e-commerce",
    icon: "retail",
    title: "Retail & E-Commerce",
    tagline: "Marts & Chains",
    solution: {
      name: "POS & E-Commerce Platform",
      summary: "Point of sale, inventory and online store in sync.",
      image: "/images/projects/ecommerce-store.webp",
      imageAlt: "Laptop displaying a sportswear store with an orange hoodie campaign and product grid",
    },
    hero: {
      title: "Retail, POS & E-Commerce Solutions",
      description:
        "Connect your stores, warehouse and online shop with POS, inventory and e-commerce systems that keep every channel in sync.",
    },
    modules: [
      { icon: "monitor", title: "Point of Sale", description: "Fast checkout, barcode scanning and receipts." },
      { icon: "box", title: "Inventory Control", description: "Real-time stock across branches and warehouses." },
      { icon: "cart", title: "Online Store", description: "E-commerce synced with your in-store stock." },
      { icon: "users", title: "Customer Loyalty", description: "Rewards, offers and customer profiles." },
      { icon: "truck", title: "Purchasing & Suppliers", description: "Purchase orders, vendors and receiving." },
      { icon: "chart", title: "Sales Analytics", description: "Branch, product and staff performance reports." },
    ],
    benefits: [
      { icon: "refresh", title: "One Source of Truth", description: "Stock and sales synced across every channel." },
      { icon: "zap", title: "Faster Checkout", description: "Shorter queues and happier customers." },
      { icon: "chart", title: "Smarter Buying", description: "Reorder based on real sales data." },
      { icon: "layers", title: "Multi-Branch Ready", description: "Manage every location from one dashboard." },
    ],
    relatedServices: ["e-commerce", "custom-software-development", "mobile-app-development"],
    seo: {
      title: "Retail POS & E-Commerce Software",
      description:
        "Retail POS, inventory management and e-commerce solutions for marts, chains and online sellers.",
      keywords: ["POS software", "retail management system", "inventory management software", "e-commerce solutions"],
    },
  },
  {
    slug: "finance-banking",
    icon: "finance",
    title: "Finance & Banking",
    tagline: "Banking & Fintech",
    solution: {
      name: "Fintech & Accounting Platforms",
      summary: "Secure digital finance, payments and reporting.",
      image: sectionImages.financeDashboard.src,
      imageAlt: sectionImages.financeDashboard.alt,
    },
    hero: {
      title: "Secure Software for Finance & Fintech",
      description:
        "We build secure, compliant platforms for lending, payments, accounting and digital banking — with the reliability financial data demands.",
    },
    modules: [
      { icon: "wallet", title: "Digital Wallets", description: "Accounts, transfers and payment flows." },
      { icon: "file", title: "Loan Management", description: "Applications, approvals, schedules and collections." },
      { icon: "chart", title: "Accounting & Reports", description: "Ledgers, statements and financial dashboards." },
      { icon: "card", title: "Payment Integration", description: "Gateways, cards and bank integrations." },
      { icon: "shield", title: "KYC & Audit Trails", description: "Identity checks, audit trails and controls." },
      { icon: "bot", title: "Fraud Detection", description: "AI-assisted monitoring and alerts." },
    ],
    benefits: [
      { icon: "lock", title: "Security-Focused Design", description: "Encryption, access control and audit logs." },
      { icon: "zap", title: "Faster Processing", description: "Automated approvals and reconciliations." },
      { icon: "eye", title: "Full Visibility", description: "Real-time reporting for every transaction." },
      { icon: "layers", title: "Built to Scale", description: "Architecture ready for growing volumes." },
    ],
    relatedServices: ["custom-software-development", "mobile-app-development", "ai-automation"],
    seo: {
      title: "Fintech & Banking Software Development",
      description:
        "Fintech software development — digital wallets, loan management, accounting, payments and KYC solutions built for security.",
      keywords: ["fintech software development", "banking software", "loan management system", "payment integration"],
    },
  },
  {
    slug: "logistics-fleet",
    icon: "logistics",
    title: "Logistics & Fleet",
    tagline: "Tracking & Fleet",
    solution: {
      name: "Fleet & Delivery Tracking",
      summary: "Live tracking, dispatch and delivery management.",
      image: sectionImages.logisticsDashboard.src,
      imageAlt: sectionImages.logisticsDashboard.alt,
    },
    hero: {
      title: "Logistics & Fleet Management Software",
      description:
        "Track vehicles, plan routes, dispatch deliveries and keep customers informed with real-time logistics platforms and driver apps.",
    },
    modules: [
      { icon: "map", title: "Live GPS Tracking", description: "Real-time vehicle and shipment locations." },
      { icon: "workflow", title: "Dispatch & Routing", description: "Assign jobs and plan efficient routes." },
      { icon: "smartphone", title: "Driver App", description: "Jobs, navigation and proof of delivery." },
      { icon: "box", title: "Warehouse Management", description: "Inbound, outbound and stock locations." },
      { icon: "bell", title: "Customer Notifications", description: "Automatic delivery status updates." },
      { icon: "chart", title: "Fleet Reports", description: "Fuel, mileage, maintenance and performance." },
    ],
    benefits: [
      { icon: "eye", title: "Real-Time Visibility", description: "Know where every vehicle and parcel is." },
      { icon: "wallet", title: "Lower Costs", description: "Optimized routes cut fuel and time." },
      { icon: "users", title: "Happier Customers", description: "Accurate ETAs and live updates." },
      { icon: "shield", title: "Safer Operations", description: "Maintenance alerts and driver monitoring." },
    ],
    relatedServices: ["custom-software-development", "mobile-app-development", "ai-automation"],
    seo: {
      title: "Logistics & Fleet Management Software",
      description:
        "Fleet management and logistics software — GPS tracking, dispatch, routing, driver apps and warehouse management.",
      keywords: ["fleet management software", "logistics software development", "GPS tracking system", "delivery management app"],
    },
  },
  {
    slug: "manufacturing",
    icon: "manufacturing",
    title: "Manufacturing",
    tagline: "Production & ERP",
    solution: {
      name: "Manufacturing ERP",
      summary: "Production, inventory and finance in one system.",
      image: sectionImages.manufacturingDashboard.src,
      imageAlt: sectionImages.manufacturingDashboard.alt,
    },
    hero: {
      title: "ERP & Production Software for Manufacturers",
      description:
        "Plan production, control materials and track costs with ERP systems built around how your factory actually works.",
    },
    modules: [
      { icon: "factory", title: "Production Planning", description: "Work orders, BOMs and capacity planning." },
      { icon: "box", title: "Materials & Inventory", description: "Raw materials, WIP and finished goods." },
      { icon: "check", title: "Quality Control", description: "Inspections, defects and compliance records." },
      { icon: "truck", title: "Procurement", description: "Suppliers, purchase orders and receiving." },
      { icon: "wallet", title: "Costing & Finance", description: "Job costing, invoicing and accounts." },
      { icon: "chart", title: "Production Analytics", description: "Output, downtime and efficiency dashboards." },
    ],
    benefits: [
      { icon: "zap", title: "Higher Output", description: "Better planning means less downtime." },
      { icon: "box", title: "Less Waste", description: "Accurate material tracking and forecasting." },
      { icon: "eye", title: "Shop-Floor Visibility", description: "Live status of every order and machine." },
      { icon: "layers", title: "Connected Teams", description: "Sales, production and finance on one system." },
    ],
    relatedServices: ["custom-software-development", "ai-automation", "mobile-app-development"],
    seo: {
      title: "Manufacturing ERP Software Development",
      description:
        "Manufacturing ERP software — production planning, inventory, quality control, procurement and costing in one system.",
      keywords: ["manufacturing ERP", "production management software", "ERP development", "inventory software"],
    },
  },
] as const;

export function getIndustryBySlug(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}

export function industryHref(slug: string) {
  return `/industries/${slug}`;
}

export const homepageIndustries: IndustryItem[] = industries.map((industry) => ({
  description: industry.tagline,
  href: industryHref(industry.slug),
  icon: industry.icon,
  title: industry.title === "Retail & E-Commerce" ? "Retail & POS" : industry.title.split(" & ")[0],
}));
