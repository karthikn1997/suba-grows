import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { services } from "../data/services";
import { openWhatsApp } from "../utils/whatsapp";

const ease = [0.22, 0.8, 0.24, 1];

const initialForm = { name: "", phone: "", service: "", location: "", message: "" };

export default function EnquiryModal({ delayMs = 1500 }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [sentLink, setSentLink] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOpen(true);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((err) => ({ ...err, [key]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 8) {
      next.phone = "Please enter a valid phone number.";
    }
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    const text = [
      "*Quick Enquiry: Suba Grows*",
      "",
      `*Name:* ${form.name.trim()}`,
      `*Phone:* ${form.phone.trim()}`,
      form.location.trim() && `*Location:* ${form.location.trim()}`,
      form.service && `*Service:* ${form.service}`,
      form.message.trim() && `\n*Requirement:*\n${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const link = openWhatsApp(text);
    setSentLink(link);
  };

  const close = () => setOpen(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-forest/60 p-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            className="relative max-h-[92svh] w-full max-w-[30rem] overflow-y-auto rounded-[0_2.25rem_0_2.25rem] bg-ivory p-6 text-charcoal shadow-[0_24px_70px_-16px_rgb(13_42_29/0.45)] sm:p-8"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.42, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close enquiry form"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-forest/70 transition-colors hover:bg-sage hover:text-forest"
            >
              <X size={20} strokeWidth={2} />
            </button>

            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-botanical">Quick Enquiry</p>
            <h2 id="enquiry-modal-title" className="d3 mt-1.5 pr-8 font-display text-forest">
              Plan your farm with us
            </h2>
            <p className="mt-2 text-sm text-charcoal/80">
              Share a few details and our team will reply on WhatsApp.
            </p>

            {sentLink ? (
              <div className="mt-6 rounded-[0_1.25rem_0_1.25rem] bg-sage/60 p-5 text-forest">
                <p className="font-display text-xl">Thank you!</p>
                <p className="mt-1.5 text-sm text-charcoal/85">
                  WhatsApp should open with your enquiry. If it did not open, use the link below.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a href={sentLink} target="_blank" rel="noopener noreferrer" className="btn btn-forest">
                    <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
                    Open WhatsApp
                  </a>
                  <button type="button" onClick={close} className="link text-sm text-forest">
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-bold uppercase tracking-wider text-forest">
                    Full Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={update("name")}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="field min-h-[2.75rem] py-2 text-[0.95rem]"
                  />
                  {errors.name && <p className="mt-1 text-xs font-semibold text-[#9a3412]">{errors.name}</p>}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enq-phone" className="block text-xs font-bold uppercase tracking-wider text-forest">
                      Phone Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="10-digit number"
                      className="field min-h-[2.75rem] py-2 text-[0.95rem]"
                    />
                    {errors.phone && <p className="mt-1 text-xs font-semibold text-[#9a3412]">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="enq-location" className="block text-xs font-bold uppercase tracking-wider text-forest">
                      Location
                    </label>
                    <input
                      id="enq-location"
                      type="text"
                      value={form.location}
                      onChange={update("location")}
                      placeholder="City / District"
                      className="field min-h-[2.75rem] py-2 text-[0.95rem]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-service" className="block text-xs font-bold uppercase tracking-wider text-forest">
                    Service Needed
                  </label>
                  <select
                    id="enq-service"
                    value={form.service}
                    onChange={update("service")}
                    className="field min-h-[2.75rem] py-2 text-[0.95rem]"
                  >
                    <option value="">General Enquiry</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-message" className="block text-xs font-bold uppercase tracking-wider text-forest">
                    Message
                  </label>
                  <textarea
                    id="enq-message"
                    rows={2}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Land size, crop idea or question..."
                    className="field min-h-[3.5rem] resize-none py-2 text-[0.95rem]"
                  />
                </div>

                <button type="submit" className="btn btn-forest mt-2 w-full">
                  <MessageCircle size={19} strokeWidth={2} aria-hidden="true" />
                  Send Enquiry on WhatsApp
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
