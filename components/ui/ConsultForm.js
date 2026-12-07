"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { practiceAreas } from "@/lib/data/services";
import styles from "./ConsultForm.module.css";

const methods = [
  { value: "phone", label: "مشاوره تلفنی" },
  { value: "office", label: "جلسه حضوری در دفتر" },
  { value: "online", label: "مشاوره آنلاین (تصویری)" },
];

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  subject: practiceAreas[0]?.title || "سایر موضوعات",
  method: methods[0].label,
  message: "",
};

export default function ConsultForm({ compact = false }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");

  const errors = validate(form);
  const valid = Object.keys(errors).length === 0;

  const set = (key) => (e) => {
    const val = e.target.value;
    setForm((f) => ({ ...f, [key]: val }));
    if (status === "error") {
      setStatus("idle");
    }
  };

  const blur = (key) => () => setTouched((t) => ({ ...t, [key]: true }));

  function resetForm() {
    setForm(INITIAL_FORM);
    setTouched({});
    setStatus("idle");
  }

  async function onSubmit(e) {
    e.preventDefault();
    setTouched({ fullName: true, phone: true, message: true });
    if (!valid) return;

    setStatus("loading");
    const { error } = await supabase.from("consultation_requests").insert([
      {
        full_name: form.fullName.trim(),
        phone: form.phone.trim(),
        subject: form.subject,
        method: form.method,
        message: form.message.trim(),
      },
    ]);

    if (error) {
      setStatus("error");
      return;
    }

    setStatus("success");
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className={`${styles.card} ${compact ? styles.compact : ""} ${styles.successCard}`}
      >
        <span className={styles.topRule} aria-hidden="true" />
        <span className={styles.successIcon} aria-hidden="true">
          <CheckCircle2 size={42} />
        </span>
        <span className={styles.successBadge}>ثبت موفق درخواست</span>
        <h3 className={styles.successTitle}>درخواست شما ثبت شد</h3>
        <p className={styles.successText}>
          درخواست شما ثبت شده است. برای پیگیری یا هماهنگی درباره درخواست، از
          راه‌های تماس ارائه‌شده در سایت استفاده کنید.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className={`btn btnOutline ${styles.resetBtn}`}
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span>ثبت درخواست جدید</span>
        </button>
      </motion.div>
    );
  }

  return (
    <form
      className={`${styles.card} ${compact ? styles.compact : ""}`}
      onSubmit={onSubmit}
      noValidate
    >
      <span className={styles.topRule} aria-hidden="true" />

      <div className={styles.formHeader}>
        <div>
          <span className={styles.eyebrow}>فرم درخواست مشاوره</span>
          <h3 className={styles.formTitle}>ثبت اطلاعات اولیه پرونده</h3>
        </div>
        <span className={styles.secureTag}>
          <ShieldCheck size={15} aria-hidden="true" />
          <span>محرمانه</span>
        </span>
      </div>

      <div className={styles.grid}>
        <div className="fieldGroup">
          <label className="label" htmlFor="cf-name">
            نام و نام خانوادگی <span className="labelGold">*</span>
          </label>
          <input
            id="cf-name"
            className={`input ${fieldState(touched.fullName, errors.fullName)}`}
            value={form.fullName}
            onChange={set("fullName")}
            onBlur={blur("fullName")}
            placeholder="مثلاً: سارا محمدی"
            autoComplete="name"
          />
          <FieldError show={touched.fullName} msg={errors.fullName} />
        </div>

        <div className="fieldGroup">
          <label className="label" htmlFor="cf-phone">
            شماره تماس <span className="labelGold">*</span>
          </label>
          <input
            id="cf-phone"
            className={`input ${fieldState(touched.phone, errors.phone)}`}
            value={form.phone}
            onChange={set("phone")}
            onBlur={blur("phone")}
            placeholder="۰۹۱۲ ـــ ـــ ـــ"
            inputMode="tel"
            dir="ltr"
            style={{ textAlign: "right" }}
            autoComplete="tel"
          />
          <FieldError show={touched.phone} msg={errors.phone} />
        </div>

        <div className="fieldGroup">
          <label className="label" htmlFor="cf-subject">
            موضوع حقوقی
          </label>
          <select
            id="cf-subject"
            className="select"
            value={form.subject}
            onChange={set("subject")}
          >
            {practiceAreas.map((p) => (
              <option key={p.slug} value={p.title}>
                {p.title}
              </option>
            ))}
            <option value="سایر موضوعات">سایر موضوعات</option>
          </select>
        </div>

        <div className="fieldGroup">
          <label className="label" htmlFor="cf-method">
            روش مشاوره
          </label>
          <select
            id="cf-method"
            className="select"
            value={form.method}
            onChange={set("method")}
          >
            {methods.map((m) => (
              <option key={m.value} value={m.label}>
                {m.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="fieldGroup">
        <label className="label" htmlFor="cf-message">
          شرح موضوع <span className="labelGold">*</span>
        </label>
        <textarea
          id="cf-message"
          className={`textarea ${fieldState(touched.message, errors.message)}`}
          value={form.message}
          onChange={set("message")}
          onBlur={blur("message")}
          placeholder="خلاصه‌ای از موضوع پرونده یا سؤال حقوقی خود را بنویسید…"
        />
        <FieldError show={touched.message} msg={errors.message} />
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={styles.errorBanner}
            role="alert"
          >
            <AlertCircle size={18} aria-hidden="true" />
            <span>
              ارسال پیام با خطا مواجه شد؛ لطفاً دوباره تلاش کنید یا با دفتر تماس
              بگیرید.
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        className={`btn btnGold ${styles.submit}`}
        disabled={status === "loading"}
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className={styles.spin} aria-hidden="true" />
            <span>در حال ارسال…</span>
          </>
        ) : (
          <>
            <Send size={18} aria-hidden="true" />
            <span>ثبت درخواست مشاوره</span>
          </>
        )}
      </button>

      <p className={styles.privacy}>
        اطلاعات شما محرمانه می‌ماند و تنها برای هماهنگی جلسه مشاوره استفاده
        می‌شود.
      </p>
    </form>
  );
}

function validate(f) {
  const errs = {};
  if (!f.fullName.trim() || f.fullName.trim().length < 3)
    errs.fullName = "نام و نام خانوادگی را کامل وارد کنید.";
  const digits = f.phone.replace(/[^0-9\u06F0-\u06F9]/g, "");
  if (digits.length < 8) errs.phone = "شماره تماس معتبر وارد کنید.";
  if (!f.message.trim() || f.message.trim().length < 10)
    errs.message = "شرح موضوع حداقل ۱۰ نویسه باشد.";
  return errs;
}

function fieldState(touched, error) {
  if (touched && error) return "fieldErrorInput";
  if (touched && !error) return "fieldValid";
  return "";
}

function FieldError({ show, msg }) {
  if (!show || !msg) return null;
  return (
    <span className="fieldError">
      <AlertCircle size={14} aria-hidden="true" />
      <span>{msg}</span>
    </span>
  );
}
