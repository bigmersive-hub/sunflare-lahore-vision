// Single source of truth for all contact details across the site.
// Update here once and it updates everywhere.

export const CONTACT = {
  brand: "Big Tech Solar",
  phoneDisplay: "+92 328 4415567",
  phoneTel: "+923284415567",
  whatsappNumber: "923284415567", // wa.me format (no +, no spaces)
  email: "info@bigtechsolar.pk",
  address: "96-M LDA Avenue One, Raiwind Road, Lahore, Pakistan",
  addressShort: "96-M LDA Avenue One, Lahore",
  hours: "Mon–Sat: 9am–7pm  ·  Sun: By Appointment",
  mapsEmbed: "https://www.google.com/maps?q=96-M+LDA+Avenue+One+Raiwind+Road+Lahore&output=embed",
  mapsLink: "https://www.google.com/maps?q=96-M+LDA+Avenue+One+Raiwind+Road+Lahore",
  googleBusinessUrl: "https://share.google/7UalriXZN9oc8UAM6",
  googleRating: 4.9,
  googleReviewCount: "120+",
} as const;

export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const telLink = `tel:${CONTACT.phoneTel}`;
export const mailLink = `mailto:${CONTACT.email}`;