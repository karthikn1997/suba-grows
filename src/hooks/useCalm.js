import { useEffect, useState } from "react";

const query = "(max-width: 767px), (prefers-reduced-motion: reduce)";

/** True on phones and for visitors who prefer less motion: scroll-linked movement is switched off there. */
export default function useCalm() {
  const [calm, setCalm] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setCalm(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return calm;
}
