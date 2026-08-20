export const siteConfig = {
  name: "2AD Renov",
  city: "Roma",
  defaultLocale: "it",
  locales: ["it", "en"],
  contact: {
    phoneDisplay: "+39 349 546 3983",
    phoneHref: "tel:+393495463983",
    whatsappHref: "https://wa.me/393495463983",
    email: "info@example.it",
  },
} as const;

export type Locale = (typeof siteConfig.locales)[number];

export function isLocale(value: string): value is Locale {
  return siteConfig.locales.includes(value as Locale);
}
