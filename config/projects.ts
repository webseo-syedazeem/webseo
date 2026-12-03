export type FeaturedProject = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
};

export const featuredProjects: readonly FeaturedProject[] = [
  {
    title: "School Management System",
    description: "Complete student, staff and academic management",
    image: "/images/projects/school-management.webp",
    imageAlt:
      "Laptop displaying a school management dashboard with student, teacher and analytics modules",
    href: "/portfolio",
  },
  {
    title: "Hospital Management System",
    description: "End-to-end hospital and clinic operations",
    image: "/images/projects/hospital-management.webp",
    imageAlt:
      "Laptop displaying a hospital management dashboard with patient, appointment, billing and pharmacy modules",
    href: "/portfolio",
  },
  {
    title: "E-Commerce Store",
    description: "Modern, high-converting online store",
    image: "/images/projects/ecommerce-store.webp",
    imageAlt:
      "Laptop displaying a sportswear store with an orange hoodie campaign and product grid",
    href: "/portfolio",
  },
] as const;
