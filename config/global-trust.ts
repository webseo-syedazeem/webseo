export type CountryFlagCode = "usa" | "uk" | "canada" | "australia";

export type CoverageCountry = {
  name: string;
  flag: CountryFlagCode;
  verificationStatus: "unverified" | "approved";
};

export type Testimonial = {
  id: string;
  review: string;
  clientName: string;
  designation: string;
  rating: number;
  image: string;
  imageAlt: string;
  isDemo: boolean;
  verificationStatus: "unverified" | "approved";
};

export const coverageCountries: readonly CoverageCountry[] = [
  { name: "USA", flag: "usa", verificationStatus: "unverified" },
  { name: "UK", flag: "uk", verificationStatus: "unverified" },
  { name: "Canada", flag: "canada", verificationStatus: "unverified" },
  { name: "Australia", flag: "australia", verificationStatus: "unverified" },
] as const;

export const testimonials: readonly Testimonial[] = [
  {
    id: "demo-client-01",
    review:
      "WebSEO delivered an outstanding platform for our business. Professional team, clear communication and great results!",
    clientName: "James Carter",
    designation: "CEO, RetailBridge (UK)",
    rating: 5,
    image: "/images/testimonials/demo-client-01.webp",
    imageAlt: "Fictional male executive portrait used for a demo testimonial",
    isDemo: true,
    verificationStatus: "unverified",
  },
  {
    id: "demo-client-02",
    review:
      "The demo project stayed organized from discovery through delivery, with thoughtful communication at every stage.",
    clientName: "Olivia Bennett (Demo)",
    designation: "Fictional preview profile",
    rating: 5,
    image: "/images/testimonials/demo-client-02.webp",
    imageAlt: "Fictional female executive portrait used for a demo testimonial",
    isDemo: true,
    verificationStatus: "unverified",
  },
  {
    id: "demo-client-03",
    review:
      "A polished demonstration of a collaborative process, responsive support and a clear focus on usability.",
    clientName: "Arjun Mehta (Demo)",
    designation: "Fictional preview profile",
    rating: 5,
    image: "/images/testimonials/demo-client-03.webp",
    imageAlt: "Fictional male executive portrait used for a demo testimonial",
    isDemo: true,
    verificationStatus: "unverified",
  },
] as const;

export function getRenderableTestimonials(isProduction: boolean) {
  if (!isProduction) {
    return testimonials;
  }

  return testimonials.filter(
    (testimonial) =>
      testimonial.verificationStatus === "approved" && !testimonial.isDemo,
  );
}
