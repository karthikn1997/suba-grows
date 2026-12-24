import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import WhatsAppButton from "./WhatsAppButton";
import { messages } from "../utils/whatsapp";

const nav = [
  ["Home", "/"], ["About", "/about"], ["Consultancy", "/consultancy"], ["Workshops", "/workshops"],
  ["Crop Guides", "/crop-guides"], ["Blog", "/blog"], ["Contact", "/contact"],
];
const ease = [0.22, 0.8, 0.24, 1];
/** Pages that open on a dark picture or forest panel, so the header starts transparent with light text. */
const darkTop = ["/about", "/consultancy", "/workshops", "/testimonials"];

export default function Header() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1180px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); wide.removeEventListener("change", onWide); };
  }, [open]);

  const airy = pathname === "/" && !scrolled && !open; // homepage hero: transparent with dark text
  const clear = darkTop.includes(pathname) && !scrolled && !open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${clear ? "text-cream" : airy ? "text-forest" : open ? "bg-forest text-cream" : "bg-ivory/95 text-forest shadow-[0_1px_0_rgb(18_61_43/0.12)] backdrop-blur-md"}`}>
      <div className={`wrap flex items-center justify-between gap-3 transition-[height] sm:gap-6 duration-500 ease-grow ${scrolled ? "h-[4.25rem]" : "h-[4.75rem] lg:h-[5.25rem]"}`}>
        <Logo onClick={() => setOpen(false)} onDark={clear || open} />
        <nav aria-label="Main" className="hidden min-[1180px]:block">
          <ul className="flex items-center gap-1">
            {nav.map(([label, to]) => (
              <li key={to}>
                <NavLink to={to} end={to === "/"} className="group relative block px-2.5 py-3 text-[0.9rem] font-semibold min-[1280px]:px-3">
                  {({ isActive }) => (
                    <>
                      {label}
                      {isActive
                        ? <motion.span layoutId="nav-line" className="absolute inset-x-3 bottom-2 h-[2px] bg-leaf" transition={{ duration: 0.5, ease }} />
                        : <span className="absolute inset-x-3 bottom-2 h-[2px] origin-left scale-x-0 bg-current transition-transform duration-400 ease-grow group-hover:scale-x-100" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <WhatsAppButton message={messages.consultation()} variant={clear || open ? "ivory" : "forest"} icon={false} label="Book a Consultation" className="!min-h-[2.75rem] whitespace-nowrap !px-4 !py-2 !text-[0.875rem] sm:!px-5"><span>Book<span className="hidden min-[460px]:inline"> a Consultation</span></span></WhatsAppButton>
          <button ref={toggle} type="button" className="-mr-2 grid size-12 place-items-center min-[1180px]:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-forest min-[1180px]:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.5, ease }}>
            <div className="wrap flex min-h-full flex-col justify-between gap-8 pb-8 pt-4">
              <ul>
                {nav.map(([label, to], i) => (
                  <motion.li key={to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.04, duration: 0.5, ease }} className="border-b border-cream/15">
                    <NavLink to={to} end={to === "/"} onClick={() => setOpen(false)} className={({ isActive }) => `block py-3 font-display text-[1.625rem] leading-tight ${isActive ? "text-cream underline decoration-leaf decoration-2 underline-offset-8" : "text-sage"}`}>{label}</NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className="grid gap-3 sm:grid-cols-2">
                <WhatsAppButton message={messages.consultation()} variant="ivory">Book a Consultation</WhatsAppButton>
                <Link to="/book" className="btn btn-line" onClick={() => setOpen(false)}>See consultation plans</Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
