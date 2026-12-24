import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import FilterBar from "../components/FilterBar";
import Photo from "../components/Photo";
import { Lines } from "../components/Reveal";
import usePageMeta, { SITE_URL } from "../hooks/usePageMeta";
import { articleFilters, articles } from "../data/articles";

const ease = [0.22, 0.8, 0.24, 1];

/* Six placements for the magazine spread; each story gets its own proportion. */
const spread = [
  { cell: "lg:col-span-5", photo: "aspect-[3/2] sm:aspect-[4/3] lg:aspect-[4/5]", title: "d3" },
  { cell: "lg:col-span-6 lg:col-start-7 lg:mt-28", photo: "aspect-[3/2] sm:aspect-[4/3] lg:aspect-[16/10]", title: "d3" },
  { cell: "lg:col-span-7", photo: "aspect-[3/2] sm:aspect-[4/3] lg:aspect-[3/2]", title: "d3" },
  { cell: "lg:col-span-4 lg:col-start-9 lg:mt-16", photo: "aspect-[3/2] sm:aspect-[4/3] lg:aspect-square", title: "d3" },
  { cell: "lg:col-span-4 lg:col-start-2", photo: "aspect-[3/2] sm:aspect-[4/3] lg:aspect-[3/4]", title: "d3" },
  { cell: "lg:col-span-6 lg:col-start-7 lg:mt-20", photo: "aspect-[3/2] sm:aspect-[4/3] lg:aspect-[5/4]", title: "d3" },
];

function Story({ a, place }) {
  return (
    <motion.li layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className={place.cell}>
      <Link to={`/blog/${a.slug}`} className="group block">
        <Photo name={a.image} reveal sizes="(min-width:640px) 50vw, 100vw" className={`zoom ${place.photo}`} />
        <p className="mt-4 text-[0.95rem] font-semibold text-botanical">{a.category}</p>
        <h2 className={`${place.title} mt-1 max-w-[25ch] text-forest`}>{a.title}</h2>
        <span className="link mt-3 inline-block text-forest">Read article</span>
      </Link>
    </motion.li>
  );
}

export default function Blog() {
  usePageMeta(
    "Blog & Articles | Suba Grows",
    "Insights, tips and updates from the world of agriculture: polyhouse farming, hydroponics, organic standards, integrated farming and more.",
    {
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Blog",
            name: "Suba Grows Blog & Articles",
            description: "Practical agricultural guides on polyhouse farming, hydroponics, organic certification, integrated farming and microgreens.",
            url: `${SITE_URL}/blog`,
            publisher: { "@id": `${SITE_URL}/#organization` },
            blogPost: articles.map((x) => ({
              "@type": "BlogPosting",
              headline: x.title,
              url: `${SITE_URL}/blog/${x.slug}`,
              image: `${SITE_URL}/images/${x.image}-1280.webp`,
              articleSection: x.category,
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog & Articles", item: `${SITE_URL}/blog` },
            ],
          },
        ],
      },
    }
  );
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const q = query.trim().toLowerCase();
  const active = q || filter !== "All";
  const lead = articles.find((a) => a.featured);
  const shown = articles.filter((a) => (active || a !== lead) && (filter === "All" || a.category === filter) && `${a.title} ${a.category} ${a.summary ?? ""}`.toLowerCase().includes(q));

  return (
    <main id="main">
      <header className="wrap top">
        <Lines as="h1" onLoad lines={["Blog & Articles"]} className="d1 text-forest md:text-center" />
        <div className="mt-5 flex flex-col gap-x-8 gap-y-1 border-y-2 border-forest py-2.5 md:mt-7 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold">Insights, tips and updates from the world of agriculture.</p>
          <label className="flex items-center gap-3 focus-within:shadow-[0_2px_0_var(--color-leaf)] md:w-64"><Search size={20} aria-hidden="true" className="shrink-0 text-botanical" /><span className="sr-only">Search articles</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" className="w-full bg-transparent py-2.5 text-base outline-none placeholder:text-charcoal/75" /></label>
        </div>
        <div className="py-1.5"><FilterBar options={articleFilters} value={filter} onChange={setFilter} label="Filter articles" /></div>
      </header>

      {!active && (
        <section className="relative mt-3 md:mt-5" aria-label="Featured article">
          <Link to={`/blog/${lead.slug}`} className="group block">
            <Photo name={lead.image} priority reveal className="zoom aspect-[5/4] sm:aspect-[16/9] lg:aspect-auto lg:h-[min(70svh,40rem)]" />
            <div className="wrap relative">
              <div className="-ml-5 -mt-12 mr-5 bg-ivory pl-5 pr-6 pt-6 md:-ml-10 md:-mt-32 md:mr-0 md:max-w-[40rem] md:p-10">
                <p className="font-semibold text-botanical">{lead.category}</p>
                <h2 className="d2 mt-2 text-forest">{lead.title}</h2>
                <p className="lead mt-3 max-w-[48ch]">{lead.summary}</p>
                <span className="link mt-4 inline-block text-forest">Read article</span>
              </div>
            </div>
          </Link>
        </section>
      )}
      <p className="sr-only" aria-live="polite">{shown.length} articles shown</p>
      <section className="wrap min-h-[40vh] pb-[clamp(3.75rem,2.5rem+4.4vw,7rem)] pt-10 md:pt-8" aria-label="Articles">
        {shown.length ? (
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
            <AnimatePresence mode="popLayout">
              {shown.map((a, i) => <Story key={a.slug} a={a} place={shown.length === 1 ? { cell: "sm:col-span-2 lg:col-span-9", photo: "aspect-[16/9]", title: "d2" } : spread[i % 6]} />)}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="py-10">
            <p className="d3 font-display text-forest">No article matches that search.</p>
            <button type="button" className="btn btn-forest mt-6" onClick={() => { setQuery(""); setFilter("All"); }}>Show all articles</button>
          </div>
        )}
      </section>
    </main>
  );
}
