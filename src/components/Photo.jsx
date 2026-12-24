import { useState } from "react";
import { Leaf } from "lucide-react";
import { motion } from "framer-motion";
import photos from "../data/photos.json";

const base = import.meta.env.BASE_URL;
const ease = [0.22, 0.8, 0.24, 1];

/**
 * Responsive photograph from src/data/photos.json.
 * reveal: the picture opens in five vertical rows, like crop rows.
 * cover: the colour of the page behind it, used for those rows.
 */
export default function Photo({ name, sizes = "100vw", className = "", imgClass = "", priority, reveal, cover = "bg-ivory", alt, children }) {
  const [failed, setFailed] = useState(false);
  const photo = photos[name];
  const src = (w) => `${base}images/${name}-${w}.webp`;

  return (
    <div className={`relative overflow-hidden bg-sage ${className}`}>
      {!photo || failed ? (
        <div className="absolute inset-0 grid place-items-center text-botanical" role="img" aria-label={alt ?? photo?.alt ?? ""}>
          <Leaf size={40} strokeWidth={1.25} aria-hidden="true" />
        </div>
      ) : (
        <img
          src={src(photo.widths[Math.min(1, photo.widths.length - 1)])}
          srcSet={photo.widths.map((w) => `${src(w)} ${w}w`).join(", ")}
          sizes={sizes}
          width={photo.w}
          height={photo.h}
          alt={alt ?? photo.alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          onError={() => setFailed(true)}
          style={photo.focus ? { objectPosition: photo.focus } : undefined}
          className={`absolute inset-0 h-full w-full object-cover ${imgClass}`}
        />
      )}
      {reveal && (
        <motion.div className="pointer-events-none absolute inset-0 flex" aria-hidden="true" initial="shut" whileInView="open" viewport={{ once: true, amount: 0.25 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              className={`-mr-px h-full flex-1 origin-top ${cover}`}
              variants={{ shut: { scaleY: 1 }, open: { scaleY: 0, transition: { duration: 0.9, delay: i * 0.08, ease } } }}
            />
          ))}
        </motion.div>
      )}
      {children}
    </div>
  );
}
