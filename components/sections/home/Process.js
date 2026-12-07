import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Icon from "@/components/ui/Icon";
import { processSteps } from "@/lib/data/home";
import styles from "./Process.module.css";

export default function Process() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionHead
          center
          eyebrow="فرایند کار"
          title="از نخستین تماس تا نتیجه نهایی"
          desc="مسیر هر پرونده با شفافیت کامل طی می‌شود؛ در هر مرحله می‌دانید چه اتفاقی افتاده و چه گامی در پیش است."
        />

        <div className={styles.timeline}>
          {processSteps.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.08} className={styles.step}>
              <div className={styles.marker}>
                <span className={styles.stepNum} dir="ltr">
                  {step.num}
                </span>
                {i < processSteps.length - 1 && (
                  <span className={styles.line} aria-hidden="true" />
                )}
              </div>

              <div className={styles.card}>
                <div className={styles.cardHead}>
                  <span className={styles.icon}>
                    <Icon name={step.icon} size={21} />
                  </span>
                  <div className={styles.cardTitleWrap}>
                    <span className={styles.stageTag} dir="ltr">
                      STAGE {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className={styles.title}>{step.title}</h3>
                  </div>
                </div>

                <p className={styles.desc}>{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className={styles.closingBox}>
            <div className={styles.closingText}>
              <span className={styles.closingBadge}>
                <ShieldCheck size={15} aria-hidden="true" />
                <span>آغاز گام نخست</span>
              </span>
              <p>
                اگر مدارک یا پرسش اولیه‌ای دارید، برای تعیین زمان بررسی و مشاوره
                از بخش ارتباط با ما اقدام کنید.
              </p>
            </div>

            <Link href="/contact" className="btn btnDark btnSm">
              <span>شروع بررسی پرونده</span>
              <ArrowLeft size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
