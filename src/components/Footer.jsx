import { Link } from "react-router-dom";
import { CONTACT, SOCIAL } from "../config/contact";
import { messages } from "../utils/whatsapp";
import WhatsAppButton from "./WhatsAppButton";

const socialIcons = {
  Instagram: (
    <svg viewBox="0 0 24 24" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2C5.2 20 12 20 12 20s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6Z" />
      <path d="m10 15 5-3-5-3v6Z" fill="currentColor" stroke="none" />
    </svg>
  ),
};

const quick = [["Home", "/"], ["About Us", "/about"], ["Consultancy", "/consultancy"], ["Workshops & Classes", "/workshops"], ["Book a Consultation", "/book"]];
const resources = [["Crop Guides", "/crop-guides"], ["Blogs & Articles", "/blog"], ["Testimonials", "/testimonials"], ["FAQs", "/faqs"]];
const legal = [["Privacy", "/privacy"], ["Terms", "/terms"], ["Refund Policy", "/refund-policy"], ["Photo credits", "/photo-credits"]];
const linkCls = "inline-block py-1 underline-offset-4 lg:py-1.5 transition-colors hover:text-cream hover:underline";

function Column({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-1.5 font-sans text-[0.9rem] font-bold tracking-normal text-cream md:mb-2 md:text-[0.95rem]">{title}</h2>
      <ul>{links.map(([label, to]) => <li key={to}><Link className={linkCls} to={to}>{label}</Link></li>)}</ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-forest text-sage">
      <div className="wrap grid grid-cols-[1.15fr_1fr] gap-x-4 gap-y-6 pb-6 pt-10 text-[0.875rem] sm:gap-x-6 md:grid-cols-3 md:gap-x-8 md:gap-y-8 md:pb-10 md:pt-14 md:text-[0.95rem] lg:grid-cols-[1.7fr_1fr_1fr_1.4fr] lg:pb-14 lg:pt-20">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <img src={`${import.meta.env.BASE_URL}images/logo-footer.webp`} width="880" height="637" alt="Suba Grows" loading="lazy" className="logo-lit mb-3 h-auto w-32 sm:w-36 lg:mb-6 lg:w-48" />
          <p className="d3 font-display text-cream">Farming that pays.</p>
          <p className="mt-1.5 max-w-[38ch] leading-snug md:mt-3 md:leading-normal">End-to-End Agricultural Consultancy for Sustainable, Profitable &amp; Modern Farming.</p>
          <ul className="mt-4 flex flex-wrap items-center gap-3 md:mt-5" aria-label="Social media">
            {SOCIAL.filter((s) => s.url).map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="inline-flex items-center gap-2 rounded-[0_0.8rem_0_0.8rem] border border-cream/25 px-3.5 py-2 text-[0.8125rem] font-semibold text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-forest"
                >
                  {socialIcons[s.label]}
                  <span>{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Column title="Quick Links" links={quick} />
        <Column title="Resources" links={resources} />
        <div className="col-span-2 md:col-span-1">
          <h2 className="mb-1.5 font-sans text-[0.9rem] font-bold tracking-normal text-cream md:mb-2 md:text-[0.95rem]">Contact Us</h2>
          <address className="not-italic">
            <p className="whitespace-pre-line py-0.5 leading-snug md:py-1.5 md:leading-relaxed">{CONTACT.location}</p>
            {CONTACT.email && <a className={linkCls} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>}
            {CONTACT.phone && <a className={linkCls} href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`}>{CONTACT.phone}</a>}
          </address>
          <WhatsAppButton message={messages.general()} variant="link" className="mt-1.5 whitespace-nowrap text-cream md:mt-3">Ask on WhatsApp</WhatsAppButton>
        </div>
      </div>
      <p aria-hidden="true" className="wrap pb-3 select-none whitespace-nowrap font-display text-[clamp(3.25rem,9vw,8.5rem)] leading-[1.02] text-botanical md:pb-5">Suba Grows</p>
      <div className="relative bg-forest">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-cream/15 py-3 text-[0.8125rem] md:py-4 md:text-[0.875rem]">
          <p className="flex flex-wrap items-center gap-x-2">
            <span>Suba Grows</span>
            <span aria-hidden="true" className="text-cream/40">&bull;</span>
            <span>
              Powered by{" "}
              <a
                href="https://infovo.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-cream underline-offset-4 transition-colors hover:text-sage hover:underline"
              >
                Infovo Technologies
              </a>
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-4 md:gap-x-5">{legal.map(([label, to]) => <li key={to}><Link className={linkCls} to={to}>{label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
