import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <div className="flex-1" id="main-content" tabIndex={-1}>
        {children}
      </div>
      <Footer />
    </>
  );
}
