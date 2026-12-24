import { WHATSAPP_NUMBER } from "../config/contact";

const hasRealNumber = /^\d{8,15}$/.test(WHATSAPP_NUMBER);

/** Builds a wa.me click-to-chat link with the message encoded. Works on mobile and desktop. */
export function whatsappLink(message) {
  const text = encodeURIComponent(message.trim());
  return `https://wa.me/${hasRealNumber ? WHATSAPP_NUMBER : ""}?text=${text}`;
}

/** Opens WhatsApp in a new tab. Returns the link so the page can also show it if a pop-up is blocked. */
export function openWhatsApp(message) {
  const link = whatsappLink(message);
  window.open(link, "_blank", "noopener,noreferrer");
  return link;
}

/** Every prefilled message on the site. */
export const messages = {
  consultation: () =>
    "Hello Suba Grows, I would like to book a consultation. Please share the next steps.",
  general: () => "Hello Suba Grows, I have a question about your services.",
  collaboration: () =>
    "Hello Subalakshmi, I came across your profile on the Suba Grows website and would like to discuss working together.",
  service: (name) =>
    `Hello Suba Grows, I would like to enquire about your consultancy service: ${name}.`,
  plan: (plan) =>
    `Hello Suba Grows, I would like to book this consultation:\n\n*${plan.name}*\nPrice: ${plan.price}\n${
      plan.duration ? `Duration: ${plan.duration}\n` : ""
    }Mode: ${plan.mode}\n\nPlease share the available slots.`,
  workshop: (w) =>
    `Hello Suba Grows, I would like to book a place on this workshop:\n\n*${w.name}*\n${w.duration}, ${w.mode}\n\nPlease share the fee and upcoming dates.`,
  crop: (name) =>
    `Hello Suba Grows, please share the full SOP workbook for ${name}.`,
  article: (title) =>
    `Hello Suba Grows, I have a question about this article topic: "${title}".`,
  form: (f) =>
    [
      "*Consultation enquiry: Suba Grows*",
      "",
      `*Full name:* ${f.name}`,
      `*Phone:* ${f.phone}`,
      `*Email:* ${f.email}`,
      `*Location:* ${f.location}`,
      "",
      `*Consultation type:* ${f.type}`,
      `*Project scale:* ${f.scale}`,
      `*Land size and water source:* ${f.land || "Not specified"}`,
      `*Service needed:* ${f.service}`,
      "",
      "*Requirement:*",
      f.requirement,
    ].join("\n"),
};
