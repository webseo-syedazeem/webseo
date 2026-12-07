"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

import { FeatureIcon, type FeatureIconName } from "@/components/icons/feature-icon";

import styles from "./admin.module.css";

const groups: { label: string; items: { href: string; label: string; icon: FeatureIconName }[] }[] = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: "chart" }],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/blogs", label: "Blog Posts", icon: "file" },
      { href: "/admin/media", label: "Media Library", icon: "layers" },
    ],
  },
  {
    label: "SEO",
    items: [
      { href: "/admin/seo", label: "Pages SEO", icon: "search" },
      { href: "/admin/settings", label: "Site Settings", icon: "settings" },
    ],
  },
  {
    label: "Sales",
    items: [{ href: "/admin/leads", label: "Leads & Enquiries", icon: "users" }],
  },
  {
    label: "Security",
    items: [{ href: "/admin/activity", label: "Activity Log", icon: "shield" }],
  },
];

function isActive(pathname: string, href: string) {
  return href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
}

type AdminFrameProps = {
  children: ReactNode;
  footer: ReactNode;
};

/** Sidebar navigation + mobile drawer. */
export function AdminFrame({ children, footer }: AdminFrameProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.shell} theme-light`}>
      <div className={styles.mobileBar}>
        <Link className={styles.brand} href="/admin">
          <span>Web<span className={styles.brandAccent}>SEO</span></span>
        </Link>
        <button
          aria-controls="admin-sidebar"
          aria-expanded={open}
          className="button-base button-outline button-sm"
          onClick={() => setOpen((value) => !value)}
          style={{ color: "var(--white)", borderColor: "rgba(255,255,255,0.3)" }}
          type="button"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : ""} theme-dark`} id="admin-sidebar">
        <Link className={styles.brand} href="/admin">
          <span>Web<span className={styles.brandAccent}>SEO</span></span>
          <span className={styles.brandBadge}>Admin</span>
        </Link>

        {/* Clicking any link closes the mobile drawer. */}
        <nav aria-label="Dashboard" onClick={() => setOpen(false)}>
          {groups.map((group) => (
            <div className={styles.navGroup} key={group.label}>
              <p className={styles.navLabel}>{group.label}</p>
              {group.items.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                    href={item.href}
                    key={item.href}
                  >
                    <FeatureIcon name={item.icon} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>{footer}</div>
      </aside>

      <main className={styles.main} id="main-content" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
