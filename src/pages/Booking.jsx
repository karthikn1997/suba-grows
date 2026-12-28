import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import Photo from "../components/Photo";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import usePageMeta from "../hooks/usePageMeta";
import { plans, steps } from "../data/plans";
import { messages } from "../utils/whatsapp";

function Plan({ plan }) {
  const f = plan.featured;
  return (
    <article className={f ? "leaf relative z-10 bg-forest text-cream lg:-mx-10 xl:-mx-14" : "border-forest/25 text-charcoal max-lg:border-t"}>
      <div className={`grid gap-x-8 gap-y-5 sm:grid-cols-[1.1fr_1fr] lg:grid-cols-[1.25fr_1fr_auto] lg:items-center lg:gap-x-10 ${f ? "px-6 py-9 sm:px-10 sm:py-11 lg:px-10 lg:py-14 xl:px-14" : "py-9 lg:py-11"}`}>
        <div>
          <h2 className={`font-sans text-lg font-bold tracking-normal ${f ? "text-sage" : "text-botanical"}`}>{plan.name}</h2>
          <p className={`mt-1.5 font-display leading-[1.05] ${f ? "text-[clamp(2.125rem,1.7rem+2vw,3.5rem)]" : "text-[clamp(2rem,1.65rem+1.6vw,3.125rem)] text-forest"}`}>
            {plan.price.startsWith("₹") ? <><span className="mr-[0.07em]">₹</span>{plan.price.slice(1)}</> : plan.price}
          </p>
          <p className="mt-2.5 font-semibold">{plan.duration ? `${plan.duration}, ${plan.mode}` : plan.mode}</p>
        </div>
        <ul className="space-y-2">
          {plan.includes.map((x) => <li key={x} className="flex gap-3"><Check size={20} strokeWidth={2.5} aria-hidden="true" className={`mt-1 shrink-0 ${f ? "text-sage" : "text-leaf"}`} />{x}</li>)}
        </ul>
        <WhatsAppButton message={messages.plan(plan)} variant={f ? "ivory" : "forest"} label={`Book now: ${plan.name}`} className="w-full sm:w-auto sm:justify-self-start lg:justify-self-end">Book Now</WhatsAppButton>
      </div>
    </article>
  );
}

export default function Booking() {
  usePageMeta("Book a Consultation | Suba Grows", "Book Your FREE 30-Minute Expert Consultation with SubaGrows! Connect with our Lead Agronomist and get expert guidance.");
  return (
    <main id="main">
      <section className="wrap top grid items-end gap-x-8 gap-y-4 md:grid-cols-12">
        <Lines as="h1" onLoad lines={["Book a", "Consultation"]} className="d1 text-forest md:col-span-7 lg:col-span-8" />
        <p className="lead max-w-[36ch] md:col-span-5 md:pb-1.5 lg:col-span-4">Choose a plan, fill in your details and book a session with our expert.</p>
      </section>
      <section className="wrap mt-7 md:mt-10">
        <div className="leaf bg-sage/75 px-6 py-6 text-forest sm:px-9 sm:py-7">
          <p className="d4 font-display leading-snug">🌱 Book Your FREE 30-Minute Expert Consultation with SubaGrows!</p>
          <p className="mt-2 font-medium text-charcoal/90">Connect with our Lead Agronomist and get expert guidance.</p>
          <p className="mt-1 font-semibold text-botanical">Your farming journey starts with the right plan!</p>
        </div>
      </section>
      <section aria-label="Consultation plans" className="wrap mt-7 md:mt-10">
        {plans.map((p) => <Plan key={p.slug} plan={p} />)}
        <p className="max-w-[62ch] border-t border-forest/25 py-6">Pay securely by UPI, card or net banking. Reschedule free up to 12 hours before your slot. No payment is taken on this website; Book Now opens WhatsApp.</p>
      </section>
      <section className="mt-10 grid bg-sage md:mt-14 md:grid-cols-[1fr_1.15fr]">
        <Photo name="booking" sizes="(min-width:1024px) 46vw, 100vw" className="aspect-[16/9] md:aspect-auto md:min-h-[24rem]" />
        <div className="sec-sm px-[clamp(1.25rem,4.5vw,4.5rem)]">
          <h2 className="d2 text-forest">What happens next</h2>
          <ol className="mt-7">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] border-t border-forest/30 py-5">
                <span aria-hidden="true" className="d3 font-display text-botanical">{i + 1}</span>
                <div><h3 className="d3 font-display text-forest">{s.title}</h3><p className="mt-1">{s.text}</p></div>
              </li>
            ))}
          </ol>
          <Link to="/contact" className="btn btn-forest mt-6">Fill in the consultation form</Link>
        </div>
      </section>
    </main>
  );
}
