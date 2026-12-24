import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const img = (n) => `${import.meta.env.BASE_URL}images/${n}.webp`;
const ease = [0.22, 0.8, 0.24, 1];

/** Full-screen opening splash that displays the Suba Grows emblem and wordmark before revealing the site. */
export default function SplashScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDuration = reduced ? 400 : 1900;
    const maxDuration = 3400;
    const start = performance.now();

    let loaded = document.readyState === "complete";
    let finished = false;
    let rafId = 0;
    let exitTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      exitTimer = window.setTimeout(() => {
        document.body.style.overflow = "";
        onDone();
      }, reduced ? 100 : 280);
    };

    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener("load", onLoad, { once: true });

    const tick = (now) => {
      if (finished) return;
      const elapsed = now - start;
      const timeRatio = Math.min(elapsed / minDuration, 1);
      // Smoothly fill up to 92% until the page load event completes, then reach 100%.
      const next = loaded ? Math.round(timeRatio * 100) : Math.min(Math.round(timeRatio * 92), 92);
      setProgress((prev) => (next > prev ? next : prev));

      if ((elapsed >= minDuration && loaded) || elapsed >= maxDuration) {
        finish();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      finished = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.removeEventListener("load", onLoad);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading Suba Grows"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-ivory px-6 text-forest"
      initial={{ opacity: 1 }}
      exit={{
        y: "-100%",
        opacity: 0.96,
        transition: { duration: 0.8, ease },
      }}
    >
      {/* Subtle botanical ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgb(220_231_208/0.65)_0%,rgb(247_245_237/0)_58%)]"
      />

      <div className="relative flex flex-col items-center text-center">
        {/* Logo Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.84, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease }}
        >
          <img
            src={img("logo-emblem")}
            width="157"
            height="216"
            alt=""
            fetchPriority="high"
            className="h-24 w-auto drop-shadow-[0_14px_26px_rgb(18_61_43/0.14)] sm:h-28 md:h-32"
          />
        </motion.div>

        {/* Logo Wordmark */}
        <motion.div
          className="mt-5 overflow-hidden"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32, ease }}
        >
          <img
            src={img("logo-wordmark")}
            width="640"
            height="64"
            alt="Suba Grows"
            fetchPriority="high"
            className="h-auto w-[15.5rem] sm:w-[19rem] md:w-[22rem]"
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-forest/75 sm:text-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.58, ease }}
        >
          Agricultural Consultancy &bull; Farm Development &bull; Training
        </motion.p>

        {/* Minimal botanical progress bar */}
        <motion.div
          className="mt-8 flex w-48 flex-col items-center gap-2.5 sm:w-56"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-sage">
            <div
              className="h-full origin-left rounded-full bg-gradient-to-r from-forest via-botanical to-earth transition-transform duration-150 ease-out"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="text-[0.7rem] font-semibold tabular-nums tracking-[0.18em] text-forest/65">
            {progress}%
          </span>
        </motion.div>
      </div>

      {/* Powered by Infovo Technologies */}
      <motion.p
        className="absolute inset-x-0 bottom-7 text-center text-[0.75rem] font-medium tracking-[0.04em] text-forest/65 sm:bottom-9 sm:text-[0.8125rem]"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.65, ease }}
      >
        Powered by{" "}
        <a
          href="https://infovo.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-forest underline-offset-4 transition-colors hover:text-botanical hover:underline"
        >
          Infovo Technologies
        </a>
      </motion.p>
    </motion.div>
  );
}
