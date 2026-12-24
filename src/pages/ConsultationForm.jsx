import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import usePageMeta from "../hooks/usePageMeta";
import { plans, steps } from "../data/plans";
import { services } from "../data/services";
import { CONTACT } from "../config/contact";
import { messages, openWhatsApp } from "../utils/whatsapp";

const scales = ["Below 1 acre", "1 to 5 acres", "5 to 10 acres", "Above 10 acres"];
const empty = { name: "", phone: "", email: "", location: "", type: "", scale: "", land: "", service: "", requirement: "" };

const rules = {
  name: (v) => (v.trim().length < 2 ? "Enter your full name." : ""),
  phone: (v) => { const d = v.replace(/\D/g, ""); return !d ? "Enter your phone number." : d.length < 10 || d.length > 15 || /[^\d\s+()-]/.test(v) ? "Enter a valid number with at least 10 digits, for example 98765 43210." : ""; },
  email: (v) => (!v.trim() ? "Enter your email address." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Enter a valid email, for example name@example.com." : ""),
  location: (v) => (v.trim() ? "" : "Enter your city and state."),
  type: (v) => (v ? "" : "Choose a consultation type."),
  scale: (v) => (v ? "" : "Choose the scale of your project."),
  service: (v) => (v ? "" : "Choose the service you need."),
  requirement: (v) => (v.trim().length < 10 ? "Describe your requirement in a sentence or two." : ""),
};

function Field({ id, label, error, optional, children, wide }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-[0.9rem] font-bold text-forest">{label}{optional ? <span className="font-medium text-charcoal/80"> (optional)</span> : <span aria-hidden="true"> *</span>}</label>
      {children}
      <AnimatePresence>
        {error && <motion.p id={`${id}-error`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pt-1.5 text-[0.875rem] font-semibold text-[#9a3412]">{error}</motion.p>}
      </AnimatePresence>
    </div>
  );
}

export default function ConsultationForm() {
  usePageMeta("Consultation Form and Contact | Suba Grows", "Share your farm or project requirements with Suba Grows. Your details open as a ready WhatsApp message for you to send.");
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(null);
  const formRef = useRef(null);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setReady(null);
    if (errors[name]) setErrors((x) => ({ ...x, [name]: rules[name](value) }));
  };
  const blur = (e) => {
    const { name, value } = e.target;
    if (rules[name] && value) setErrors((x) => ({ ...x, [name]: rules[name](value) }));
  };
  const submit = (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.entries(rules).map(([k, rule]) => [k, rule(form[k])]).filter(([, msg]) => msg));
    setErrors(found);
    const first = Object.keys(empty).find((k) => found[k]);
    if (first) { formRef.current.elements[first].focus(); return; }
    setReady(openWhatsApp(messages.form(form)));
  };
  const bind = (name) => ({ id: name, name, value: form[name], onChange: change, onBlur: blur, className: "field", "aria-required": !!rules[name], "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined });

  return (
    <main id="main" className="flex min-h-screen flex-col bg-cream lg:grid lg:grid-cols-[20rem_1fr] xl:grid-cols-[minmax(23rem,0.68fr)_1fr]">
      <aside className="bg-sage max-lg:contents lg:pl-[max(clamp(1.25rem,4.5vw,4.5rem),calc((100vw-88rem)/2+4.5rem))] lg:pr-[clamp(1.25rem,3.5vw,4rem)] lg:pb-14 lg:pt-[9.5rem]">
        <div className="max-lg:contents lg:sticky lg:top-32">
          <div className="top bg-sage max-lg:order-1 max-lg:px-[clamp(1.25rem,4.5vw,4.5rem)] max-lg:pb-8 lg:!pt-0">
          <Lines as="h1" onLoad lines={["Consultation", "Form"]} className="d1 lg:!text-[clamp(2.125rem,3.05vw,3.5rem)] text-forest" />
          <p className="lead mt-4 max-w-[34ch]">Share your requirements and we will get in touch.</p>
          </div>
          <div className="bg-sage max-lg:order-3 max-lg:grid max-lg:gap-x-12 max-lg:px-[clamp(1.25rem,4.5vw,4.5rem)] max-lg:py-12 md:max-lg:grid-cols-[1.5fr_1fr]">
          <div>
          <h2 className="d3 text-forest lg:mt-9">What happens next</h2>
          <ol className="mt-3">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.2rem_1fr] border-t border-forest/25 py-3.5">
                <span aria-hidden="true" className="d4 font-display text-botanical">{i + 1}</span>
                <div><h3 className="font-sans text-base font-bold leading-snug tracking-normal text-forest">{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
          </div>
          <div className="border-t border-forest/25 pt-5 max-md:mt-3 md:max-lg:border-0 md:max-lg:pt-0 lg:mt-1">
            <h2 className="d3 text-forest">Contact us</h2>
            <p className="mt-2 whitespace-pre-line leading-relaxed">{CONTACT.location}</p>
            {CONTACT.email && <p><a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>}
            {CONTACT.phone && <p><a className="underline" href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`}>{CONTACT.phone}</a></p>}
            <WhatsAppButton message={messages.general()} variant="link" className="mt-3 text-forest">Ask a general question</WhatsAppButton>
          </div>
          </div>
        </div>
      </aside>

      <form ref={formRef} onSubmit={submit} noValidate className="px-[clamp(1.25rem,4.5vw,6rem)] pb-14 pt-9 max-lg:order-2 md:pb-20 lg:pt-[9.5rem]" aria-label="Consultation form">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:max-w-[52rem] lg:gap-x-10 lg:gap-y-7">
          <Field id="name" label="Full Name" error={errors.name}><input {...bind("name")} type="text" autoComplete="name" /></Field>
          <Field id="phone" label="Phone Number" error={errors.phone}><input {...bind("phone")} type="tel" inputMode="tel" autoComplete="tel" /></Field>
          <Field id="email" label="Email Address" error={errors.email}><input {...bind("email")} type="email" inputMode="email" autoComplete="email" /></Field>
          <Field id="location" label="Location (City / State)" error={errors.location}><input {...bind("location")} type="text" /></Field>
          <Field id="type" label="Consultation Type" error={errors.type}>
            <select {...bind("type")}><option value="">Choose a plan</option>{plans.map((p) => <option key={p.slug}>{p.name}</option>)}</select>
          </Field>
          <Field id="scale" label="Project Scale" error={errors.scale}>
            <select {...bind("scale")}><option value="">Choose a scale</option>{scales.map((s) => <option key={s}>{s}</option>)}</select>
          </Field>
          <Field id="land" label="Land size and water source" optional><input {...bind("land")} type="text" /></Field>
          <Field id="service" label="Service needed" error={errors.service}>
            <select {...bind("service")}><option value="">Choose a service</option>{services.map((s) => <option key={s.slug}>{s.name}</option>)}</select>
          </Field>
          <Field id="requirement" label="Describe Your Requirement" error={errors.requirement} wide><textarea {...bind("requirement")} rows={5} className="field resize-y" /></Field>
          <div className="sm:col-span-2">
            <button type="submit" className="btn btn-forest w-full sm:w-auto"><MessageCircle size={19} aria-hidden="true" />Continue on WhatsApp</button>
            <p className="mt-4 max-w-[54ch]">WhatsApp opens with your details written out. Nothing is sent until you press send there.</p>
            <div aria-live="polite">
              <AnimatePresence>
                {ready && (
                  <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="leaf mt-7 bg-forest p-7 text-cream md:p-9">
                    <h2 className="d3">One step left: press send</h2>
                    <p className="mt-3 max-w-[46ch]">Your enquiry is ready in WhatsApp. It reaches us only after you send the message there.</p>
                    <a href={ready} target="_blank" rel="noopener noreferrer" className="btn btn-ivory mt-6"><MessageCircle size={19} aria-hidden="true" />Open WhatsApp again</a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </form>
    </main>
  );
}
