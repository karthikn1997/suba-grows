import { Link, useParams } from "react-router-dom";
import Photo from "../components/Photo";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import usePageMeta, { SITE_URL } from "../hooks/usePageMeta";
import NotFound from "./NotFound";
import { crops } from "../data/crops";
import { messages } from "../utils/whatsapp";

export default function CropDetail() {
  const { slug } = useParams();
  const i = crops.findIndex((c) => c.slug === slug);
  const crop = crops[i];
  const cropImg = crop ? `${SITE_URL}/images/${crop.slug}-640.webp` : undefined;
  usePageMeta(
    crop ? `${crop.name} Crop Guide | Suba Grows` : "Page not found | Suba Grows",
    crop ? `${crop.name}: ${crop.guide} from Suba Grows.` : "",
    crop
      ? {
          type: "article",
          image: cropImg,
          schema: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                headline: `${crop.name} — ${crop.guide}`,
                description: `${crop.name}: ${crop.guide} (${crop.category}) from Suba Grows.`,
                image: cropImg,
                articleSection: crop.category,
                inLanguage: "en-IN",
                url: `${SITE_URL}/crop-guides/${crop.slug}`,
                publisher: { "@id": `${SITE_URL}/#organization` },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: "Crop Guides", item: `${SITE_URL}/crop-guides` },
                  { "@type": "ListItem", position: 3, name: crop.name, item: `${SITE_URL}/crop-guides/${crop.slug}` },
                ],
              },
            ],
          },
        }
      : undefined
  );
  if (!crop) return <NotFound />;
  const prev = crops[(i - 1 + crops.length) % crops.length];
  const next = crops[(i + 1) % crops.length];

  return (
    <main id="main" className="bg-cream">
      <article className="wrap top">
        <Link to="/crop-guides" className="link text-forest">All crop guides</Link>
        <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-12 lg:gap-x-12">
          <div className="md:col-span-7">
            <Photo name={crop.slug} priority reveal cover="bg-cream" sizes="(min-width:1024px) 56vw, 100vw" className="leaf aspect-[5/4]" />
            <Lines as="h1" onLoad lines={[crop.name]} className="d1 mt-6 text-forest" />
          </div>
          <div className="md:col-span-5 lg:col-span-4 lg:col-start-9 lg:self-center">
            <dl>
              <div className="border-t border-forest/30 py-4"><dt className="font-semibold">Guide</dt><dd className="d3 mt-0.5 font-display text-forest">{crop.guide}</dd></div>
              <div className="border-y border-forest/30 py-4"><dt className="font-semibold">Category</dt><dd className="d3 mt-0.5 font-display text-forest">{crop.category}</dd></div>
            </dl>
            {crop.sections.length > 0
              ? crop.sections.map((s) => <section key={s.heading} className="mt-8"><h2 className="d3 text-forest">{s.heading}</h2><p className="mt-2">{s.text}</p></section>)
              : <p className="mt-7">The overview for this crop is being prepared. Ask on WhatsApp for the full SOP workbook.</p>}
            <WhatsAppButton message={messages.crop(crop.name)} className="mt-6">Request the workbook</WhatsAppButton>
          </div>
        </div>
      </article>
      <nav aria-label="More crop guides" className="mt-[clamp(3.5rem,2.5rem+3.4vw,6rem)] grid grid-cols-2 border-t border-forest/25">
        {[["Previous", prev], ["Next", next]].map(([label, c], n) => (
          <Link key={label} to={`/crop-guides/${c.slug}`} className={`group px-[clamp(1.25rem,4.5vw,4.5rem)] py-7 transition-colors duration-500 hover:bg-sage md:py-10 ${n ? "border-l border-forest/25 text-right" : ""}`}>
            <span className="font-semibold">{label}</span><span className="mt-1 block font-display d3 text-forest">{c.name}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
