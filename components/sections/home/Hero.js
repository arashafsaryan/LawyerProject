"use client";

import Link from "next/link";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowLeft,
  PhoneCall,
  ShieldCheck,
  Award,
  BookOpen,
  Scale,
  Gavel,
  Landmark,
} from "lucide-react";
import { heroContent } from "@/lib/data/home";
import { site } from "@/lib/data/site";
import styles from "./Hero.module.css";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={styles.hero}>
        <div className={styles.backdropLayer} aria-hidden="true">
          <div className={styles.gridMesh} />
          <div className={styles.goldGlow} />
        </div>

        <div className={`container ${styles.inner}`}>
          {/* Right Column (RTL): Editorial Content */}
          <div className={styles.textContent}>
            <motion.span
              className={styles.badge}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{heroContent.badge}</span>
            </motion.span>

            <motion.h1
              className={styles.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: EASE }}
            >
              {heroContent.headline}
              <br />
              <span className={styles.goldText}>{heroContent.highlightedHeadline}</span>
            </motion.h1>

            <motion.p
              className={styles.desc}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: EASE }}
            >
              من <strong>{site.name}</strong> هستم؛ {heroContent.description}
            </motion.p>

            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: EASE }}
            >
              <Link href={heroContent.primaryCta.href} className="btn btnGold">
                <PhoneCall size={18} aria-hidden="true" />
                {heroContent.primaryCta.label}
              </Link>
              <Link href={heroContent.secondaryCta.href} className="btn btnOutline">
                {heroContent.secondaryCta.label}
                <ArrowLeft size={18} aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.ul
              className={styles.points}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE }}
            >
              <li>
                <Award size={16} aria-hidden="true" />
                <span>{heroContent.trustIndicators[0]}</span>
              </li>
              <li>
                <BookOpen size={16} aria-hidden="true" />
                <span>{heroContent.trustIndicators[1]}</span>
              </li>
              <li>
                <ShieldCheck size={16} aria-hidden="true" />
                <span>{heroContent.trustIndicators[2]}</span>
              </li>
            </motion.ul>
          </div>

          {/* Left Column (RTL): Editorial Portrait Showcase */}
          <div className={styles.portraitWrap}>
            <motion.div
              className={styles.portraitStage}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.12, ease: EASE }}
            >
              <div className={styles.archFrame} aria-hidden="true" />
              <div className={styles.portraitGlow} aria-hidden="true" />

              <motion.div
                className={`${styles.orbitIcon} ${styles.iconTopEnd}`}
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 4.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
              >
                <Scale size={16} strokeWidth={2.1} />
              </motion.div>

              <motion.div
                className={`${styles.orbitIcon} ${styles.iconMidEnd}`}
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 5.2,
                  delay: 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
              >
                <Gavel size={15} strokeWidth={2.1} />
              </motion.div>

              <motion.div
                className={`${styles.orbitIcon} ${styles.iconBottomStart}`}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 5.4,
                  delay: 0.9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                aria-hidden="true"
              >
                <Landmark size={15} strokeWidth={2.1} />
              </motion.div>

              <div className={styles.portraitFrame}>
                <Image
                  src="/images/lawyer/lawyer-portrait-transparent.webp"
                  alt={`پرتره ${site.name}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 88vw, (max-width: 1100px) 38vw, 420px"
                  className={styles.portraitImage}
                />
              </div>

              <div className={styles.portraitCaption}>
                <strong>{site.name}</strong>
                <span>{site.title}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}


