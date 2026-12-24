import { Link, useParams } from "react-router-dom";
import Photo from "../components/Photo";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import usePageMeta, { SITE_URL } from "../hooks/usePageMeta";
import NotFound from "./NotFound";
import { workshops } from "../data/workshops";
import { services } from "../data/services";
import { messages } from "../utils/whatsapp";

export default function WorkshopDetail() {
  const { slug } = useParams();
  const i = workshops.findIndex((w) => w.slug === slug);
  const w = workshops[i];
  const wsImg = w ? `${SITE_URL}/images/${w.image}-1280.webp` : undefined;
  usePageMeta(
    w ? `${w.name} | Suba Grows Workshops` : "Page not found | Suba Grows",
    w ? `${w.name}: ${w.duration}, ${w.mode}. ${w.summary ?? "Book your place on WhatsApp."}` : "",
    w
      ? {
          image: wsImg,
          schema: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Course",
                name: w.name,
                description: w.summary ?? `${w.name} practical farming workshop (${w.duration}, ${w.mode}).`,
                image: wsImg,
                provider: { "@id": `${SITE_URL}/#organization` },
                hasCourseInstance: { "@type": "CourseInstance", courseMode: w.mode },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: "Workshops & Classes", item: `${SITE_URL}/workshops` },
                  { "@type": "ListItem", position: 3, name: w.name, item: `${SITE_URL}/workshops/${w.slug}` },
                ],
              },
            ],
          },
        }
      : undefined
  );
  if (!w) return <NotFound />;
  const service = services.find((s) => s.slug === w.service);
  const next = workshops[(i + 1) % workshops.length];

  return (
    <main id="main">
      <div className="grid md:grid-cols-[0.8fr_1fr] lg:min-h-screen lg:grid-cols-2">
        <Photo name={w.image} priority reveal sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[5/4] md:sticky md:top-0 md:aspect-auto md:h-svh" />
        <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,6rem)] py-10 md:pb-16 md:pt-28 lg:pt-32">
          <Link to="/workshops" className="link self-start text-forest">All workshops</Link>
          <Lines as="h1" onLoad lines={[w.name]} className="d1 mt-6 !text-[clamp(2.125rem,1.6rem+2vw,3.5rem)] text-forest" />
          {w.summary && <p className="lead mt-4">{w.summary}</p>}
          <dl className="mt-7">
            {[["Duration", w.duration], ["Mode", w.mode], ["Fee", w.fee ?? "Shared on WhatsApp"], ...(w.note ? [["Students", w.note]] : [])].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7rem_1fr] border-t border-forest/25 py-3.5"><dt className="font-semibold">{k}</dt><dd className="d4 font-display text-forest">{v}</dd></div>
            ))}
          </dl>
          <WhatsAppButton message={messages.workshop(w)} className="mt-4 self-start">Book Now</WhatsAppButton>
          <div className="mt-10 bg-sage p-6 md:p-8">
            <h2 className="d3 text-forest">Related consultancy</h2>
            <p className="mt-2 font-semibold">{service.name}</p>
            <p className="mt-1">{service.description}</p>
            <Link to={`/consultancy#${service.slug}`} className="link mt-4 inline-block text-forest">See this service</Link>
          </div>
        </div>
      </div>
      <Link to={`/workshops/${next.slug}`} className="group relative block bg-botanical text-cream">
        <span className="wrap flex flex-wrap items-baseline justify-between gap-2 py-9 md:py-12"><span className="font-semibold text-sage">Next programme</span><span className="d3 font-display transition-transform duration-500 ease-grow group-hover:-translate-x-3">{next.name}</span></span>
      </Link>
    </main>
  );
}
