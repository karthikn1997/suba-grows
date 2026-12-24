import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import WhatsAppButton from "./WhatsAppButton";
import useCalm from "../hooks/useCalm";
import { messages } from "../utils/whatsapp";

const ease = [0.16, 0.84, 0.3, 1];
const stages = ["Plan", "Design", "Implement", "Train", "Grow"];
const img = (n) => `${import.meta.env.BASE_URL}images/${n}.webp`;

/**
 * Layers, back to front: misty palm grove, headline, paddy field, farmer and bullocks cutout, copy.
 * The headline rises from behind the field like the morning sun, and sets again on scroll.
 * To swap the cutout, replace public/images/plough-cutout.webp with a transparent image of the same proportions (1360 x 620).
 */
export default function Hero() {
  const ref = useRef(null);
  const scene = useRef(null);
  const calm = useCalm();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(p, [0, 1], ["0%", "46%"]);
  const groveY = useTransform(p, [0, 1], ["0%", "16%"]);
  const zoom = useTransform(p, [0, 1], [1, 1.12]);

  const pointer = useMotionValue(0);
  const drift = useSpring(pointer, { stiffness: 45, damping: 18 });
  const groveX = useTransform(drift, (v) => v * 9);
  const titleX = useTransform(drift, (v) => v * 16);
  const sceneX = useTransform(drift, (v) => v * -12);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const onMove = (e) => pointer.set((e.clientX / window.innerWidth) * 2 - 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointer]);

  const rise = (delay) => ({ initial: { y: "105%", opacity: 0 }, animate: { y: "0%", opacity: 1 }, transition: { y: { duration: 1.9, delay, ease }, opacity: { duration: 0.7, delay } } });

  return (
    <section ref={ref} className="hero relative isolate h-[100svh] min-h-[38rem] overflow-hidden bg-[#e6ecd9] text-forest">
      <motion.div style={calm ? undefined : { y: groveY, x: groveX }} className="hero-grove" aria-hidden="true">
        <motion.img src={img("grove-1700")} alt="" width="1700" height="662" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }} />
      </motion.div>

      <motion.h1 style={calm ? undefined : { y: titleY, x: titleX }} className="hero-title" aria-label="Farming That Pays.">
        <motion.span aria-hidden="true" className="hero-l1" {...rise(0.15)}>Farming</motion.span>
        <motion.span aria-hidden="true" className="hero-l2" {...rise(0.32)}><span>That</span><span>Pays.</span></motion.span>
      </motion.h1>

      <motion.div style={calm ? undefined : { x: sceneX, scale: zoom }} className="hero-scene">
        <motion.div ref={scene} className="h-full" initial={{ y: "7%" }} animate={{ y: "0%" }} transition={{ duration: 1.7, ease }}>
          <picture>
            <source media="(max-width: 639px)" srcSet={img("sower-phone")} width="1240" height="1110" />
            <img src={img("sower-2200")} srcSet={`${img("sower-2200")} 2200w, ${img("sower-3400")} 3400w`} sizes="max(240vh, 112vw)" width="3400" height="1110" alt="" fetchPriority="high" />
          </picture>
        </motion.div>
      </motion.div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[64%] bg-[linear-gradient(0deg,rgb(13_42_29/0.94)_0%,rgb(13_42_29/0.8)_46%,rgb(13_42_29/0)_100%)] sm:h-[46%] sm:bg-[linear-gradient(0deg,rgb(13_42_29/0.94)_0%,rgb(13_42_29/0.7)_34%,rgb(13_42_29/0)_100%)]" />
      <motion.img src={img("plough-cutout")} width="1360" height="620" alt="Farmer ploughing with a pair of white bullocks" fetchPriority="high" className="hero-plough"
        style={{ x: sceneX }} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.5, delay: 0.25, ease }} />

      <div className="wrap absolute inset-x-0 bottom-0 text-cream">
        <motion.div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease }}>
          <p className="lead max-w-[36ch] md:max-w-[23rem]">End-to-End Agricultural Consultancy for Sustainable, Profitable &amp; Modern Farming.</p>
          <div className="flex flex-wrap gap-2.5 md:shrink-0 md:flex-nowrap">
            <WhatsAppButton message={messages.consultation()} variant="ivory" className="max-sm:!px-4">Book a Consultation</WhatsAppButton>
            <Link to="/consultancy" className="btn btn-line max-sm:!px-4">Explore Our Services</Link>
          </div>
        </motion.div>
        <ol className="mt-6 flex justify-between border-t border-cream/30 py-4 font-display text-[clamp(0.95rem,1.7vw,1.45rem)] md:mt-8 md:py-5">
          {stages.map((s, i) => <motion.li key={s} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7 + i * 0.16, duration: 0.7, ease }}>{s}</motion.li>)}
        </ol>
      </div>
    </section>
  );
}
