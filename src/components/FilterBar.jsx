import { useId, useRef } from "react";
import { motion } from "framer-motion";

/** Filter chips with a highlight that slides to the chosen option. */
export default function FilterBar({ options, value, onChange, label, dark = false }) {
  const id = useId();
  const row = useRef(null);
  // Keep the chosen chip in view when the row is swiped on a phone.
  const pick = (e, o) => {
    const r = row.current, c = e.currentTarget;
    r.scrollTo({ left: c.offsetLeft - r.offsetLeft - (r.clientWidth - c.offsetWidth) / 2, behavior: "smooth" });
    onChange(o);
  };
  return (
    <div ref={row} role="group" aria-label={label} className="chips">
      {options.map((o) => {
        const on = o === value;
        return (
          <button key={o} type="button" aria-pressed={on} onClick={(e) => pick(e, o)} className={`chip ${on ? (dark ? "text-forest" : "text-cream") : dark ? "text-sage hover:text-cream" : "text-forest hover:text-leaf"}`}>
            {on && <motion.span layoutId={id} className={`absolute inset-0 ${dark ? "bg-sage" : "bg-forest"}`} style={{ borderRadius: "0 0.9rem 0 0.9rem" }} transition={{ duration: 0.45, ease: [0.22, 0.8, 0.24, 1] }} />}
            <span className="relative">{o}</span>
          </button>
        );
      })}
    </div>
  );
}
