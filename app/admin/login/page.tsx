import type { Metadata } from "next";

import { LoginForm } from "@/components/admin/login-form";
import { adminStyles as styles } from "@/components/admin/ui";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function LoginPage() {
  return (
    <main className={`${styles.loginPage} theme-dark`} id="main-content" tabIndex={-1}>
      <div className={styles.loginCard}>
        <div>
          <p className={styles.brand} style={{ paddingInline: 0, marginBottom: "var(--space-4)" }}>
            <span>Web<span className={styles.brandAccent}>SEO</span></span>
            <span className={styles.brandBadge}>Admin</span>
          </p>
          <h1>Sign in</h1>
          <p>Manage blog posts, page SEO, leads and site settings.</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
