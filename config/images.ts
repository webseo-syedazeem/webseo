/**
 * Single source of truth for page imagery. Each image is used in exactly
 * one place — to change a page's image, replace the file in
 * public/images/pages (same name) or update the entry here.
 */
export type PageImage = { src: string; alt: string; width: number };

const page = (name: string, alt: string): PageImage => ({
  src: `/images/pages/${name}.webp`,
  alt,
  // Every file in public/images/pages is 1500px wide; smaller copies are
  // made by `npm run images` (see components/ui/responsive-image.tsx).
  width: 1500,
});

/** Hero images for the main pages. */
export const pageHeroImages = {
  services: page("services-hero", "Developer writing code across multiple monitors in a dark office"),
  solutions: page("solutions-hero", "Laptop and tablet showing business analytics dashboards on a desk"),
  industries: page("industries-hero", "Globe connected to buildings representing education, healthcare, retail, finance, logistics and manufacturing"),
  portfolio: page("portfolio-hero", "Laptop, tablet and phone displaying websites and app dashboards"),
  about: page("about-hero", "Team in a meeting room reviewing app designs and charts on a large screen"),
  blog: page("blog-hero", "Writer working on an article on a laptop beside a notebook and coffee"),
  contact: page("contact-hero", "Support consultant wearing a headset talking with a client at a desk"),
} as const;

/** Hero images for each service page, keyed by service slug. */
export const serviceHeroImages: Record<string, PageImage> = {
  "website-development": page("service-website-development", "Responsive website shown on a laptop and phone with wireframe panels behind"),
  "custom-software-development": page("service-custom-software", "Developer reviewing a custom business dashboard on a large monitor"),
  "mobile-app-development": page("service-mobile-app", "Three smartphones displaying mobile app screens"),
  "ai-automation": page("service-ai-automation", "Robotic hand touching a glowing AI processor surrounded by automation icons"),
  "e-commerce": page("service-ecommerce", "Online store on a laptop and phone beside a shopping cart and delivery boxes"),
  "ui-ux-design": page("service-ui-ux", "Designer creating app interface layouts on a monitor and drawing tablet"),
};

/** Hero images for each industry page, keyed by industry slug. */
export const industryHeroImages: Record<string, PageImage> = {
  education: page("industry-education", "Teacher presenting on a smart board while students learn on laptops and tablets"),
  healthcare: page("industry-healthcare", "Doctor reviewing patient records on a tablet in a hospital"),
  "retail-e-commerce": page("industry-retail", "Shop assistant using a touchscreen point-of-sale system at a store counter"),
  "finance-banking": page("industry-finance", "Banking app on a phone and tablet with financial charts, a card and coins"),
  "logistics-fleet": page("industry-logistics", "Delivery trucks at a warehouse with a laptop showing a fleet tracking map"),
  manufacturing: page("industry-manufacturing", "Factory engineer checking production data on a tablet beside a robotic assembly line"),
};

/** In-page section images. */
export const sectionImages = {
  aboutTeam: page("about-team", "WebSEO team members collaborating around laptops in the office"),
  financeDashboard: page("solution-finance-dashboard", "Laptop displaying a finance dashboard with accounts, charts and transactions"),
  logisticsDashboard: page("solution-logistics-dashboard", "Laptop displaying a fleet tracking dashboard with a route map and delivery list"),
  manufacturingDashboard: page("solution-manufacturing-dashboard", "Laptop displaying a manufacturing ERP dashboard with production and stock charts"),
} as const;

/** Image shown when a link to the site is shared on social networks. */
export const defaultOgImage = "/images/og-default.jpg";
