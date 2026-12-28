/**
 * Every contact detail on the site is read from this file.
 *
 * BEFORE LAUNCH: replace WHATSAPP_NUMBER with the client's number.
 * Use country code + number, digits only: no "+", spaces or dashes.
 * While the placeholder is in place, WhatsApp still opens with the message
 * written, but asks the visitor to pick a contact.
 */
export const WHATSAPP_NUMBER = "919361640316";

/** Leave a value as null until it is confirmed. The site hides or mutes unset details. */
export const CONTACT = {
  location:
    "Microhive Private Limited\n19, Kannadasan St, Srinivasanagar East\nNew Perungalathur, Tambaram\nKanchipuram - 600063, Tamil Nadu.",
  email: "contact.subagrows@gmail.com",
  phone: null, // e.g. "+91 00000 00000"
};

/** Paste the full profile URL to turn each name into a link. */
export const SOCIAL = [
  { label: "Instagram", url: "https://www.instagram.com/suba.grows" },
  { label: "YouTube", url: "https://youtube.com/@subagrows" },
  { label: "LinkedIn", url: null },
];
