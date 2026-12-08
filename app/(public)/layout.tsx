import type { ReactNode } from "react";

import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getSiteSettings } from "@/lib/data/settings";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  // Public pages only: the dashboard has its own layout and is never tracked.
  const { gaMeasurementId } = await getSiteSettings();

  return (
    <>
      <Header />
      <div className="flex-1" id="main-content" tabIndex={-1}>
        {children}
      </div>
      <Footer />
      {gaMeasurementId ? <GoogleAnalytics measurementId={gaMeasurementId} /> : null}
    </>
  );
}
