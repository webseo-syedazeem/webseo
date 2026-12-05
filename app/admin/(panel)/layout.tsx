import Link from "next/link";
import { Suspense, type ReactNode } from "react";

import { logout } from "@/app/admin/actions/auth";
import { AdminFrame } from "@/components/admin/admin-nav";
import { adminStyles as styles } from "@/components/admin/ui";
import { FeatureIcon } from "@/components/icons/feature-icon";
import { requireAdmin } from "@/lib/auth";

// The dashboard reads the session cookie on every request.
export const instant = false;

async function AdminGate({ children }: { children: ReactNode }) {
  const session = await requireAdmin();

  return (
    <AdminFrame
      footer={
        <>
          <Link className={styles.navLink} href="/" target="_blank">
            <FeatureIcon name="globe" />
            View Website
          </Link>
          <form action={logout}>
            <button className={`${styles.navLink} ${styles.logoutButton}`} type="submit">
              <FeatureIcon name="lock" />
              Sign out
            </button>
          </form>
          <p className={styles.userEmail} title={session.email}>
            {session.email}
          </p>
        </>
      }
    >
      {children}
    </AdminFrame>
  );
}

function AdminLoading() {
  return (
    <div className={`${styles.loginPage} theme-dark`} role="status">
      <p className={styles.brand}>
        <span>Web<span className={styles.brandAccent}>SEO</span></span>
      </p>
    </div>
  );
}

export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}
