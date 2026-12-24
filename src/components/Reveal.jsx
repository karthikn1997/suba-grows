import { motion } from "framer-motion";

const ease = [0.22, 0.8, 0.24, 1];

/** Headline that rises line by line. Pass an array of lines. */
export function Lines({ as = "h2", lines, className = "", delay = 0, onLoad = false }) {
  const Tag = motion[as];
  const trigger = onLoad ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.4 } };
  return (
    <Tag className={className} initial="hide" {...trigger}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, i) => (
        <span key={i} aria-hidden="true" className="-mb-[0.16em] block overflow-y-clip pb-[0.2em]">
          <motion.span className="block" variants={{ hide: { y: "115%" }, show: { y: 0, transition: { duration: 0.95, delay: delay + i * 0.1, ease } } }}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Parent for a list whose items arrive one after another. */
export function Stagger({ as = "div", className, children, gap = 0.08, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial="hide" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={{ show: { transition: { staggerChildren: gap } } }} {...rest}>
      {children}
    </Tag>
  );
}
export function Item({ as = "div", className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={{ hide: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }} {...rest}>
      {children}
    </Tag>
  );
}
