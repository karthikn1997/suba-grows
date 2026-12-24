import { Lines } from "../components/Reveal";
import usePageMeta from "../hooks/usePageMeta";
import photos from "../data/photos.json";

export default function Credits() {
  usePageMeta("Photo credits | Suba Grows", "Photographers whose work appears on the Suba Grows website.");
  const seen = new Map(Object.values(photos).filter((p) => p.by).map((p) => [p.url ?? p.by, p]));
  return (
    <main id="main" className="wrap top pb-[clamp(3.75rem,2.5rem+4.4vw,7rem)]">
      <Lines as="h1" onLoad lines={["Photo credits"]} className="d1 text-forest" />
      <p className="lead mt-5 max-w-[52ch]">Photographs are used under the free Unsplash and Pexels licences. Thank you to these photographers.</p>
      <ul className="mt-10 columns-1 gap-10 sm:columns-2 lg:columns-3">
        {[...seen.values()].sort((a, b) => a.by.localeCompare(b.by)).map((p) => <li key={p.url ?? p.by} className="py-1.5">{p.url ? <a className="underline decoration-leaf underline-offset-4 hover:text-botanical" href={p.url} target="_blank" rel="noopener noreferrer">{p.by}, {p.source}</a> : `${p.by}, ${p.source}`}</li>)}
      </ul>
    </main>
  );
}
