"use client";

import type { FormEvent } from "react";
import styles from "./ContactForm.module.css";

type ContactFormCopy = {
  name: string;
  contact: string;
  projectType: string;
  projectOptions: readonly string[];
  message: string;
  consent: string;
  submit: string;
  whatsappIntro: string;
};

type ContactFormProps = {
  copy: ContactFormCopy;
  whatsappHref: string;
};

export function ContactForm({ copy, whatsappHref }: ContactFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const message = [
      copy.whatsappIntro,
      "",
      `${copy.name}: ${form.get("name")}`,
      `${copy.contact}: ${form.get("contact")}`,
      `${copy.projectType}: ${form.get("projectType")}`,
      "",
      `${copy.message}:`,
      form.get("message"),
    ].join("\n");

    window.open(`${whatsappHref}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldRow}>
        <label>
          <span>{copy.name}</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>{copy.contact}</span>
          <input name="contact" type="text" autoComplete="tel" required />
        </label>
      </div>

      <label>
        <span>{copy.projectType}</span>
        <select name="projectType" defaultValue="" required>
          <option value="" disabled>
            —
          </option>
          {copy.projectOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>{copy.message}</span>
        <textarea name="message" rows={5} required />
      </label>

      <label className={styles.consent}>
        <input name="consent" type="checkbox" required />
        <span>{copy.consent}</span>
      </label>

      <button className={styles.submit} type="submit">
        {copy.submit}
      </button>
    </form>
  );
}
