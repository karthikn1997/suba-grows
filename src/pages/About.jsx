import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import Photo from "../components/Photo";
import LeafSway from "../components/LeafSway";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import useCalm from "../hooks/useCalm";
import usePageMeta from "../hooks/usePageMeta";
import { consultant } from "../data/site";
import { messages } from "../utils/whatsapp";

const ease = [0.22, 0.8, 0.24, 1];
const anchors = [
  ["Our Story", "#story"],
  ["Vision & Mission", "#vision"],
  ["Lead Consultant", "#consultant"],
];

function AboutHero() {
  const ref = useRef(null);
  const calm = useCalm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], calm ? ["0%", "0%"] : ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], calm ? [1, 1] : [1.02, 1.1]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[min(92svh,52rem)] flex-col justify-between overflow-hidden bg-forest text-cream"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={calm ? false : { scale: 1.06, opacity: 0.8 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.4, ease }}
        className="absolute inset-0 -z-20"
        aria-hidden="true"
      >
        <Photo name="aboutLead" alt="" priority sizes="100vw" className="h-full w-full" />
        <LeafSway name="aboutLead" targetRef={ref} />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(13_42_29/0.92)_0%,rgb(13_42_29/0.72)_52%,rgb(13_42_29/0.32)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[linear-gradient(0deg,rgb(13_42_29/0.92)_0%,rgb(13_42_29/0)_100%)]"
      />

      <div className="wrap top flex flex-1 flex-col justify-end pb-10 md:pb-12">
        <motion.p
          initial={calm ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="text-xs font-semibold uppercase tracking-[0.22em] text-sage"
        >
          About Suba Grows
        </motion.p>

        <div className="mt-4 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Lines
              as="h1"
              onLoad
              lines={["Growing Farms", "That Last."]}
              className="d1 !text-[clamp(3rem,2rem+4.8vw,6.25rem)] !leading-[0.94] text-cream"
            />
          </div>
          <motion.div
            initial={calm ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease }}
            className="lg:col-span-4"
          >
            <p className="lead max-w-[34ch] text-cream/90">
              Practical field experience, modern technology, and sustainable farming guidance led by agronomy expertise.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <WhatsAppButton message={messages.consultation()} variant="ivory">
                Book a Consultation
              </WhatsAppButton>
              <a href="#consultant" className="btn btn-line text-cream">
                Meet Subalakshmi
              </a>
            </div>
          </motion.div>
        </div>

        <nav aria-label="On this page" className="mt-10 border-t border-cream/25 pt-5 md:mt-14">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold text-sage">
            {anchors.map(([label, href], i) => (
              <motion.li
                key={href}
                initial={calm ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 + i * 0.08, ease }}
              >
                <a href={href} className="inline-flex items-center gap-2 transition-colors hover:text-cream">
                  <span className="font-display text-cream/70">0{i + 1}</span>
                  {label}
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export default function About() {
  usePageMeta("About Us | Suba Grows", "Suba Grows is an agricultural consultancy and farm development practice led by Subalakshmi, agronomist and agribusiness consultant.");
  const { hash } = useLocation();
  useEffect(() => { if (hash) { const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 350); return () => clearTimeout(t); } }, [hash]);

  return (
    <main id="main">
      <AboutHero />

      <section id="story" className="wrap sec grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-4">
          <Photo
            name="organic"
            reveal
            sizes="(min-width:1024px) 32vw, 100vw"
            className="leaf mb-5 aspect-[4/3] max-w-sm lg:max-w-none"
          />
          <h2 className="d4 text-botanical">Our Story</h2>
        </div>
        <div className="lg:col-span-8">
          <p className="d2 font-display !leading-[1.2] text-forest">
            Suba Grows is an agricultural consultancy and farm development practice.
          </p>
          <p className="lead mt-5 max-w-[60ch] text-charcoal/85">
            We combine practical field experience, modern technologies and sustainable practices to support individuals, farmers, businesses and institutions in building successful farms.
          </p>
        </div>
      </section>

      <section id="vision" className="wrap sec grid gap-y-14 border-t border-forest/15 md:gap-y-20 lg:grid-cols-12">
        <div className="lg:col-span-9">
          <h2 className="d4 text-botanical">Our Vision</h2>
          <Lines as="p" lines={["A greener and more", "resilient farming", "ecosystem."]} className="d1 mt-3 font-display text-forest" />
        </div>
        <div className="grid gap-x-10 gap-y-7 sm:grid-cols-[1fr_1.2fr] sm:items-end lg:col-span-10 lg:col-start-3">
          <Photo name="aboutHands" reveal sizes="(min-width:640px) 40vw, 100vw" className="aspect-[3/2] sm:aspect-[5/4]" />
          <div>
            <h2 className="d4 text-botanical">Our Mission</h2>
            <p className="d2 mt-3 font-display !leading-[1.2] text-forest">To provide end-to-end guidance, training and implementation support for diverse farming systems.</p>
          </div>
        </div>
      </section>

      <section id="consultant" className="relative overflow-x-clip bg-forest py-[clamp(4.5rem,3.5rem+5vw,8rem)] text-cream">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-[32rem] rounded-full bg-botanical/40 blur-3xl"
        />
        <div className="wrap relative">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Left Identity Rail */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-sage">
                Founder &amp; Lead Consultant
              </p>
              <Lines
                lines={[consultant.name]}
                className="d1 mt-4 !text-[clamp(3.1rem,2.2rem+4.6vw,5.5rem)] !leading-[0.94] text-cream"
              />
              <p className="mt-4 font-display text-xl leading-snug text-sage sm:text-2xl">
                {consultant.role}
              </p>

              <p className="mt-6 flex items-center gap-3 text-sm font-medium text-cream/70">
                <span className="h-px w-8 bg-sage/60" aria-hidden="true" />
                Tamil Nadu, India
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <WhatsAppButton message={messages.collaboration()} variant="ivory">
                  Work With Me
                </WhatsAppButton>
                <Link to="/book" className="link text-cream">
                  Book a consultation
                </Link>
              </div>

              <div className="mt-12 border-t border-cream/20 pt-6">
                <p className="max-w-[34ch] font-display text-lg leading-relaxed text-cream/85">
                  &ldquo;Science-backed agronomy paired with practical business strategy.&rdquo;
                </p>
              </div>
            </div>

            {/* Right Editorial Column */}
            <div className="space-y-16 lg:col-span-7">
              {/* Lead Bio Statement */}
              <div className="space-y-6">
                <p className="font-display text-[clamp(1.65rem,1.35rem+1.35vw,2.5rem)] leading-[1.24] text-cream">
                  {consultant.bio[0]}
                </p>
                <p className="lead max-w-[58ch] text-sage/90">
                  {consultant.bio[1]}
                </p>
              </div>

              {/* Education Ledger */}
              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                    Education
                  </h3>
                  <span className="h-px flex-1 bg-cream/20" aria-hidden="true" />
                </div>
                <ul className="border-b border-cream/20">
                  {consultant.education.map((r, i) => (
                    <li
                      key={r.title}
                      className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-cream/20 py-6 sm:grid-cols-[3.5rem_1.1fr_1fr]"
                    >
                      <span className="font-display text-lg text-sage/75">0{i + 1}</span>
                      <p className="font-display text-2xl leading-snug text-cream sm:text-[1.65rem]">
                        {r.title}
                      </p>
                      {r.text && (
                        <p className="col-start-2 text-sm leading-relaxed text-cream/75 sm:col-start-auto sm:text-right sm:text-[0.95rem]">
                          {r.text}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Experience Ledger */}
              <div>
                <div className="mb-5 flex items-center justify-between gap-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-sage">
                    Track Record &amp; Experience
                  </h3>
                  <span className="h-px flex-1 bg-cream/20" aria-hidden="true" />
                </div>
                <ul className="border-b border-cream/20">
                  {consultant.experience.map((r, i) => (
                    <li
                      key={r.title}
                      className="group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-t border-cream/20 px-2 py-5 transition-colors duration-300 hover:bg-cream/[0.04] sm:grid-cols-[3.5rem_1.2fr_1fr] sm:px-3"
                    >
                      <span className="text-xs font-bold tracking-[0.16em] text-sage/70">
                        0{i + 1}
                      </span>
                      <p className="font-display text-xl leading-snug text-cream transition-transform duration-300 ease-grow group-hover:translate-x-1.5 sm:text-2xl">
                        {r.title}
                      </p>
                      <p className="col-start-2 text-sm text-sage/85 sm:col-start-auto sm:text-right">
                        {r.text ?? "Experience"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
