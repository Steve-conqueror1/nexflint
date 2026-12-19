/**
 * Company contact details. Every `null` still shows as a bracketed placeholder
 * on the site: replace it with the real value before going live.
 */
export const site: {
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  hours: string | null;
  facebook: string | null;
  linkedin: string | null;
  youtube: string | null;
} = {
  phone: null,
  /** International format, e.g. "+254 7XX XXX XXX". WhatsApp links need the country code. */
  whatsapp: null,
  email: null,
  address: null,
  hours: null,
  /** Full profile URLs. */
  facebook: null,
  linkedin: null,
  youtube: null,
};

export const phoneHref = site.phone
  ? `tel:${site.phone.replace(/[^\d+]/g, "")}`
  : null;

export const emailHref = site.email ? `mailto:${site.email}` : null;

export function whatsappHref(message?: string) {
  if (!site.whatsapp) return null;
  const url = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact & Quote" },
];

export const quoteHref = "/contact";
export const teamHref = "/contact#team";
