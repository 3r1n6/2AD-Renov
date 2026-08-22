"use client";

import { FormEvent, useState } from "react";
import type { Locale } from "@/config/site";
import styles from "./ChatAssistant.module.css";

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

type ChatAssistantProps = {
  locale: Locale;
  whatsappHref: string;
};

const copy = {
  it: {
    name: "Ada",
    role: "Assistente 2AD Renov",
    online: "Online",
    open: "Parla con Ada",
    close: "Chiudi la chat",
    welcome: "Ciao, sono Ada. Posso aiutarti con servizi, preventivi, tempistiche e zone servite.",
    placeholder: "Scrivi una domanda…",
    send: "Invia",
    whatsapp: "Continua su WhatsApp",
    options: ["Richiedere un preventivo", "Quali servizi offrite?", "Quanto durano i lavori?", "Dove lavorate?"],
    answers: {
      estimate: "Per preparare un preventivo preciso iniziamo con alcune informazioni e un sopralluogo. Puoi raccontarci il progetto nel modulo oppure continuare su WhatsApp.",
      services: "Ci occupiamo di ristrutturazioni di appartamenti, soggiorni, bagni, camere da letto ed edifici.",
      timing: "Le tempistiche dipendono da dimensioni e tipo di intervento. Dopo il sopralluogo condividiamo una pianificazione chiara prima di iniziare.",
      area: "Lavoriamo a Roma e in provincia. Inviaci l'indirizzo dell'immobile per verificare rapidamente la disponibilità.",
      contact: "Puoi chiamare il +39 349 546 3983 oppure continuare direttamente su WhatsApp.",
      fallback: "Non ho una risposta precisa a questa domanda. Posso però metterti subito in contatto con 2AD Renov su WhatsApp.",
    },
  },
  en: {
    name: "Ada",
    role: "2AD Renov assistant",
    online: "Online",
    open: "Talk to Ada",
    close: "Close chat",
    welcome: "Hi, I’m Ada. I can help with services, estimates, timing and areas served.",
    placeholder: "Write a question…",
    send: "Send",
    whatsapp: "Continue on WhatsApp",
    options: ["Request an estimate", "What services do you offer?", "How long does the work take?", "Where do you work?"],
    answers: {
      estimate: "To prepare an accurate estimate, we begin with some project details and a site visit. Tell us about the project in the form or continue on WhatsApp.",
      services: "We renovate apartments, living rooms, bathrooms, bedrooms and buildings.",
      timing: "Timing depends on the size and type of work. After the site visit, we share a clear schedule before construction begins.",
      area: "We work across Rome and the surrounding province. Send us the property address and we will quickly confirm availability.",
      contact: "Call +39 349 546 3983 or continue directly on WhatsApp.",
      fallback: "I don’t have a precise answer to that question, but I can connect you directly with 2AD Renov on WhatsApp.",
    },
  },
} as const;

function findAnswer(value: string, locale: Locale) {
  const normalized = value.toLocaleLowerCase(locale);
  const content = copy[locale];

  if (/preventiv|cost|prezz|estimate|quote|price/.test(normalized)) return content.answers.estimate;
  if (/serviz|bagno|camera|appartament|edific|service|bath|bedroom|apartment|building/.test(normalized)) return content.answers.services;
  if (/temp|dur|quando|timing|long|schedule|when/.test(normalized)) return content.answers.timing;
  if (/dove|zona|roma|provincia|where|area|rome/.test(normalized)) return content.answers.area;
  if (/contatt|telefon|whatsapp|chiam|contact|phone|call/.test(normalized)) return content.answers.contact;

  return content.answers.fallback;
}

export function ChatAssistant({ locale, whatsappHref }: ChatAssistantProps) {
  const content = copy[locale];
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: "assistant", text: content.welcome },
  ]);

  function ask(question: string) {
    const nextId = messages.length + 1;
    setMessages((current) => [
      ...current,
      { id: nextId, role: "user", text: question },
      { id: nextId + 1, role: "assistant", text: findAnswer(question, locale) },
    ]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;
    ask(question);
    setInput("");
  }

  return (
    <div className={styles.chat}>
      {isOpen && (
        <section className={styles.panel} aria-label={content.role}>
          <header>
            <div className={styles.avatar} aria-hidden="true">A</div>
            <div>
              <strong>{content.name}</strong>
              <span><i aria-hidden="true" /> {content.online} · {content.role}</span>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label={content.close}>×</button>
          </header>

          <div className={styles.messages} aria-live="polite">
            {messages.map((message) => (
              <p key={message.id} className={message.role === "user" ? styles.userMessage : styles.assistantMessage}>
                {message.text}
              </p>
            ))}
          </div>

          <div className={styles.quickReplies}>
            {content.options.map((option) => (
              <button key={option} type="button" onClick={() => ask(option)}>{option}</button>
            ))}
          </div>

          <form onSubmit={submit}>
            <label>
              <span>{content.placeholder}</span>
              <input value={input} onChange={(event) => setInput(event.target.value)} placeholder={content.placeholder} />
            </label>
            <button type="submit" aria-label={content.send}>↑</button>
          </form>

          <a className={styles.whatsappLink} href={whatsappHref}>{content.whatsapp} <span aria-hidden="true">↗</span></a>
        </section>
      )}

      <button
        className={styles.launcher}
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
        aria-label={isOpen ? content.close : content.open}
      >
        <span aria-hidden="true">{isOpen ? "×" : "A"}</span>
        <strong>{isOpen ? content.close : content.open}</strong>
      </button>
    </div>
  );
}
