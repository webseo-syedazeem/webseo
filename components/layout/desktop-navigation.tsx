"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";

import styles from "./header.module.css";

export type NavigationItem = {
  href: string;
  label: string;
  children?: Array<{
    href: string;
    label: string;
  }>;
};

type DesktopNavigationProps = {
  navigation: NavigationItem[];
};

const closeDelay = 120;

export function DesktopNavigation({ navigation }: DesktopNavigationProps) {
  const [openHref, setOpenHref] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suppressFocusOpen = useRef(false);
  const triggerRefs = useRef(new Map<string, HTMLButtonElement>());
  const panelRefs = useRef(new Map<string, HTMLDivElement>());

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (href: string) => {
      cancelClose();
      setOpenHref(href);
    },
    [cancelClose],
  );

  const closeMenu = useCallback(() => {
    cancelClose();
    setOpenHref(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenHref(null), closeDelay);
  }, [cancelClose]);

  useEffect(() => cancelClose, [cancelClose]);

  useEffect(() => {
    if (!openHref) return;

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape") return;

      event.preventDefault();
      event.stopPropagation();
      suppressFocusOpen.current = true;
      setOpenHref(null);
      requestAnimationFrame(() => {
        triggerRefs.current.get(openHref ?? "")?.focus();
        suppressFocusOpen.current = false;
      });
    }

    document.addEventListener("keydown", handleEscape, true);
    return () => document.removeEventListener("keydown", handleEscape, true);
  }, [openHref]);

  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      scheduleClose();
    }
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLLIElement>,
    item: NavigationItem,
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu(item.href);
      requestAnimationFrame(() => {
        panelRefs.current.get(item.href)?.querySelector("a")?.focus();
      });
    }
  }

  return (
    <nav aria-label="Primary navigation" className={styles.desktopNav}>
      <ul className={styles.navList}>
        {navigation.map((item, index) => {
          if (!item.children) {
            return (
              <li key={item.href}>
                <Link className={styles.navLink} href={item.href}>
                  {item.label}
                </Link>
              </li>
            );
          }

          const isOpen = openHref === item.href;
          const panelId = `desktop-submenu-${index}`;

          return (
            <li
              className={`${styles.dropdown} ${isOpen ? styles.dropdownOpen : ""}`}
              key={item.href}
              onBlur={handleBlur}
              onFocus={() => {
                if (!suppressFocusOpen.current) openMenu(item.href);
              }}
              onKeyDown={(event) => handleKeyDown(event, item)}
              onMouseEnter={() => openMenu(item.href)}
              onMouseLeave={scheduleClose}
            >
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className={styles.dropdownTrigger}
                onClick={() => (isOpen ? closeMenu() : openMenu(item.href))}
                ref={(node) => {
                  if (node) triggerRefs.current.set(item.href, node);
                }}
                type="button"
              >
                {item.label}
                <span aria-hidden="true" className={styles.chevron} />
              </button>
              <div
                aria-hidden={!isOpen}
                className={styles.dropdownPanel}
                id={panelId}
                inert={!isOpen}
                ref={(node) => {
                  if (node) panelRefs.current.set(item.href, node);
                }}
              >
                <ul>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link href={child.href}>{child.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
