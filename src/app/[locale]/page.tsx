import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/dictionaries";
import { isLocale, siteConfig } from "@/config/site";
import { ContactForm } from "@/features/contact/ContactForm";
import { ChatAssistant } from "@/features/chat/ChatAssistant";
import { MobileMenu } from "@/features/navigation/MobileMenu";
import { ScrollReveal } from "@/features/motion/ScrollReveal";
import styles from "./page.module.css";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getDictionary(locale);
  const otherLocale = locale === "it" ? "en" : "it";

  return (
    <main>
      <ScrollReveal />
      <ChatAssistant locale={locale} whatsappHref={siteConfig.contact.whatsappHref} />
      <header className={styles.header}>
        <Link className={styles.brand} href={`/${locale}`} aria-label="2AD Renov home">
          <Image
            src="/brand/logo-primary.png"
            alt="2AD Renov"
            width={2000}
            height={2000}
            priority
          />
        </Link>
        <nav className={styles.navigation} aria-label="Primary navigation">
          <a href="#servizi">{content.navigation.services}</a>
          <a href="#progetti">{content.navigation.projects}</a>
          <a href="#metodo">{content.navigation.process}</a>
          <a href="#contatti">{content.navigation.contact}</a>
        </nav>
        <div className={styles.headerActions}>
          <a
            className={styles.language}
            href={`/${otherLocale}`}
            hrefLang={otherLocale}
            lang={otherLocale}
          >
            {content.languageLabel}
          </a>
          <MobileMenu
            closeLabel={content.navigation.close}
            items={[
              { href: "#servizi", label: content.navigation.services },
              { href: "#progetti", label: content.navigation.projects },
              { href: "#metodo", label: content.navigation.process },
              { href: "#contatti", label: content.navigation.contact },
            ]}
            menuLabel={content.navigation.menu}
          />
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className="eyebrow">{content.hero.eyebrow}</p>
          <h1>{content.hero.title}</h1>
          <p className={styles.intro}>{content.hero.body}</p>
          <div className={styles.actions}>
            <a className="button buttonPrimary" href={siteConfig.contact.phoneHref}>
              {content.hero.call}
            </a>
            <a className="button buttonSecondary" href={siteConfig.contact.whatsappHref}>
              {content.hero.whatsapp}
            </a>
          </div>
        </div>
        <div className={styles.heroMark} aria-hidden="true">
          <span className={styles.heroTwo}>2</span>
          <span className={styles.heroA}>A</span>
          <span className={styles.heroD}>D</span>
        </div>
      </section>

      <section className={styles.services} id="servizi">
        <div data-reveal="up">
          <p className="eyebrow">{content.services.eyebrow}</p>
          <h2>{content.services.title}</h2>
        </div>
        <ol className={styles.serviceList} data-reveal="up" data-reveal-delay="1">
          {content.services.items.map((service, index) => (
            <li key={service}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{service}</h3>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.projects} id="progetti">
        <div className={styles.projectsIntro} data-reveal="up">
          <p className="eyebrow">{content.projects.eyebrow}</p>
          <h2>{content.projects.title}</h2>
          <p>{content.projects.body}</p>
        </div>
        <div className={styles.projectGallery}>
          {[
            {
              src: "/images/rome/rome-facade-ochre.jpg",
              href: "https://unsplash.com/photos/brown-concrete-building-YGiBQfwl83g",
            },
            {
              src: "/images/rome/rome-facade-balcony.jpg",
              href: "https://unsplash.com/photos/a-tall-building-with-a-balcony-and-balconies-nyRAKrRujpU",
            },
            {
              src: "/images/rome/rome-facade-terracotta.jpg",
              href: "https://unsplash.com/photos/a-tall-building-with-lots-of-windows-and-balconies-0fIKorTlhpk",
            },
          ].map((image, index) => (
            <figure key={image.src} className={styles.projectCard} data-reveal="up">
              <div className={styles.projectImage}>
                <Image
                  src={image.src}
                  alt={content.projects.images[index].detail}
                  fill
                  sizes="(max-width: 52rem) 100vw, 50vw"
                />
              </div>
              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{content.projects.images[index].title}</h3>
                  <p>{content.projects.images[index].detail}</p>
                </div>
                <a href={image.href} target="_blank" rel="noreferrer">
                  {content.projects.sourceLabel}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.process} id="metodo">
        <div className={styles.processIntro} data-reveal="up">
          <p className="eyebrow">{content.process.eyebrow}</p>
          <h2>{content.process.title}</h2>
          <p>{content.process.body}</p>
        </div>
        <ol className={styles.processList} data-reveal="up" data-reveal-delay="1">
          {content.process.items.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.whyUs}>
        <div className={styles.whyUsIntro} data-reveal="up">
          <p className="eyebrow">{content.whyUs.eyebrow}</p>
          <h2>{content.whyUs.title}</h2>
        </div>
        <ol className={styles.whyUsList} data-reveal="up" data-reveal-delay="1">
          {content.whyUs.items.map((item, index) => (
            <li key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.reviews}>
        <div data-reveal="up">
          <p className="eyebrow">{content.reviews.eyebrow}</p>
          <h2>{content.reviews.title}</h2>
        </div>
        <div className={styles.reviewStatement} data-reveal="up" data-reveal-delay="1">
          <span aria-hidden="true">“</span>
          <p>{content.reviews.body}</p>
          <strong>{content.reviews.status}</strong>
          <a href={siteConfig.contact.whatsappHref}>{content.reviews.action} <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className={styles.faq}>
        <div className={styles.faqIntro} data-reveal="up">
          <p className="eyebrow">{content.faq.eyebrow}</p>
          <h2>{content.faq.title}</h2>
        </div>
        <div className={styles.faqList} data-reveal="up" data-reveal-delay="1">
          {content.faq.items.map((item, index) => (
            <details key={item.question}>
              <summary>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.question}
                <i aria-hidden="true">+</i>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.contact} id="contatti">
        <div className={styles.contactIntro} data-reveal="up">
          <p className="eyebrow">{content.contact.eyebrow}</p>
          <h2>{content.contact.title}</h2>
          <p>{content.contact.body}</p>
          <div className={styles.directContact}>
            <span>{content.contact.phoneLabel}</span>
            <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phoneDisplay}</a>
          </div>
        </div>
        <div data-reveal="up" data-reveal-delay="1">
          <ContactForm copy={content.contact.form} whatsappHref={siteConfig.contact.whatsappHref} />
        </div>
      </section>

      <a
        className={styles.floatingWhatsapp}
        href={siteConfig.contact.whatsappHref}
        aria-label={content.floatingWhatsapp}
      >
        <span aria-hidden="true">WA</span>
        <strong>{content.floatingWhatsapp}</strong>
      </a>

      <footer className={styles.footer}>
        <div className={styles.footerTop} data-reveal="up">
          <div className={styles.footerBrand}>
            <p>{content.footer.tagline}</p>
          </div>

          <div className={styles.footerColumn}>
            <p>{content.footer.navigationLabel}</p>
            <nav aria-label={content.footer.navigationLabel}>
              <a href="#servizi">{content.navigation.services}</a>
              <a href="#progetti">{content.navigation.projects}</a>
              <a href="#metodo">{content.navigation.process}</a>
              <a href="#contatti">{content.navigation.contact}</a>
            </nav>
          </div>

          <div className={styles.footerColumn}>
            <p>{content.footer.contactLabel}</p>
            <a href={siteConfig.contact.phoneHref}>{siteConfig.contact.phoneDisplay}</a>
            <a href={siteConfig.contact.whatsappHref}>{content.footer.whatsapp}</a>
          </div>

          <div className={styles.footerColumn}>
            <p>{content.footer.locationLabel}</p>
            <span>{content.footer.location}</span>
            <a href={`/${otherLocale}`} hrefLang={otherLocale} lang={otherLocale}>
              {content.languageLabel}
            </a>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© {new Date().getFullYear()} 2AD Renov. {content.footer.rights}</p>
          <a href="#">{content.footer.backToTop} <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </main>
  );
}
