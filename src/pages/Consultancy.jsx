import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import Photo from "../components/Photo";
import WhatsAppButton from "../components/WhatsAppButton";
import { Item, Lines, Stagger } from "../components/Reveal";
import useCalm from "../hooks/useCalm";
import usePageMeta, { SITE_URL } from "../hooks/usePageMeta";
import { services } from "../data/services";
import { messages } from "../utils/whatsapp";

const ease = [0.22, 0.8, 0.24, 1];
const [hydro, integrated, traditional, organic, landscape, planning] = services;

const Enquire = ({ s, variant, className }) => (
  <WhatsAppButton message={messages.service(s.name)} variant={variant} className={className} label={`Enquire about ${s.name}`}>Enquire on WhatsApp</WhatsAppButton>
);
const Num = ({ n, className = "" }) => <span aria-hidden="true" className={`block font-display text-[clamp(1.375rem,1.2rem+0.7vw,1.875rem)] leading-none ${className}`}>{n}</span>;
const Note = ({ children, className = "" }) => <p className={`mt-2 font-semibold ${className}`}>{children}</p>;

/* The index is the hero: hovering a service brings its field into view. */
function Index() {
  const [active, setActive] = useState(0);
  return (
    <section className="relative isolate overflow-hidden bg-forest text-cream">
      {services.map((s, i) => (
        <motion.div key={s.slug} aria-hidden="true" className="absolute inset-0 -z-20" initial={false} animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.05 }} transition={{ duration: 0.9, ease }}>
          <Photo name={s.image} alt="" priority={i === 0} className="h-full w-full" />
        </motion.div>
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(13_42_29/0.94)_0%,rgb(13_42_29/0.8)_55%,rgb(13_42_29/0.45)_100%)]" />
      <div className="wrap top flex flex-col justify-between gap-9 pb-8 md:gap-12 lg:min-h-[min(100svh,54rem)]">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Lines as="h1" onLoad lines={["Consultancy", "Services"]} className="d1" />
          <p className="lead max-w-[26ch] text-sage">End-to-end support from planning to harvest.</p>
        </div>
        <ol onMouseLeave={() => setActive(0)}>
          {services.map((s, i) => (
            <li key={s.slug} className="border-t border-cream/25">
              <Link to={`#${s.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className={`flex items-baseline gap-4 py-3 font-display text-[clamp(1.25rem,1.05rem+1.05vw,2.125rem)] leading-tight transition-[opacity,padding] duration-500 ease-grow hover:pl-4 md:gap-8 lg:py-3.5 ${active === i ? "opacity-100" : "opacity-75"}`}>
                <span className="w-5 shrink-0 text-[0.7em] text-sage">{i + 1}</span>{s.name}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Panorama() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const calm = useCalm();
  const y = useTransform(scrollYProgress, [0, 1], calm ? ["0%", "0%"] : ["-9%", "9%"]);
  return (
    <div ref={ref} className="relative aspect-[5/4] max-h-[76svh] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[2/1]">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[11%]"><Photo name="traditional" className="h-full w-full" /></motion.div>
    </div>
  );
}

/* A farm drawn as a plan: plots, water, road and orchard. */
function FarmPlan() {
  const draw = (delay = 0) => ({ initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true, amount: 0.3 }, transition: { pathLength: { duration: 1.8, delay, ease: "easeInOut" }, opacity: { duration: 0.2, delay } } });
  const rows = Array.from({ length: 9 }, (_, i) => `M${72 + i * 21} 70V214`);
  const trees = Array.from({ length: 15 }, (_, i) => [330 + (i % 5) * 36, 92 + Math.floor(i / 5) * 40]);
  return (
    <svg viewBox="30 30 500 360" className="mx-auto w-full max-w-[34rem] lg:max-w-none" role="img" aria-label="Line drawing of a farm layout plan with crop rows, orchard, pond, road and polyhouses">
      <g fill="none" stroke="#DCE7D0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <motion.path d="M40 40H520V380H40Z" {...draw()} />
        <motion.path d="M40 240C160 236 200 262 290 254S420 232 520 238M40 262C160 258 200 284 290 276S420 254 520 260" {...draw(0.3)} />
        {rows.map((d, i) => <motion.path key={d} d={d} {...draw(0.5 + i * 0.05)} />)}
        <motion.path d="M286 40V250" strokeDasharray="1 7" {...draw(0.2)} />
        {trees.map(([x, y], i) => <motion.circle key={i} cx={x} cy={y} r="11" {...draw(0.8 + i * 0.04)} />)}
        <motion.path d="M96 316C112 290 176 292 200 308S214 356 168 360 78 348 96 316Z" stroke="#9FBF86" {...draw(1)} />
        <motion.path d="M118 322C134 308 166 310 180 320M124 338C140 328 164 330 176 338" stroke="#9FBF86" {...draw(1.3)} />
        {[0, 1, 2].map((i) => <motion.path key={i} d={`M${276 + i * 76} 352V312a28 26 0 0 1 56 0V352ZM${276 + i * 76} 312h56M${304 + i * 76} 286V352`} {...draw(1.1 + i * 0.15)} />)}
      </g>
    </svg>
  );
}

export default function Consultancy() {
  usePageMeta(
    "Consultancy Services | Suba Grows",
    "Hydroponics and CEA, integrated farming systems, traditional farming, organic certification, landscaping, and project planning with DPR.",
    {
      schema: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ItemList",
            name: "Suba Grows Consultancy Services",
            itemListElement: services.map((s, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: s.name,
              description: s.description,
              url: `${SITE_URL}/consultancy#${s.slug}`,
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Consultancy Services", item: `${SITE_URL}/consultancy` },
            ],
          },
        ],
      },
    }
  );
  const { hash, key } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }), 300);
    return () => clearTimeout(t);
  }, [hash, key]);

  return (
    <main id="main">
      <Index />

      {/* 1: panel laid over a wide greenhouse */}
      <section id={hydro.slug} className="!scroll-mt-0 relative bg-cream lg:min-h-[min(100svh,56rem)]">
        <Photo name="serviceHydro" sizes="100vw" className="aspect-[5/4] sm:aspect-[16/9] lg:!absolute lg:inset-0 lg:aspect-auto lg:h-full" />
        <div className="wrap relative flex lg:min-h-[min(100svh,56rem)] lg:items-end lg:justify-end">
          <div className="leaf-flip -mt-14 w-full bg-cream px-6 pb-14 pt-8 md:-mt-20 md:px-12 md:pt-12 lg:mb-14 lg:mt-28 lg:w-[36rem] lg:pb-12">
            <Num n="1" className="text-leaf" />
            <h2 className="d2 mt-3 text-forest">{hydro.name}</h2>
            <p className="lead mt-4">{hydro.description}</p>
            <ul className="mt-5">{hydro.points.map((p) => <li key={p} className="border-t border-forest/20 py-3 font-semibold">{p}</li>)}</ul>
            <Enquire s={hydro} className="mt-6" />
          </div>
        </div>
      </section>

      {/* 2: several incomes, several pictures */}
      <section id={integrated.slug} className="wrap sec grid gap-x-10 gap-y-8 md:grid-cols-12 md:gap-y-10">
        <div className="md:col-span-7">
          <Num n="2" className="text-leaf" />
          <Lines lines={["Integrated", "Farming Systems"]} className="d2 mt-3 text-forest" />
          <Note className="text-botanical">{integrated.note}</Note>
          <p className="lead mt-4 max-w-[44ch]">{integrated.description}</p>
        </div>
        <Photo name="integrated" reveal sizes="(min-width:1024px) 38vw, 100vw" className="leaf aspect-[5/4] sm:aspect-[16/10] md:col-span-5 md:aspect-[4/5] lg:row-span-2" />
        <div className="grid gap-8 sm:grid-cols-[1fr_1.25fr] md:col-span-12 lg:col-span-7 lg:self-end">
          <Photo name="integratedTwo" reveal sizes="(min-width:1024px) 24vw, 45vw" className="aspect-[3/2] sm:aspect-square lg:aspect-[4/5]" />
          <div className="self-end">
            <ul>{integrated.points.map((p) => <li key={p} className="border-t border-forest/25 d4 py-3.5 font-display text-forest">{p}</li>)}</ul>
            <Enquire s={integrated} className="mt-5" />
          </div>
        </div>
      </section>

      {/* 3: the land itself, edge to edge */}
      <section id={traditional.slug} className="!scroll-mt-0">
        <Panorama />
        <div className="wrap sec-sm grid gap-x-10 gap-y-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <Num n="3" className="text-leaf" />
            <Lines lines={["Traditional", "Farming"]} className="d1 mt-3 text-forest" />
          </div>
          <div className="self-end md:col-span-6 lg:col-span-5 lg:col-start-8">
            <p className="lead">{traditional.description}</p>
            <Enquire s={traditional} className="mt-6" />
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2 md:col-span-12 md:mt-6 lg:grid-cols-4">{traditional.points.map((p) => <li key={p} className="border-t-2 border-forest py-3.5 font-semibold">{p}</li>)}</ul>
        </div>
      </section>

      {/* 4: the inspector's checklist */}
      <section id={organic.slug} className="bg-sage">
        <div className="wrap sec grid items-center gap-x-10 gap-y-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Photo name="organic" reveal cover="bg-sage" sizes="(min-width:1024px) 38vw, 100vw" className="aspect-[4/3] md:aspect-[3/4]" />
          </div>
          <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
            <Num n="4" className="text-botanical" />
            <Lines lines={["Organic Farming"]} className="d2 mt-3 text-forest" />
            <Note className="text-botanical">{organic.note}</Note>
            <p className="lead mt-4">{organic.description}</p>
            <Stagger as="ul" className="mt-7 bg-cream px-5 py-2 md:px-7 md:py-3" gap={0.22}>
              {organic.points.map((p) => (
                <Item as="li" key={p} className="flex items-center gap-4 border-b border-forest/15 py-3.5 font-semibold last:border-0">
                  <span className="grid size-7 shrink-0 place-items-center bg-forest text-cream" style={{ borderRadius: "0 .6rem 0 .6rem" }}><Check size={16} strokeWidth={3} aria-hidden="true" /></span>{p}
                </Item>
              ))}
            </Stagger>
            <Enquire s={organic} className="mt-7" />
          </div>
        </div>
      </section>

      {/* 5: title planted into the garden */}
      <section id={landscape.slug} className="wrap sec">
        <div className="relative">
          <Photo name="landscaping" reveal sizes="100vw" className="leaf aspect-[5/4] sm:aspect-[16/9] lg:ml-[16%] lg:aspect-[2/1]">
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[rgb(13_42_29/0.9)] to-transparent" />
          </Photo>
          <Lines lines={["Landscaping"]} className="d1 absolute bottom-[0.45em] left-0 right-0 z-10 text-center text-cream lg:left-[16%]" />
        </div>
        <div className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-12">
          <Num n="5" className="text-leaf md:col-span-12 lg:col-span-2" />
          <div className="md:col-span-7 lg:col-span-5">
            <p className="font-semibold text-botanical">{landscape.note}</p>
            <p className="lead mt-2">{landscape.description}</p>
            <Enquire s={landscape} className="mt-6" />
          </div>
          <ul className="md:col-span-5 lg:col-span-4 lg:col-start-9">{landscape.points.map((p) => <li key={p} className="border-b border-forest/20 py-3 font-semibold first:pt-0">{p}</li>)}</ul>
        </div>
      </section>

      {/* 6: a report, not a photograph */}
      <section id={planning.slug} className="bg-forest text-cream">
        <div className="wrap sec grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Num n="6" className="text-sage" />
            <Lines lines={["Project Planning", "& DPR"]} className="d2 mt-3" />
            <Note className="text-sage">{planning.note}</Note>
            <p className="lead mt-4 max-w-[46ch]">{planning.description}</p>
            <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">{planning.points.map((p) => <li key={p} className="border-t border-cream/30 py-3.5 font-semibold">{p}</li>)}</ul>
            <Enquire s={planning} variant="ivory" className="mt-7" />
          </div>
          <FarmPlan />
        </div>
      </section>
    </main>
  );
}
