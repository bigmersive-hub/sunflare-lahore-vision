// Single source of truth for all contact details across the site.
// Update here once and it updates everywhere.

export const CONTACT = {
  brand: "Big Tech Solar",
  phoneDisplay: "+92 328 4415567",
  phoneTel: "+923284415567",
  whatsappNumber: "923284415567", // wa.me format (no +, no spaces)
  email: "info@bigtechsolar.pk",
  address: "G7 Future Tower Extension, Jubilee Town LDA, Avenue One, Lahore",
  addressShort: "G7 Future Tower Extension, Jubilee Town LDA, Avenue One, Lahore",
  hours: "Mon–Sat: 9am–7pm  ·  Sun: By Appointment",
  mapsEmbed: "https://www.google.com/maps?q=G7+Future+Tower+Extension+Jubilee+Town+LDA+Avenue+One+Lahore&output=embed",
  mapsLink: "https://www.google.com/maps?q=G7+Future+Tower+Extension+Jubilee+Town+LDA+Avenue+One+Lahore",
  googleBusinessUrl: "https://share.google/7UalriXZN9oc8UAM6",
  googleRating: 5.0,
  googleReviewCount: "21",
} as const;

export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export const telLink = `tel:${CONTACT.phoneTel}`;
export const mailLink = `mailto:${CONTACT.email}`;