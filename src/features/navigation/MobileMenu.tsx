"use client";

import { useState } from "react";
import styles from "./MobileMenu.module.css";

type MobileMenuProps = {
  menuLabel: string;
  closeLabel: string;
  items: ReadonlyArray<{
    href: string;
    label: string;
  }>;
};

export function MobileMenu({ menuLabel, closeLabel, items }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.mobileMenu}>
      <button
        className={styles.toggle}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? closeLabel : menuLabel}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{isOpen ? closeLabel : menuLabel}</span>
        <span className={styles.icon} aria-hidden="true">
          <i />
          <i />
        </span>
      </button>

      {isOpen ? (
        <nav className={styles.panel} id="mobile-navigation" aria-label={menuLabel}>
          {items.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
