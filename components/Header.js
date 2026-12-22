"use client";

import { useState } from "react";
import styles from "./Header.module.css";
import { facebookUrl, instagramUrl, parliamentUrl } from "@/lib/socialLinks";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#record", label: "Track Record" },
  { href: "#priorities", label: "Priorities" },
  { href: "#contact", label: "Connect" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.topbar}>
        <div className={`container ${styles.topbarInner}`}>
          <span className={styles.topbarText}>
            County Woman Representative for Kiambu <span className={styles.divider}>|</span> UDA <span className={styles.divider}>|</span> #MaitùNoWamùratha2027
          </span>
          <div className={styles.topLinks}>
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={parliamentUrl} target="_blank" rel="noopener noreferrer">Parliament</a>
          </div>
        </div>
      </div>
      <div className={`container ${styles.nav}`}>
        <a className={styles.brand} href="#home" aria-label="Anne Wanjiku Muratha home" onClick={closeMenu}>
          <div className={styles.mark}>AM</div>
          <div className={styles.brandText}>
            <span className={styles.name}>Anne Wanjiku Muratha</span>
            <span className={styles.role}>Mama County · Kiambu</span>
          </div>
        </a>
        <nav id="primary-navigation" className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ""}`} aria-label="Primary navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>{link.label}</a>
              </li>
            ))}
          </ul>
          <a className={styles.mobileCta} href="#contact" onClick={closeMenu}>Join the Movement</a>
        </nav>
        <a className={styles.cta} href="#contact">Join the Movement</a>
        <button
          className={styles.menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
