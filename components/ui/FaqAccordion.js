"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import styles from "./FaqAccordion.module.css";

export default function FaqAccordion({ items = [], dark = false }) {
  const [openIdx, setOpenIdx] = useState(0);

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div className={`${styles.wrap} ${dark ? styles.dark : ""}`}>
      {items.map((item, i) => {
        const open = openIdx === i;
        const questionId = `faq-question-${i}`;
        const answerId = `faq-answer-${i}`;

        return (
          <div
            key={questionId}
            className={`${styles.item} ${open ? styles.itemOpen : ""}`}
          >
            <button
              id={questionId}
              type="button"
              className={styles.question}
              onClick={() => setOpenIdx(open ? -1 : i)}
              aria-expanded={open}
              aria-controls={answerId}
            >
              <span className={styles.questionLead}>
                <span className={styles.qIndex} dir="ltr">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.qText}>{item.q}</span>
              </span>

              <span
                className={`${styles.plus} ${open ? styles.plusOpen : ""}`}
                aria-hidden="true"
              >
                <Plus size={18} />
              </span>
            </button>

            <div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              className={`${styles.answerRow} ${open ? styles.answerRowOpen : ""}`}
              aria-hidden={!open}
              inert={!open}
            >
              <div className={styles.answerWrap}>
                <div className={styles.answerInner}>
                  <p className={styles.answer}>{item.a}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
