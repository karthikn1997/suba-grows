import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import FilterBar from "../components/FilterBar";
import Photo from "../components/Photo";
import { Lines } from "../components/Reveal";
import usePageMeta from "../hooks/usePageMeta";
import { cropFilters, crops } from "../data/crops";

export default function CropGuides() {
  usePageMeta("Crop Guides | Suba Grows", "Practical crop guides for lettuce, tomato, cucumber, melon, spinach, Thai basil, amaranthus and microgreens.");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const q = query.trim().toLowerCase();
  const shown = crops.filter((c) => (filter === "All" || c.category === filter) && `${c.name} ${c.guide} ${c.category}`.toLowerCase().includes(q));

  return (
    <main id="main" className="bg-cream">
      <section className="wrap top">
        <div className="grid items-end gap-x-10 gap-y-3 md:grid-cols-12">
          <Lines as="h1" onLoad lines={["Crop Guides"]} className="d1 text-forest md:col-span-7 lg:col-span-8" />
          <p className="lead max-w-[36ch] md:col-span-5 md:pb-1 lg:col-span-4">Practical, step-by-step guides for better crop management.</p>
        </div>
        <div className="mt-7 border-y border-forest/30 md:mt-10">
          <label className="flex items-center gap-3 border-b border-forest/30 focus-within:border-forest focus-within:shadow-[0_1.5px_0_var(--color-forest)]">
            <Search size={22} className="shrink-0 text-botanical" aria-hidden="true" />
            <span className="sr-only">Search crop guides</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search crop guides" className="w-full bg-transparent py-4 font-display text-[clamp(1.25rem,1.1rem+0.7vw,1.75rem)] text-forest outline-none placeholder:text-forest/70" />
          </label>
          <div className="py-1.5"><FilterBar options={cropFilters} value={filter} onChange={setFilter} label="Filter crops" /></div>
        </div>
      </section>
      <p className="sr-only" aria-live="polite">{shown.length} crop guides shown</p>

      <section className="wrap min-h-[50vh] pb-[clamp(3.75rem,2.5rem+4.4vw,7rem)] pt-8 md:pt-12" aria-label="Crops">
        {shown.length > 0 ? (
          <motion.ul layout className="grid grid-cols-2 items-start gap-x-4 gap-y-9 sm:gap-x-6 md:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
            <AnimatePresence mode="popLayout">
              {shown.map((c) => {
                return (
                  <motion.li key={c.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 0.8, 0.24, 1] }} className={shown.indexOf(c) % 2 ? "md:mt-10 lg:mt-14" : ""}>
                    <Link to={`/crop-guides/${c.slug}`} className="group block" aria-label={`Read guide: ${c.name}`}>
                      <Photo name={c.slug} reveal cover="bg-cream" sizes="(min-width:1024px) 23vw, 48vw" className={"zoom aspect-[4/5]"} />
                      <h2 className="d3 mt-3.5 text-forest">{c.name}</h2>
                      <p className="mt-1 leading-snug">{c.guide}</p>
                      <span className="link mt-2.5 inline-block text-forest">Read guide</span>
                    </Link>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="py-10">
            <p className="d3 font-display text-forest">No guide matches that search.</p>
            <button type="button" className="btn btn-forest mt-6" onClick={() => { setQuery(""); setFilter("All"); }}>Show all crops</button>
          </div>
        )}
      </section>
      <section className="bg-sage">
        <p className="wrap d3 sec-sm font-display text-forest">Free overview for every crop. Full SOP workbook available to download.</p>
      </section>
    </main>
  );
}
