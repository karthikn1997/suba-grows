import { Link, useParams } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import Photo from "../components/Photo";
import WhatsAppButton from "../components/WhatsAppButton";
import { Lines } from "../components/Reveal";
import usePageMeta, { SITE_URL } from "../hooks/usePageMeta";
import NotFound from "./NotFound";
import { articles } from "../data/articles";
import { services } from "../data/services";
import { messages } from "../utils/whatsapp";

export default function Article() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  const { scrollYProgress } = useScroll();
  const articleImg = a ? `${SITE_URL}/images/${a.image}-1280.webp` : undefined;
  usePageMeta(
    a ? `${a.title} | Suba Grows Blog` : "Page not found | Suba Grows",
    a ? a.summary ?? `${a.category}: ${a.title}. Practical agricultural guidance from Suba Grows.` : "This article could not be found.",
    a
      ? {
          type: "article",
          image: articleImg,
          schema: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                headline: a.title,
                description: a.summary ?? `${a.category}: ${a.title}`,
                image: articleImg,
                articleSection: a.category,
                inLanguage: "en-IN",
                url: `${SITE_URL}/blog/${a.slug}`,
                mainEntityOfPage: `${SITE_URL}/blog/${a.slug}`,
                author: { "@type": "Person", name: "Subalakshmi" },
                publisher: { "@id": `${SITE_URL}/#organization` },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                  { "@type": "ListItem", position: 2, name: "Blog & Articles", item: `${SITE_URL}/blog` },
                  { "@type": "ListItem", position: 3, name: a.title, item: `${SITE_URL}/blog/${a.slug}` },
                ],
              },
            ],
          },
        }
      : undefined
  );
  if (!a) return <NotFound />;
  const service = services.find((s) => s.slug === a.service);
  const related = [...articles.filter((x) => x !== a && x.service === a.service), ...articles.filter((x) => x !== a && x.service !== a.service)].slice(0, 3);
  const steps = a.outline.length === 7;

  return (
    <main id="main">
      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-leaf" />
      <article>
        <header className="wrap top text-center">
          <Link to="/blog" className="link text-forest">Blog &amp; Articles</Link>
          <p className="mt-7 font-semibold text-botanical">{a.category}</p>
          <Lines as="h1" onLoad lines={[a.title]} className="d1 mx-auto mt-2 max-w-[22ch] !text-[clamp(2rem,1.55rem+2.1vw,3.5rem)] !leading-[1.08] text-forest" />
          {a.summary && <p className="lead mx-auto mt-4 max-w-[52ch]">{a.summary}</p>}
        </header>
        <div className="wrap mt-8 md:mt-10"><Photo name={a.image} priority reveal className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]" /></div>
        <div className="mx-auto sec-sm max-w-[46rem] px-5">
          {a.body.map((p) => <p key={p} className="lead mb-6">{p}</p>)}
          {a.outline.length > 0 && a.body.length === 0 && (
            <section>
              <h2 className="d3 text-forest">{steps ? "The seven steps" : "What this article compares and covers"}</h2>
              <ol className="mt-6">
                {a.outline.map((o, i) => <li key={o} className="flex items-baseline gap-4 border-t border-forest/25 py-4 d3 font-display text-forest last:border-b">{steps && <span className="w-6 text-botanical">{i + 1}</span>}{o}</li>)}
              </ol>
            </section>
          )}
          {a.body.length === 0 && (
            <div className={a.outline.length ? "mt-12" : ""}>
              <p className="lead">The full article is being prepared. If you need an answer for your farm now, ask us directly.</p>
              <WhatsAppButton message={messages.article(a.title)} className="mt-6">Ask about this topic</WhatsAppButton>
            </div>
          )}
        </div>
      </article>
      <section className="bg-sage">
        <div className="wrap grid gap-x-10 sec-sm gap-y-6 md:grid-cols-12">
          <div className="md:col-span-6"><h2 className="d3 text-forest">{service.name}</h2><p className="mt-3 max-w-[48ch]">{service.description}</p><Link to={`/consultancy#${service.slug}`} className="link mt-5 inline-block text-forest">See this service</Link></div>
          <ul className="md:col-span-6 lg:col-span-5 lg:col-start-8">{service.points.map((p) => <li key={p} className="border-t border-forest/25 py-3 font-semibold">{p}</li>)}</ul>
        </div>
      </section>
      <section className="wrap sec-sm">
        <h2 className="d2 text-forest">Related articles</h2>
        <ul className="mt-7 grid gap-x-6 gap-y-9 md:grid-cols-[1.5fr_1fr_1fr]">
          {related.map((r) => (
            <li key={r.slug}><Link to={`/blog/${r.slug}`} className="group block"><Photo name={r.image} reveal sizes="(min-width:768px) 40vw, 100vw" className="zoom aspect-[3/2] md:aspect-auto md:h-56 lg:h-72" /><p className="mt-4 font-semibold text-botanical">{r.category}</p><h3 className="d4 mt-1 text-forest">{r.title}</h3></Link></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
