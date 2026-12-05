import type { FeatureIconName } from "@/components/icons/feature-icon";

export type ServiceIconName =
  | "website"
  | "software"
  | "mobile"
  | "automation"
  | "commerce"
  | "design";

export type ServiceItem = {
  href: string;
  icon: ServiceIconName;
  title: string;
};

export type ServiceOffering = {
  icon: FeatureIconName;
  title: string;
  note?: string;
};

export type PricingPlan = {
  name: string;
  icon: FeatureIconName;
  description: string;
  features: readonly string[];
  featured?: boolean;
};

export type ServiceDetail = {
  slug: string;
  icon: ServiceIconName;
  title: string;
  /** Two-line title for cards: [first line, second line] */
  cardTitle: readonly [string, string];
  summary: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: readonly { icon: FeatureIconName; label: string }[];
  };
  offer: {
    heading: string;
    description: string;
    items: readonly ServiceOffering[];
  };
  plans: {
    heading: string;
    description: string;
    items: readonly PricingPlan[];
  };
  technologies: readonly string[];
  projectsHeading: string;
  cta: {
    heading: string;
    description: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: readonly string[];
  };
};

export const services: readonly ServiceDetail[] = [
  {
    slug: "website-development",
    icon: "website",
    title: "Website Development",
    cardTitle: ["Website", "Development"],
    summary:
      "Modern, fast and SEO-friendly websites that convert visitors into customers.",
    hero: {
      eyebrow: "Website Development",
      title: "Professional Website Development Services",
      description:
        "We design and develop high-performance, secure and SEO-friendly websites that grow your business, generate leads and deliver real results.",
      highlights: [
        { icon: "globe", label: "Modern & Responsive" },
        { icon: "zap", label: "Fast & SEO-Ready" },
        { icon: "shield", label: "Secure & Reliable" },
      ],
    },
    offer: {
      heading: "End-to-End Website Development",
      description:
        "From business websites to complex web platforms, we build custom solutions that are visually stunning, user-friendly and built for long-term growth.",
      items: [
        { icon: "monitor", title: "Custom Website Development" },
        { icon: "cart", title: "E-Commerce Solutions" },
        { icon: "globe", title: "WordPress Development" },
        { icon: "settings", title: "Web Application Development" },
        { icon: "layers", title: "Portal & Dashboard Development" },
        { icon: "smartphone", title: "Responsive Web Design" },
        { icon: "search", title: "SEO-Friendly", note: "& Performance Optimized" },
        { icon: "shield", title: "Security & Maintenance" },
        { icon: "cloud", title: "Hosting & Deployment Support" },
        { icon: "puzzle", title: "Third-Party", note: "Integrations (CRM, ERP, etc.)" },
      ],
    },
    plans: {
      heading: "Choose the Right Package for Your Business",
      description:
        "Flexible and transparent packages designed to meet different business needs and budgets.",
      items: [
        {
          name: "Starter",
          icon: "layers",
          description:
            "Perfect for startups and small businesses looking for a professional online presence.",
          features: [
            "Up to 5 Pages",
            "Responsive Design (Mobile & Tablet)",
            "Contact Form",
            "Basic On-Page SEO",
            "1 Month Free Support",
          ],
        },
        {
          name: "Business",
          icon: "rocket",
          featured: true,
          description:
            "A complete solution for growing businesses that need more features and flexibility.",
          features: [
            "Up to 15 Pages",
            "Custom Design (Brand Aligned)",
            "CMS (WordPress / Custom)",
            "SEO Setup & Performance Optimization",
            "Integrations (Analytics, Forms, etc.)",
            "3 Months Free Support",
          ],
        },
        {
          name: "Enterprise",
          icon: "layers",
          description:
            "A scalable, high-performance solution for established businesses and large organizations.",
          features: [
            "Unlimited Pages",
            "Custom Functionality & Integrations",
            "Advanced Security (SSL, Firewall, etc.)",
            "High-Speed & Scalable Hosting Setup",
            "Dedicated Project Manager",
            "6–12 Months Priority Support",
          ],
        },
      ],
    },
    technologies: ["WordPress", "Laravel", "React", "Next.js", "PHP", "Node.js", "MySQL", "AWS"],
    projectsHeading: "Featured Website Projects",
    cta: {
      heading: "Let's Build Your Website",
      description:
        "Have a project in mind? Get a free consultation and a tailored quote for your website development.",
    },
    seo: {
      title: "Website Development Services",
      description:
        "Custom, responsive and SEO-friendly website development — business websites, WordPress, web apps, portals and e-commerce built for speed and growth.",
      keywords: ["website development", "web design company", "WordPress development", "Next.js development", "responsive websites"],
    },
  },
  {
    slug: "custom-software-development",
    icon: "software",
    title: "Custom Software Development",
    cardTitle: ["Custom Software", "Development"],
    summary:
      "Tailored software solutions to automate, manage and scale your business.",
    hero: {
      eyebrow: "Custom Software Development",
      title: "Custom Software Built Around Your Business",
      description:
        "We build secure, scalable software — ERPs, CRMs, portals and management systems — that automate your operations and give you complete control of your data.",
      highlights: [
        { icon: "settings", label: "Tailored Workflows" },
        { icon: "layers", label: "Scalable Architecture" },
        { icon: "lock", label: "Secure by Design" },
      ],
    },
    offer: {
      heading: "Software That Fits the Way You Work",
      description:
        "Off-the-shelf tools force you to adapt. We engineer software around your processes, teams and growth plans.",
      items: [
        { icon: "factory", title: "ERP Systems" },
        { icon: "users", title: "CRM Development" },
        { icon: "layers", title: "Management Systems", note: "School, Hospital, HR" },
        { icon: "chart", title: "Dashboards & Reporting" },
        { icon: "api", title: "API Development", note: "& Integrations" },
        { icon: "database", title: "Database Design", note: "& Migration" },
        { icon: "cloud", title: "SaaS Product Development" },
        { icon: "refresh", title: "Legacy System Modernization" },
        { icon: "workflow", title: "Business Process Automation" },
        { icon: "shield", title: "Maintenance & Support" },
      ],
    },
    plans: {
      heading: "Engagement Models That Fit Your Project",
      description:
        "Choose how you'd like to work with us — from a focused MVP to a long-term dedicated team.",
      items: [
        {
          name: "MVP",
          icon: "rocket",
          description: "Validate your idea quickly with a focused, production-ready first version.",
          features: [
            "Discovery & Requirement Workshop",
            "Core Feature Set",
            "Admin Panel",
            "Cloud Deployment",
            "1 Month Free Support",
          ],
        },
        {
          name: "Business",
          icon: "layers",
          featured: true,
          description: "A complete, custom system for growing teams with multiple modules and roles.",
          features: [
            "Multi-Module System",
            "Role-Based Access Control",
            "Reports & Analytics",
            "Third-Party Integrations",
            "Data Migration",
            "3 Months Free Support",
          ],
        },
        {
          name: "Dedicated Team",
          icon: "users",
          description: "A dedicated team that works as an extension of your company.",
          features: [
            "Dedicated Developers & QA",
            "Project Manager",
            "Agile Sprints & Weekly Demos",
            "Scalable Team Size",
            "Priority Support & SLAs",
          ],
        },
      ],
    },
    technologies: ["Laravel", "Node.js", "React", "Next.js", "Python", "MySQL", "PostgreSQL", "AWS"],
    projectsHeading: "Featured Software Projects",
    cta: {
      heading: "Let's Build Your Software",
      description:
        "Tell us about your workflow and we'll propose a solution, timeline and quote — free of charge.",
    },
    seo: {
      title: "Custom Software Development Company",
      description:
        "Custom software development — ERP, CRM, SaaS, dashboards and management systems engineered around your business processes.",
      keywords: ["custom software development", "ERP development", "CRM development", "SaaS development", "software company"],
    },
  },
  {
    slug: "mobile-app-development",
    icon: "mobile",
    title: "Mobile App Development",
    cardTitle: ["Mobile App", "Development"],
    summary:
      "High-performance iOS & Android apps with great user experience.",
    hero: {
      eyebrow: "Mobile App Development",
      title: "iOS & Android Apps People Love to Use",
      description:
        "From idea to App Store and Google Play, we design and build fast, intuitive mobile apps that engage users and grow your business.",
      highlights: [
        { icon: "smartphone", label: "iOS & Android" },
        { icon: "zap", label: "Native Performance" },
        { icon: "bell", label: "Engaging UX" },
      ],
    },
    offer: {
      heading: "Complete Mobile App Development",
      description:
        "We handle strategy, design, development, launch and growth — so your app is ready for real users from day one.",
      items: [
        { icon: "smartphone", title: "iOS App Development" },
        { icon: "smartphone", title: "Android App Development" },
        { icon: "layers", title: "Cross-Platform Apps", note: "Flutter & React Native" },
        { icon: "palette", title: "Mobile UI/UX Design" },
        { icon: "api", title: "Backend & API Development" },
        { icon: "card", title: "In-App Payments" },
        { icon: "bell", title: "Push Notifications" },
        { icon: "map", title: "Maps & Location Features" },
        { icon: "rocket", title: "App Store Launch" },
        { icon: "refresh", title: "Maintenance & Updates" },
      ],
    },
    plans: {
      heading: "Packages for Every Stage",
      description: "Start lean and scale up as your users grow.",
      items: [
        {
          name: "Starter",
          icon: "smartphone",
          description: "A clean, focused app to launch your idea on one platform.",
          features: [
            "Single Platform (iOS or Android)",
            "Up to 8 Screens",
            "Basic Backend & Admin",
            "Store Submission",
            "1 Month Free Support",
          ],
        },
        {
          name: "Business",
          icon: "rocket",
          featured: true,
          description: "A full-featured app on both platforms for growing businesses.",
          features: [
            "iOS & Android (Cross-Platform)",
            "Custom UI/UX Design",
            "User Accounts & Payments",
            "Push Notifications & Analytics",
            "Admin Dashboard",
            "3 Months Free Support",
          ],
        },
        {
          name: "Enterprise",
          icon: "layers",
          description: "Complex, high-scale apps with advanced integrations.",
          features: [
            "Native or Cross-Platform",
            "Enterprise Integrations",
            "Offline Mode & Real-Time Sync",
            "Advanced Security",
            "Dedicated Project Manager",
            "6–12 Months Priority Support",
          ],
        },
      ],
    },
    technologies: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Node.js", "Laravel", "AWS"],
    projectsHeading: "Featured App Projects",
    cta: {
      heading: "Let's Build Your App",
      description:
        "Share your app idea and get a free consultation, feature plan and quote from our team.",
    },
    seo: {
      title: "Mobile App Development Services",
      description:
        "iOS, Android and cross-platform mobile app development with Flutter and React Native — design, development, launch and support.",
      keywords: ["mobile app development", "iOS app development", "Android app development", "Flutter app", "React Native app"],
    },
  },
  {
    slug: "ai-automation",
    icon: "automation",
    title: "AI & Automation Solutions",
    cardTitle: ["AI & Automation", "Solutions"],
    summary:
      "Leverage AI to automate workflows, improve efficiency and unlock new opportunities.",
    hero: {
      eyebrow: "AI & Automation",
      title: "AI & Automation That Saves Time and Money",
      description:
        "We help businesses put AI to work — chatbots, document processing, smart workflows and integrations that cut manual effort and speed up decisions.",
      highlights: [
        { icon: "bot", label: "AI Assistants" },
        { icon: "workflow", label: "Smart Workflows" },
        { icon: "chart", label: "Data Insights" },
      ],
    },
    offer: {
      heading: "Practical AI for Real Business Problems",
      description:
        "We focus on automations that pay for themselves — measurable time saved, fewer errors and faster service.",
      items: [
        { icon: "bot", title: "AI Chatbots", note: "& Virtual Assistants" },
        { icon: "workflow", title: "Workflow Automation" },
        { icon: "file", title: "Document Processing", note: "OCR & Data Extraction" },
        { icon: "chart", title: "Predictive Analytics" },
        { icon: "sparkles", title: "Generative AI Integration" },
        { icon: "chat", title: "Customer Support Automation" },
        { icon: "puzzle", title: "CRM & ERP Automation" },
        { icon: "database", title: "Data Pipelines" },
        { icon: "search", title: "AI-Powered Search" },
        { icon: "shield", title: "Secure & Private AI Setup" },
      ],
    },
    plans: {
      heading: "Start Small, Automate More",
      description: "Pick the starting point that fits your goals and scale once results are proven.",
      items: [
        {
          name: "Pilot",
          icon: "sparkles",
          description: "Automate one high-impact process and measure the results.",
          features: [
            "Process Audit",
            "One Automation or Chatbot",
            "Integration with Existing Tools",
            "Usage Report",
            "1 Month Free Support",
          ],
        },
        {
          name: "Growth",
          icon: "rocket",
          featured: true,
          description: "Connected automations across sales, support and operations.",
          features: [
            "Multiple Workflows",
            "AI Assistant Trained on Your Data",
            "CRM / ERP Integration",
            "Analytics Dashboard",
            "Team Training",
            "3 Months Free Support",
          ],
        },
        {
          name: "Enterprise",
          icon: "layers",
          description: "Custom AI systems with governance, security and scale.",
          features: [
            "Custom AI Models & Pipelines",
            "Private / On-Premise Deployment",
            "Role-Based Access & Audit Logs",
            "Performance Monitoring",
            "Dedicated AI Engineer",
            "Priority Support & SLAs",
          ],
        },
      ],
    },
    technologies: ["Python", "OpenAI", "LangChain", "Node.js", "n8n", "Zapier", "PostgreSQL", "AWS"],
    projectsHeading: "Featured Automation Projects",
    cta: {
      heading: "Let's Automate Your Business",
      description:
        "Tell us which tasks slow your team down and we'll show you what AI can automate.",
    },
    seo: {
      title: "AI & Automation Solutions",
      description:
        "AI chatbots, workflow automation, document processing and generative AI integrations that reduce manual work and improve efficiency.",
      keywords: ["AI automation", "AI chatbot development", "business process automation", "generative AI", "workflow automation"],
    },
  },
  {
    slug: "e-commerce",
    icon: "commerce",
    title: "E-Commerce Solutions",
    cardTitle: ["E-Commerce", "Solutions"],
    summary:
      "Complete e-commerce stores with secure payments, inventory and order management.",
    hero: {
      eyebrow: "E-Commerce Solutions",
      title: "Online Stores Built to Sell More",
      description:
        "We build fast, secure and conversion-focused online stores with payments, inventory, shipping and marketing tools built in.",
      highlights: [
        { icon: "cart", label: "Conversion-Focused" },
        { icon: "card", label: "Secure Payments" },
        { icon: "box", label: "Inventory & Orders" },
      ],
    },
    offer: {
      heading: "Everything You Need to Sell Online",
      description:
        "From product catalog to checkout and fulfilment, we build stores that are easy to manage and easy to buy from.",
      items: [
        { icon: "cart", title: "Custom Online Stores" },
        { icon: "globe", title: "Shopify & WooCommerce" },
        { icon: "users", title: "Multi-Vendor Marketplaces" },
        { icon: "card", title: "Payment Gateway Integration" },
        { icon: "box", title: "Inventory Management" },
        { icon: "truck", title: "Shipping & Fulfilment" },
        { icon: "smartphone", title: "Mobile Commerce Apps" },
        { icon: "monitor", title: "POS Integration" },
        { icon: "search", title: "Product SEO", note: "& Performance" },
        { icon: "chart", title: "Sales Analytics" },
      ],
    },
    plans: {
      heading: "Store Packages for Every Business",
      description: "Launch quickly or go fully custom — every store is built for growth.",
      items: [
        {
          name: "Starter Store",
          icon: "cart",
          description: "Everything you need to start selling online.",
          features: [
            "Up to 100 Products",
            "Responsive Storefront",
            "Payment Gateway Setup",
            "Basic Product SEO",
            "1 Month Free Support",
          ],
        },
        {
          name: "Business Store",
          icon: "rocket",
          featured: true,
          description: "A branded store with advanced features for growing sales.",
          features: [
            "Unlimited Products",
            "Custom Design",
            "Inventory & Order Management",
            "Shipping & Tax Rules",
            "Marketing & Analytics Integrations",
            "3 Months Free Support",
          ],
        },
        {
          name: "Marketplace",
          icon: "users",
          description: "Multi-vendor platforms and high-volume commerce.",
          features: [
            "Multi-Vendor Dashboard",
            "Commission & Payout Management",
            "ERP / POS Integration",
            "High-Traffic Infrastructure",
            "Dedicated Project Manager",
            "6–12 Months Priority Support",
          ],
        },
      ],
    },
    technologies: ["Shopify", "WooCommerce", "Laravel", "Next.js", "React", "Node.js", "Stripe", "AWS"],
    projectsHeading: "Featured E-Commerce Projects",
    cta: {
      heading: "Let's Build Your Online Store",
      description:
        "Get a free consultation and a tailored quote for your e-commerce store.",
    },
    seo: {
      title: "E-Commerce Development Solutions",
      description:
        "Custom e-commerce development — Shopify, WooCommerce and custom stores with secure payments, inventory and order management.",
      keywords: ["e-commerce development", "online store development", "Shopify development", "WooCommerce development", "marketplace development"],
    },
  },
  {
    slug: "ui-ux-design",
    icon: "design",
    title: "UI/UX Design",
    cardTitle: ["UI/UX", "Design"],
    summary:
      "User-centric, modern and engaging designs that create lasting impressions.",
    hero: {
      eyebrow: "UI/UX Design",
      title: "UI/UX Design That Users Remember",
      description:
        "We research, design and test interfaces that are beautiful, intuitive and built to convert — for websites, apps and software.",
      highlights: [
        { icon: "users", label: "User-Centric" },
        { icon: "palette", label: "Modern Visuals" },
        { icon: "eye", label: "Tested & Proven" },
      ],
    },
    offer: {
      heading: "Design From Research to Pixel-Perfect UI",
      description:
        "Good design is more than looks. We combine research, strategy and craft to create experiences that work.",
      items: [
        { icon: "search", title: "User Research" },
        { icon: "layout", title: "Wireframing" },
        { icon: "palette", title: "Visual UI Design" },
        { icon: "app", title: "Interactive Prototypes" },
        { icon: "smartphone", title: "Mobile App Design" },
        { icon: "monitor", title: "Website Design" },
        { icon: "layers", title: "Design Systems" },
        { icon: "eye", title: "Usability Testing" },
        { icon: "pen", title: "Branding", note: "& Visual Identity" },
        { icon: "refresh", title: "UX Audit & Redesign" },
      ],
    },
    plans: {
      heading: "Design Packages",
      description: "From a quick UX audit to a complete design system.",
      items: [
        {
          name: "UX Audit",
          icon: "eye",
          description: "Find and fix what's stopping your users from converting.",
          features: [
            "Heuristic Review",
            "User Flow Analysis",
            "Prioritized Recommendations",
            "Quick-Win Mockups",
            "Walkthrough Session",
          ],
        },
        {
          name: "Product Design",
          icon: "rocket",
          featured: true,
          description: "End-to-end design for a website, app or platform.",
          features: [
            "Research & User Flows",
            "Wireframes & Prototypes",
            "High-Fidelity UI",
            "Responsive Layouts",
            "Developer Handoff",
            "2 Revision Rounds",
          ],
        },
        {
          name: "Design System",
          icon: "layers",
          description: "A scalable design language for products and teams.",
          features: [
            "Brand & Visual Foundations",
            "Component Library",
            "Usage Guidelines",
            "Accessibility Standards",
            "Ongoing Design Support",
          ],
        },
      ],
    },
    technologies: ["Figma", "Adobe XD", "Illustrator", "Photoshop", "Framer", "Webflow", "React", "Next.js"],
    projectsHeading: "Featured Design Projects",
    cta: {
      heading: "Let's Design Your Product",
      description:
        "Book a free consultation and see how better design can grow your business.",
    },
    seo: {
      title: "UI/UX Design Services",
      description:
        "UI/UX design services — user research, wireframes, prototypes, mobile and web interface design and design systems.",
      keywords: ["UI UX design", "UX design agency", "app design", "website design", "design system"],
    },
  },
] as const;

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function serviceHref(slug: string) {
  return `/services/${slug}`;
}

export const homepageServices: ServiceItem[] = services.map((service) => ({
  href: serviceHref(service.slug),
  icon: service.icon,
  title: service.title,
}));
