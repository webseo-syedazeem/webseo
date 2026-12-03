"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, type KeyboardEvent } from "react";

import { buttonStyles } from "@/components/ui";

import type { NavigationItem } from "./desktop-navigation";
import styles from "./header.module.css";

type MobileNavigationProps = {
  navigation: NavigationItem[];
};

export function MobileNavigation({ navigation }: MobileNavigationProps) {
  const menuRef = useRef<HTMLDetailsElement>(null);

  const closeMenu = useCallback(() => {
    if (!menuRef.current?.open) return;

    menuRef.current.querySelectorAll("details[open]").forEach((details) => {
      details.removeAttribute("open");
    });
    menuRef.current.open = false;
    menuRef.current
      .querySelector<HTMLElement>(":scope > summary")
      ?.focus();
  }, []);

  useEffect(() => {
    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape" || !menuRef.current?.open) return;

      event.preventDefault();
      closeMenu();
    }

    document.addEventListener("keydown", handleEscape, true);
    return () => document.removeEventListener("keydown", handleEscape, true);
  }, [closeMenu]);

  function handleKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape") closeMenu();
  }

  return (
    <details
      className={styles.mobileMenu}
      onKeyDown={handleKeyDown}
      ref={menuRef}
    >
      <summary aria-label="Navigation menu">
        <span aria-hidden="true" className={styles.menuIcon}>
          <span />
          <span />
          <span />
        </span>
      </summary>
      <div className={styles.mobilePanel}>
        <nav aria-label="Mobile navigation">
          <ul className={styles.mobileNavList}>
            {navigation.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <details className={styles.mobileSubmenu}>
                    <summary>
                      {item.label}
                      <span aria-hidden="true" className={styles.chevron} />
                    </summary>
                    <ul>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link className={styles.mobileLink} href={item.href}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.mobileActions}>
          <Link
            className={buttonStyles({ className: styles.quoteButton, size: "sm" })}
            href="/contact#quote"
          >
            Get a Free Quote
            <svg
              aria-hidden="true"
              className={styles.arrowIcon}
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </Link>
        </div>
      </div>
    </details>
  );
}
