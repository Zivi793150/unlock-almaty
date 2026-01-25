export const siteConfig = {
  name: "медвежатник",
  city: "Алматы",
  phoneDisplay: "+7 777 343 9006",
  phoneE164: "+77773439006",
  whatsappUrl: "https://wa.me/77773439006",
  hours: "24/7",
} as const;

export type SiteConfig = typeof siteConfig;
