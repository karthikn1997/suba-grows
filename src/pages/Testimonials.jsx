import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import Photo from "../components/Photo";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import usePageMeta from "../hooks/usePageMeta";
import { testimonials } from "../data/site";
import { messages } from "../utils/whatsapp";

const ease = [0.22, 0.8, 0.24, 1];
const who = (t) => t.name ?? "[Client name]";
const where = (t) => `${t.project ?? "[Project type]"}, ${t.location ?? "[Location]"}`;

function Player({ film }) {
  if (/\.(mp4|webm)$/i.test(film.video)) return <video src={film.video} controls autoPlay playsInline className="absolute inset-0 h-full w-full bg-black" />;
  return <iframe src={film.video} title={`${who(film)}: client testimonial`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />;
}

export default function Testimonials() {
  usePageMeta("Client Testimonials | Suba Grows", "Hear from clients who have grown with Suba Grows.");
  const { hash } = useLocation();
  const [index, setIndex] = useState(() => { const n = Number(hash.replace("#film-", "")) - 1; return testimonials[n] ? n : 0; });
  const [pressed, setPressed] = useState(false);
  const film = testimonials[index];
  useEffect(() => setPressed(false), [index]);

  return (
    <main id="main" className="bg-charcoal text-cream">
      <section className="relative isolate h-[min(100svh,42rem)] min-h-[34rem] overflow-hidden md:h-[min(100svh,46rem)] lg:h-[100svh] lg:max-h-[60rem]">
        <AnimatePresence initial={false}>
          <motion.div key={film.id} className="absolute inset-0 -z-10" initial={{ clipPath: "inset(0 0 0 100%)" }} animate={{ clipPath: "inset(0 0 0 0%)" }} exit={{ opacity: 0.99 }} transition={{ duration: 0.9, ease }}>
            <Photo name={film.image} alt="" priority className="h-full w-full" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(24_29_23/0.95)_0%,rgb(24_29_23/0.5)_45%,rgb(24_29_23/0.62)_100%)]" />
          </motion.div>
        </AnimatePresence>
        {pressed && film.video ? <Player film={film} /> : (
          <div className="wrap flex h-full flex-col top justify-between pb-8 md:pb-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Lines as="h1" onLoad lines={["Client", "Testimonials"]} className="d1" />
              <p className="lead max-w-[28ch]">Hear from our clients who have grown with Suba Grows.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <button type="button" onClick={() => setPressed(true)} aria-label={`Play client video ${film.id}`} className="group relative grid size-20 place-items-center rounded-full bg-ivory text-forest transition-transform duration-500 ease-grow hover:scale-105 md:size-28">
                <Play size={34} fill="currentColor" aria-hidden="true" className="ml-1" />
              </button>
              <p aria-live="polite" className="mt-4 min-h-[3.2rem] max-w-[34ch] font-semibold">
                {pressed && !film.video ? "This video has not been added yet. Please check back soon." : film.video ? `Client video ${film.id}` : `Client video ${film.id}, coming soon`}
              </p>
            </div>
            <div><p className="d3 font-display">{who(film)}</p><p className="mt-1 text-sage">{where(film)}</p></div>
          </div>
        )}
      </section>
      <section aria-label="Choose a video" className="wrap grid gap-x-6 py-7 md:grid-cols-3 md:py-12">
        {testimonials.map((t, i) => (
          <button key={t.id} type="button" aria-pressed={i === index} onClick={() => { setIndex(i); setPressed(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="group relative grid grid-cols-[7.5rem_1fr] items-center gap-x-5 gap-y-3 border-t border-cream/25 py-4 text-left md:grid-cols-1 md:py-5 lg:grid-cols-[7.5rem_1fr]">
            {i === index && <motion.span layoutId="film" className="absolute inset-x-0 -top-px h-[3px] bg-leaf" />}
            <Photo name={t.image} alt="" sizes="(min-width:768px) 30vw, 8rem" className="zoom aspect-video" />
            <span><span className="block d4 font-display">Client video {t.id}</span><span className="block text-sage">{who(t)}</span></span>
          </button>
        ))}
      </section>
      <section className="border-t border-cream/15">
        <div className="wrap sec-sm flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="d2">Tell us about your farm.</h2>
          <WhatsAppButton message={messages.consultation()} variant="ivory" className="shrink-0 self-start">Book a Consultation</WhatsAppButton>
        </div>
      </section>
    </main>
  );
}
