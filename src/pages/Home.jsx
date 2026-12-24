import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FileText, Play, ShieldCheck, Sprout, Users } from "lucide-react";
import Hero from "../components/Hero";
import Photo from "../components/Photo";
import WhatsAppButton from "../components/WhatsAppButton";
import EnquiryModal from "../components/EnquiryModal";
import { Item, Lines, Stagger } from "../components/Reveal";
import useCalm from "../hooks/useCalm";
import usePageMeta from "../hooks/usePageMeta";
import { coreServices, services } from "../data/services";
import { workshops } from "../data/workshops";
import { articles } from "../data/articles";
import { consultant, stats, testimonials } from "../data/site";
import { messages } from "../utils/whatsapp";

const ease = [0.22, 0.8, 0.24, 1];

function Count({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const still = useReducedMotion();
  useEffect(() => {
    if (!inView || still) return;
    const run = animate(0, to, { duration: 1.4, ease, onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v).toLocaleString("en-IN") + suffix; } });
    return () => run.stop();
  }, [inView, still, to, suffix]);
  return <span ref={ref}>{to.toLocaleString("en-IN") + suffix}</span>;
}

/* Statement that darkens word by word as it is read. */
function Statement({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  const still = useReducedMotion();
  const words = text.split(" ");
  return (
    <p ref={ref} className="d2 font-display !leading-[1.22] text-forest">
      {still ? text : words.map((w, i) => <Word key={i} progress={scrollYProgress} at={i / words.length} step={1 / words.length}>{w}</Word>)}
    </p>
  );
}
function Word({ progress, at, step, children }) {
  const opacity = useTransform(progress, [at, at + step * 3], [0.28, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span> </>;
}

function Intro() {
  const shown = stats.filter((s) => s.text || s.value !== null);
  return (
    <section className="wrap sec grid gap-x-12 gap-y-10 md:grid-cols-12 md:items-center md:gap-y-14">
      <div className="md:col-span-7 lg:col-span-8">
        <Statement text="We combine practical field experience, modern technologies and sustainable practices to support individuals, farmers, businesses and institutions in building successful farms." />
        <Link to="/about" className="link mt-7 inline-block text-forest">Read our story</Link>
      </div>
      <Photo name="intro" reveal sizes="(min-width:768px) 36vw, 100vw" className="leaf aspect-[5/4] w-full sm:aspect-[3/2] md:col-span-5 md:aspect-[4/5] lg:col-span-4" imgClass="max-md:!object-[50%_22%]" />
      <dl className="grid grid-cols-2 items-start gap-x-6 gap-y-8 border-t border-forest/25 pt-8 md:col-span-12 md:grid-cols-[1fr_1fr_1fr_1.5fr] lg:gap-x-10">
        {shown.map((s) => (
          <div key={s.label} className="flex flex-col-reverse items-start justify-end gap-2.5">
            <dt className="text-sm font-semibold text-charcoal/90 sm:text-[0.95rem]">{s.label}</dt>
            <dd className={`flex items-end font-display leading-none text-forest whitespace-nowrap md:min-h-[4.25rem] ${s.text ? "text-[clamp(1.9rem,1.45rem+1.8vw,3.35rem)]" : "text-[clamp(2.5rem,1.9rem+2.4vw,4.25rem)]"}`}>
              {s.text ?? <Count to={s.value} suffix={s.suffix} />}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* Five core areas as five field rows. The open row takes the width. */
function CoreAreas() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec bg-forest text-cream">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <Lines lines={["Our Consultancy", "Covers"]} className="d2" />
        <p className="lead max-w-[28ch] text-sage">Five core areas, one team, from planning to harvest.</p>
      </div>
      <div className="mt-8 flex flex-col gap-1.5 md:mt-12 lg:h-[clamp(30rem,72svh,36rem)] lg:flex-row">
        {coreServices.map((s, i) => {
          const on = open === i;
          return (
            <div key={s.slug} onMouseEnter={() => window.matchMedia("(hover: hover) and (min-width: 1024px)").matches && setOpen(i)}
              className={`relative overflow-hidden transition-[flex-grow,height] duration-700 ease-grow lg:h-full lg:basis-0 ${on ? "h-[23rem] lg:grow-[4.6]" : "h-[4.75rem] lg:grow"}`}>
              <Photo name={s.image} sizes="(min-width:1024px) 55vw, 100vw" className="!absolute inset-0 !bg-botanical" />
              <div className={`absolute inset-0 transition-colors duration-700 ${on ? "bg-[linear-gradient(0deg,rgb(13_42_29/0.94)_0%,rgb(13_42_29/0.72)_45%,rgb(13_42_29/0.05)_85%)]" : "bg-forest/60"}`} />
              <button type="button" aria-expanded={on} aria-controls={`area-${s.slug}`} onClick={() => setOpen(i)}
                className={`absolute inset-0 z-10 flex text-left font-display outline-offset-[-6px] transition-opacity duration-300 ${on ? "pointer-events-none opacity-0" : "opacity-100"}`} tabIndex={on ? -1 : 0}>
                <span className="d4 flex items-center px-[clamp(1.25rem,4.5vw,4.5rem)] lg:absolute lg:bottom-7 lg:left-1/2 lg:-translate-x-1/2 lg:px-0 lg:[writing-mode:vertical-rl] lg:rotate-180">{s.short}</span>
              </button>
              <div id={`area-${s.slug}`} inert={!on} className={`absolute inset-x-0 bottom-0 px-[clamp(1.25rem,4.5vw,4.5rem)] pb-7 pt-6 transition-opacity lg:p-10 lg:w-[44rem] lg:max-w-[52vw] ${on ? "opacity-100 delay-300 duration-500" : "opacity-0 duration-150"}`}>
                <h3 className="d3">{s.name}</h3>
                {s.note && <p className="mt-1 font-semibold text-sage">{s.note}</p>}
                <p className="mt-3 max-w-[48ch]">{s.description}</p>
                <Link to={`/consultancy#${s.slug}`} className="link mt-4 inline-block" aria-label={`See ${s.name}`}>See this service</Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const reasons = [
  { num: "01", Icon: Sprout, title: "One plan for the whole land", text: "Income comes from several sources instead of a single harvest." },
  { num: "02", Icon: Users, title: "One team, from planning to harvest", text: "End-to-end guidance, training and implementation support for diverse farming systems." },
  { num: "03", Icon: ShieldCheck, title: "Prepared the way an inspector will check it", text: "Organic certification support from conversion to certificate." },
  { num: "04", Icon: FileText, title: "Reports a bank can read", text: "Bankable project reports and clear technical plans for loans, subsidies and investors." },
];
function Why() {
  return (
    <section className="bg-sage">
      <div className="wrap sec">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <Lines lines={["Why Choose", "Suba Grows"]} className="d2 text-forest" />
          <div className="max-w-[36ch]">
            <p className="lead text-botanical">Practical agronomy, honest numbers, and steady field support from day one.</p>
            <Link to="/about#consultant" className="link mt-3 inline-block text-forest">Meet our team</Link>
          </div>
        </div>

        <Stagger
          as="ul"
          className="mt-10 grid gap-px overflow-hidden rounded-[0_2.5rem_0_2.5rem] border border-forest/15 bg-forest/15 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4"
        >
          {reasons.map(({ num, Icon, title, text }) => (
            <Item
              as="li"
              key={title}
              className="group relative flex flex-col bg-ivory/90 p-7 transition-colors duration-500 ease-grow hover:bg-forest md:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-[2.6rem] leading-none text-forest/20 transition-colors duration-500 ease-grow group-hover:text-cream/25" aria-hidden="true">
                  {num}
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-[0_0.8rem_0_0.8rem] bg-sage text-forest transition-colors duration-500 ease-grow group-hover:bg-cream/15 group-hover:text-cream" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
              </div>
              <h3 className="d4 mt-10 font-display !leading-[1.2] text-forest transition-colors duration-500 ease-grow group-hover:text-cream">
                {title}
              </h3>
              <p className="mt-3 text-charcoal/80 transition-colors duration-500 ease-grow group-hover:text-sage">
                {text}
              </p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Expertise() {
  const planning = services.find((s) => s.slug === "project-planning");
  return (
    <section className="wrap sec grid items-center gap-y-0 lg:grid-cols-12">
      <Photo name="planning" reveal sizes="(min-width:1024px) 60vw, 100vw" className="leaf-flip aspect-[4/3] md:aspect-[16/9] lg:col-span-8 lg:row-start-1 lg:aspect-[4/3] lg:col-start-1" />
      <div className="relative z-10 -mt-12 ml-5 bg-ivory pb-0 pl-6 pt-7 md:-mt-16 md:ml-20 md:p-10 md:pb-0 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:ml-0 lg:mt-0 lg:p-12">
        <Lines lines={["Project Planning", "& DPR"]} className="d2 text-forest" />
        <p className="lead mt-5">{planning.description}</p>
        <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">{planning.points.map((p) => <li key={p} className="border-t border-forest/20 py-3 font-semibold">{p}</li>)}</ul>
        <Link to="/consultancy#project-planning" className="btn btn-forest mt-7">See how it works</Link>
      </div>
    </section>
  );
}

function ConsultBand() {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-cream">
      <Photo name="consult" className="!absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(13_42_29/0.93)_0%,rgb(13_42_29/0.72)_50%,rgb(13_42_29/0.25)_100%)]" />
      <div className="wrap sec">
        <Lines lines={["Book a", "Consultation"]} className="d1" />
        <p className="lead mt-5 max-w-[38ch]">Get expert guidance for your farm, project or farming idea from our team.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <WhatsAppButton message={messages.consultation()} variant="ivory">Book on WhatsApp</WhatsAppButton>
          <Link to="/book" className="btn btn-line">Compare plans</Link>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 md:mt-16 md:grid-cols-4">
          {["Crop Planning", "Farm Design", "Cost Estimation", "Implementation Support"].map((t) => <li key={t} className="border-t border-cream/40 d4 py-4 font-display max-[359px]:!text-[1.03rem]">{t}</li>)}
        </ul>
      </div>
    </section>
  );
}

function WorkshopList() {
  const list = workshops.slice(0, 3);
  const [active, setActive] = useState(0);
  return (
    <section className="wrap sec grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Lines lines={["Workshops", "& Classes"]} className="d2 text-forest" />
        <p className="lead mt-5 max-w-[42ch]">Practical learning programmes for growers, farmers and aspiring agripreneurs.</p>
        <ul className="mt-8 border-b border-forest/25 md:mt-10">
          {list.map((w, i) => (
            <li key={w.slug} className="border-t border-forest/25">
              <Link to={`/workshops/${w.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group grid grid-cols-[5.25rem_1fr] items-center gap-x-4 py-5 sm:grid-cols-[7rem_1fr_auto] sm:gap-x-6 lg:grid-cols-[1fr_auto] lg:py-6">
                <Photo name={w.image} sizes="7rem" className="aspect-square max-sm:row-span-2 lg:hidden" />
                <span>
                  <span className="d3 block font-display text-forest transition-transform duration-500 ease-grow lg:group-hover:translate-x-3">{w.name}</span>
                  <span className="mt-1 block">{w.summary}</span>
                </span>
                <span className="mt-1 text-[0.9rem] font-semibold max-sm:col-start-2 sm:mt-0 sm:text-right">{w.duration}<span className="sm:hidden">, </span><span className="sm:block">{w.mode}</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/workshops" className="btn btn-forest mt-8">See all six programmes</Link>
      </div>
      <div className="leaf relative hidden overflow-hidden lg:col-span-4 lg:col-start-9 lg:block" aria-hidden="true">
        {list.map((w, i) => (
          <motion.div key={w.slug} className="absolute inset-0" initial={false} animate={{ clipPath: active === i ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)", zIndex: active === i ? 2 : 1 }} transition={{ clipPath: { duration: 0.7, ease }, zIndex: { delay: active === i ? 0 : 0.7 } }}>
            <Photo name={w.image} alt="" sizes="33vw" className="h-full w-full" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Agronomist() {
  const marks = ["AC&RI, Madurai", "IIM Trichy", "Organic auditing", "Crop science", "WayCool", "Racost"];
  return (
    <section className="sec overflow-hidden bg-cream">
      <div className="wrap grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="d2 text-forest">{consultant.name}</h2>
          <p className="mt-2 font-semibold text-botanical">{consultant.role}</p>
        </div>
        <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
          <p className="lead whitespace-pre-line font-medium text-forest">{consultant.bio[0]}</p>
          <p className="mt-3 text-charcoal/85">{consultant.bio[1]}</p>
          <Link to="/about#consultant" className="link mt-6 inline-block text-forest">See the full profile</Link>
        </div>
      </div>
      <Stagger as="ul" className="wrap mt-10 grid gap-x-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-3" gap={0.07}>
        {marks.map((m) => <Item as="li" key={m} className="border-t border-forest/25 d3 py-4 font-display text-forest">{m}</Item>)}
      </Stagger>
    </section>
  );
}

function Films() {
  return (
    <section className="sec bg-charcoal text-cream">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Lines lines={["Client Testimonials"]} className="d2" />
          <p className="lead max-w-[30ch] text-sage">Hear from our clients who have grown with Suba Grows.</p>
        </div>
        <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-[1.6fr_1fr_1fr]">
          {testimonials.map((t) => (
            <li key={t.id}>
              <Link to={`/testimonials#film-${t.id}`} className="group block">
                <Photo name={t.image} alt="" sizes="(min-width:768px) 45vw, 100vw" className="zoom aspect-video md:aspect-auto md:h-72 lg:h-80" imgClass="brightness-[0.6]">
                  <span className="absolute left-5 top-5 grid size-14 place-items-center rounded-full bg-ivory text-forest transition-transform duration-500 ease-grow group-hover:scale-110"><Play size={20} fill="currentColor" aria-hidden="true" /></span>
                  <span className="absolute bottom-5 left-5 right-5"><span className="d4 block font-display">Client video {t.id}</span>{!t.video && <span className="mt-1 block text-sage">Coming soon</span>}</span>
                </Photo>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Journal() {
  const [lead, ...rest] = articles;
  return (
    <section className="wrap sec">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Lines lines={["Blog & Articles"]} className="d2 text-forest" />
        <Link to="/blog" className="link text-forest">Read all articles</Link>
      </div>
      <div className="mt-8 grid gap-x-12 gap-y-10 md:mt-10 lg:grid-cols-12">
        <Link to={`/blog/${lead.slug}`} className="group lg:col-span-7">
          <Photo name={lead.image} reveal sizes="(min-width:1024px) 58vw, 100vw" className="zoom aspect-[3/2]" />
          <p className="mt-5 font-semibold text-botanical">{lead.category}</p>
          <h3 className="d3 mt-1 max-w-[24ch] text-forest">{lead.title}</h3>
          <p className="mt-3 max-w-[56ch]">{lead.summary}</p>
        </Link>
        <ul className="lg:col-span-5">
          {rest.slice(0, 4).map((a) => (
            <li key={a.slug} className="border-t border-forest/25 last:border-b">
              <Link to={`/blog/${a.slug}`} className="group grid grid-cols-[1fr_5.5rem] items-center gap-5 py-5 lg:py-6">
                <span><span className="font-semibold text-botanical">{a.category}</span><span className="d4 mt-1 block font-display text-forest">{a.title}</span></span>
                <Photo name={a.image} alt="" sizes="6rem" className="zoom aspect-square" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function FinalCta() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const calm = useCalm();
  const y = useTransform(scrollYProgress, [0, 1], calm ? ["0%", "0%"] : ["-8%", "8%"]);
  return (
    <section ref={ref} className="relative isolate flex min-h-[min(72svh,34rem)] items-end md:min-h-[min(80svh,44rem)] overflow-hidden bg-forest text-cream">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[10%] -z-20"><Photo name="closing" className="h-full w-full" /></motion.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgb(13_42_29/0.9)_0%,rgb(13_42_29/0.3)_55%,rgb(13_42_29/0.15)_100%)]" />
      <div className="wrap flex flex-col gap-7 pb-14 pt-40 md:flex-row md:items-end md:justify-between md:pb-20">
        <Lines lines={["A greener,", "more resilient", "farm starts here."]} className="d1" />
        <WhatsAppButton message={messages.consultation()} variant="ivory" className="shrink-0 self-start md:self-end">Book a Consultation</WhatsAppButton>
      </div>
    </section>
  );
}

export default function Home({ ready = true }) {
  usePageMeta("Suba Grows | Agricultural Consultancy, Farm Development & Training", "End-to-end agricultural consultancy for sustainable, profitable and modern farming. Hydroponics, integrated farming, organic certification, landscaping and project reports.");
  return (
    <main id="main">
      <Hero /><Intro /><CoreAreas /><Why /><Expertise /><ConsultBand /><WorkshopList /><Agronomist /><Films /><Journal /><FinalCta />
      <EnquiryModal delayMs={1500} active={ready} />
    </main>
  );
}
