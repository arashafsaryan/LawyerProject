'use client';

import Link from 'next/link';
import { PhoneCall, ArrowLeft } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { site } from '@/lib/data/site';
import styles from './ConsultCta.module.css';

export default function ConsultCta({
  title = 'حق شما، دفاعی قوی می‌طلبد',
  desc = 'در یک جلسه مشاوره، مسیر حقوقی پرونده‌تان را روشن می‌کنیم؛ صادقانه، محرمانه و بدون هیچ تعهدی.',
}) {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.content}>
          <span className="eyebrow">مشاوره حقوقی</span>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.desc}>{desc}</p>
          <div className={styles.actions}>
            <Link href="/contact" className="btn btnGold">
              <PhoneCall size={18} />
              درخواست مشاوره حقوقی
            </Link>
            <a href={site.phoneHref} className="btn btnOutline">
              تماس مستقیم: <span dir="ltr">{site.phone}</span>
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.15} className={styles.side}>
          <div className={styles.emblem}>
            <ScaleEmblem />
          </div>
          <p className={styles.promise}>
            «هر پرونده، یک زندگی است. با همین نگاه به پرونده‌ها رسیدگی می‌کنم.»
          </p>
          <Link href="/services" className={styles.link}>
            آشنایی بیشتر با خدمات
            <ArrowLeft size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ScaleEmblem() {
  return (
    <svg viewBox="0 0 200 200" width="180" height="180" fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="88" stroke="rgba(198,163,107,0.3)" strokeWidth="1" />
      <circle cx="100" cy="100" r="70" stroke="rgba(198,163,107,0.18)" strokeWidth="1" />
      <g stroke="#C6A36B" strokeWidth="3" strokeLinecap="round">
        <line x1="100" y1="42" x2="100" y2="140" />
        <line x1="55" y1="62" x2="145" y2="62" />
        <circle cx="100" cy="42" r="5" fill="#C6A36B" stroke="none" />
        <path d="M55 62 L40 96 H70 Z" />
        <path d="M145 62 L130 96 H160 Z" />
        <line x1="40" y1="96" x2="70" y2="96" />
        <line x1="130" y1="96" x2="160" y2="96" />
        <line x1="82" y1="140" x2="118" y2="140" />
      </g>
    </svg>
  );
}
