"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Menu, X, Phone, ArrowUpLeft, Scale, Sparkles } from "lucide-react";
import { navLinks } from "@/lib/data/navigation";
import { site } from "@/lib/data/site";
import styles from "./Header.module.css";

const EASE = [0.22, 1, 0.36, 1];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > 20;
      setScrolled((currentScrolled) =>
        currentScrolled === nextScrolled ? currentScrolled : nextScrolled,
      );
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, handleKeyDown]);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1060px)");

    const handleViewportChange = (event) => {
      if (!event.matches) {
        setOpen(false);
      }
    };

    handleViewportChange(mediaQuery);
    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      mediaQuery.removeEventListener("change", handleViewportChange);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.header
        initial={{ y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${
          open ? styles.menuOpen : ""
        }`}
      >
        <div className={styles.topShimmerLine} aria-hidden="true" />

        <div className={`container ${styles.inner}`}>
          {/* Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            className={styles.brand}
            aria-label={`${site.name} - صفحه اصلی`}
          >
            <div className={styles.logoFrame}>
              <Image
                src="/images/brand/law-firm-logo.webp"
                alt={site.name}
                width={180}
                height={64}
                priority
                className={styles.brandLogo}
              />
            </div>

            <div className={styles.brandMeta}>
              <span className={styles.brandName}>{site.name}</span>
              <span className={styles.brandTagline}>
                <Scale size={12} strokeWidth={2.2} aria-hidden="true" />
                <span>{site.title}</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (> 1060px) */}
          <nav className={styles.desktopNav} aria-label="ناوبری اصلی">
            <ul className={styles.navList}>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href} className={styles.navItem}>
                    <Link
                      href={link.href}
                      className={`${styles.navLink} ${
                        isActive ? styles.navLinkActive : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span className={styles.navLabel}>{link.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop Actions (> 1060px) */}
          <div className={styles.desktopActions}>
            <a
              href={site.phoneHref}
              className={styles.phonePill}
              title="تماس مستقیم با دفتر حقوقی"
            >
              <span className={styles.phoneIconWrap}>
                <span className={styles.pulseDot} aria-hidden="true" />
                <Phone size={15} strokeWidth={2.2} />
              </span>
              <span dir="ltr" className={styles.phoneNumber}>
                {site.phone}
              </span>
            </a>

            <Link href="/contact" className={styles.ctaButton}>
              <span>درخواست مشاوره</span>
              <ArrowUpLeft
                size={16}
                strokeWidth={2.3}
                className={styles.ctaArrow}
              />
            </Link>
          </div>

          {/* Tablet & Mobile Controls (<= 1060px) */}
          <div className={styles.compactControls}>
            <a
              href={site.phoneHref}
              className={styles.compactPhoneBtn}
              aria-label={`تماس با ${site.phone}`}
            >
              <span className={styles.pulseDot} aria-hidden="true" />
              <Phone size={17} strokeWidth={2.2} />
            </a>

            <Link
              href="/contact"
              onClick={closeMenu}
              className={styles.compactCta}
            >
              <Sparkles size={14} strokeWidth={2.2} />
              <span>مشاوره</span>
            </Link>

            <button
              type="button"
              className={`${styles.burgerBtn} ${open ? styles.burgerActive : ""}`}
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "بستن منو" : "باز کردن منو"}
              aria-expanded={open}
              aria-controls="mobile-panel"
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Backdrop & Sheet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="header-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              className={styles.backdrop}
              onClick={closeMenu}
              aria-hidden="true"
            />

            <motion.aside
              key="header-sheet"
              id="mobile-panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE }}
              className={styles.sheet}
              aria-label="منوی ناوبری"
            >
              <div className={styles.sheetTopBar}>
                <span className={styles.sheetBadge}>
                  پذیرش پرونده و مشاوره تخصصی
                </span>
              </div>

              <nav className={styles.sheetNav}>
                {navLinks.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      className={`${styles.sheetLink} ${
                        isActive ? styles.sheetLinkActive : ""
                      }`}
                    >
                      <span className={styles.sheetNum}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className={styles.sheetLabel}>{link.label}</span>
                      {isActive && (
                        <span className={styles.activePill}>فعال</span>
                      )}
                      <ArrowUpLeft size={16} className={styles.sheetArrow} />
                    </Link>
                  );
                })}
              </nav>

              <div className={styles.sheetFooter}>
                <a href={site.phoneHref} className={styles.sheetPhoneCard}>
                  <span className={styles.sheetPhoneIcon}>
                    <Phone size={18} />
                  </span>
                  <div className={styles.sheetPhoneText}>
                    <small>خط مستقیم ارتباط</small>
                    <strong dir="ltr">{site.phone}</strong>
                  </div>
                </a>

                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className={styles.sheetCta}
                >
                  <span>رزرو جلسه مشاوره حقوقی</span>
                  <ArrowUpLeft size={18} strokeWidth={2.4} />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
