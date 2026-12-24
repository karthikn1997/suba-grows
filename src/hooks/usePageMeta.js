import { useEffect } from "react";

export const SITE_URL = "https://suba-grows.vercel.app";
const DEFAULT_IMAGE = `${SITE_URL}/images/og-preview.jpg`;

/**
 * Sets document title, meta description, Open Graph, Twitter Card,
 * canonical URL, and optional route-specific JSON-LD structured data.
 */
export default function usePageMeta(title, description, options = {}) {
  const { type = "website", image, schema } = options;
  const schemaJson = schema ? JSON.stringify(schema) : "";

  useEffect(() => {
    document.title = title;
    const setMeta = (selector, value) => {
      if (value !== undefined) document.querySelector(selector)?.setAttribute("content", value);
    };
    const url = `${SITE_URL}${window.location.pathname}`;
    const ogImage = image || DEFAULT_IMAGE;

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:type"]', type);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:image"]', ogImage);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', ogImage);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);

    const id = "page-schema";
    const existing = document.getElementById(id);
    if (schemaJson) {
      const script = existing || document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      script.textContent = schemaJson;
      if (!existing) document.head.appendChild(script);
    } else if (existing) {
      existing.remove();
    }

    return () => {
      const el = document.getElementById(id);
      if (el && el.textContent === schemaJson) el.remove();
    };
  }, [title, description, type, image, schemaJson]);
}
