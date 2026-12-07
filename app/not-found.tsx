import type { Metadata } from "next";
import Link from "next/link";

import { ArrowIcon } from "@/components/icons/feature-icon";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { buttonStyles, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="theme-dark flex-1" id="main-content" tabIndex={-1}>
        <Container className="flex flex-col items-start gap-5 py-24" size="lg">
          <p className="eyebrow">Error 404</p>
          <h1 style={{ fontSize: "var(--fs-page-title)" }}>
            This page could not be <span style={{ color: "var(--brand-500)" }}>found</span>
          </h1>
          <p className="text-lead">
            The page may have moved, or the link may be incorrect. Try one of these instead.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className={buttonStyles({ size: "lg" })} href="/">
              Back to Home
              <ArrowIcon />
            </Link>
            <Link className={buttonStyles({ size: "lg", variant: "outline" })} href="/services">
              Our Services
            </Link>
            <Link className={buttonStyles({ size: "lg", variant: "outline" })} href="/contact">
              Contact Us
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
