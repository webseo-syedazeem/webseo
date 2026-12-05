export type FeaturedProject = {
  slug: string;
  title: string;
  description: string;
  category: string;
  categoryNote: string;
  image: string;
  imageAlt: string;
  href: string;
  industry: string;
  services: readonly string[];
  technologies: readonly string[];
};

export const featuredProjects: readonly FeaturedProject[] = [
  {
    slug: "school-management-system",
    title: "School Management System",
    description: "Complete student, staff and academic management",
    category: "Education Portal",
    categoryNote: "eLearning / LMS",
    image: "/images/projects/school-management.webp",
    imageAlt:
      "Laptop displaying a school management dashboard with student, teacher and analytics modules",
    href: "/portfolio#school-management-system",
    industry: "education",
    services: ["custom-software-development", "website-development", "ui-ux-design"],
    technologies: ["Laravel", "React", "MySQL"],
  },
  {
    slug: "hospital-management-system",
    title: "Hospital Management System",
    description: "End-to-end hospital and clinic operations",
    category: "Healthcare System",
    categoryNote: "Hospital & Clinic",
    image: "/images/projects/hospital-management.webp",
    imageAlt:
      "Laptop displaying a hospital management dashboard with patient, appointment, billing and pharmacy modules",
    href: "/portfolio#hospital-management-system",
    industry: "healthcare",
    services: ["custom-software-development", "ai-automation", "ui-ux-design"],
    technologies: ["Node.js", "React", "PostgreSQL"],
  },
  {
    slug: "e-commerce-store",
    title: "E-Commerce Store",
    description: "Modern, high-converting online store",
    category: "E-Commerce Website",
    categoryNote: "Retail & Fashion",
    image: "/images/projects/ecommerce-store.webp",
    imageAlt:
      "Laptop displaying a sportswear store with an orange hoodie campaign and product grid",
    href: "/portfolio#e-commerce-store",
    industry: "retail-e-commerce",
    services: ["e-commerce", "website-development", "mobile-app-development", "ui-ux-design"],
    technologies: ["Next.js", "Node.js", "Stripe"],
  },
] as const;

/** Projects for a service page: related work first, then the rest. */
export function getProjectsForService(slug: string) {
  const related = featuredProjects.filter((project) => project.services.includes(slug));
  const others = featuredProjects.filter((project) => !project.services.includes(slug));
  return [...related, ...others].slice(0, 3);
}
