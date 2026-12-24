import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import FilterBar from "../components/FilterBar";
import Photo from "../components/Photo";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import usePageMeta from "../hooks/usePageMeta";
import { workshopFilters, workshops } from "../data/workshops";
import { messages } from "../utils/whatsapp";

/* Tile shapes for the 12-column wall, by how many programmes are showing. */
const layouts = {
  6: ["lg:col-span-8 lg:row-span-2", "lg:col-span-4 lg:row-span-4", "lg:col-span-4 lg:row-span-2", "lg:col-span-4 lg:row-span-2", "lg:col-span-5 lg:row-span-2", "lg:col-span-7 lg:row-span-2"],
  4: ["lg:col-span-7 lg:row-span-2", "lg:col-span-5 lg:row-span-2", "lg:col-span-5 lg:row-span-2", "lg:col-span-7 lg:row-span-2"],
  3: ["lg:col-span-7 lg:row-span-4", "lg:col-span-5 lg:row-span-2", "lg:col-span-5 lg:row-span-2"],
  2: ["lg:col-span-7 lg:row-span-3", "lg:col-span-5 lg:row-span-3"],
  1: ["lg:col-span-12 lg:row-span-3"],
};

export default function Workshops() {
  usePageMeta("Workshops & Classes | Suba Grows", "Hydroponics, coconut farming, integrated farming, organic certification, microgreens and polyhouse subsidy programmes, online and on-site.");
  const [filter, setFilter] = useState("All");
  const shown = workshops.filter((w) => filter === "All" || w.tags.includes(filter));

  return (
    <main id="main" className="bg-forest text-cream">
      <section className="wrap top pb-7 md:pb-9">
        <Lines as="h1" onLoad lines={["Workshops", "& Classes"]} className="d1" />
        <div className="mt-5 flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <p className="lead max-w-[36ch] text-sage">Learn, build skills and start your farming journey with expert-led programs.</p>
          <FilterBar dark options={workshopFilters} value={filter} onChange={setFilter} label="Filter programmes" />
        </div>
      </section>
      <p className="sr-only" aria-live="polite">{shown.length} programmes shown</p>
      <ul className="grid gap-1.5 px-1.5 pb-1.5 sm:grid-cols-2 lg:auto-rows-[clamp(12.5rem,15vw,16rem)] lg:grid-cols-12">
        <AnimatePresence mode="popLayout">
          {shown.map((w, i) => (
            <motion.li key={w.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 0.8, 0.24, 1] }}
              className={`group relative min-h-[19rem] overflow-hidden md:min-h-[22rem] lg:min-h-0 ${(layouts[shown.length] ?? [])[i] ?? "lg:col-span-6 lg:row-span-2"}`}>
              <Photo name={w.image} priority={i < 2} sizes="(min-width:1024px) 66vw, 100vw" className="zoom !absolute inset-0 !bg-botanical" />
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(13_42_29/0.93)_0%,rgb(13_42_29/0.5)_50%,rgb(13_42_29/0.12)_100%)]" />
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-7">
                <h2 className="d3"><Link to={`/workshops/${w.slug}`} className="after:absolute after:inset-0">{w.name}</Link></h2>
                <p className="mt-1 text-[0.95rem] font-semibold text-sage">{w.duration}, {w.mode}</p>
                <div className="relative z-10 mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <WhatsAppButton message={messages.workshop(w)} variant="ivory" icon={false} label={`Book now: ${w.name}`} className="!min-h-[2.75rem] !px-5 !py-2">Book Now</WhatsAppButton>
                  <Link to={`/workshops/${w.slug}`} className="link py-2" aria-label={`Programme details: ${w.name}`}>Programme details</Link>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <section className="wrap sec-sm flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="d3 max-w-[30ch] font-display">Fees and upcoming dates are shared on WhatsApp for every programme.</p>
        <WhatsAppButton message="Hello Suba Grows, please share the fees and upcoming dates for your workshops." variant="ivory" className="shrink-0 self-start">Ask for fees and dates</WhatsAppButton>
      </section>
    </main>
  );
}
