import { Plus } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import usePageMeta, { SITE_URL } from "../hooks/usePageMeta";
import { info } from "../data/info";
import { messages } from "../utils/whatsapp";

export default function Info({ page }) {
  const { title, description, items } = info[page];
  usePageMeta(
    `${title} | Suba Grows`,
    description,
    page === "faqs"
      ? {
          schema: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FAQPage",
                mainEntity: items.map(([q, a]) => ({
                  "@type": "Question",
                  name: q,
                  acceptedAnswer: { "@type": "Answer", text: a },
                })),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}/faqs` },
                ],
              },
            ],
          },
        }
      : undefined
  );
  return (
    <main id="main" className="wrap top grid content-start gap-x-12 gap-y-7 pb-[clamp(3.75rem,2.5rem+4.4vw,7rem)] lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Lines as="h1" onLoad lines={[title]} className="d1 text-forest" />
        <WhatsAppButton message={messages.general()} variant="link" className="mt-5 text-forest">Ask on WhatsApp</WhatsAppButton>
      </div>
      <div className="lg:col-span-7 lg:col-start-6">
        {items.map(([q, a]) => page === "faqs" ? (
          <details key={q} className="group border-t border-forest/25 last:border-b">
            <summary className="flex list-none items-center justify-between gap-6 d4 py-5 font-display text-forest [&::-webkit-details-marker]:hidden">{q}<Plus size={24} aria-hidden="true" className="shrink-0 transition-transform duration-500 ease-grow group-open:rotate-45" /></summary>
            <p className="max-w-[60ch] pb-6">{a}</p>
          </details>
        ) : (
          <section key={q} className="border-t border-forest/25 py-6"><h2 className="d3 text-forest">{q}</h2><p className="mt-2 max-w-[60ch]">{a}</p></section>
        ))}
      </div>
    </main>
  );
}
