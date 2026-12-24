# Suba Grows website

Static React site: React 19, Vite, Tailwind CSS 4, Framer Motion, React Router, Lucide. No backend.

    npm install
    npm run dev       # local development
    npm run build     # production files in dist/
    npm run preview   # check the production build

Requires Node 20.19 or newer.

## Before launch

1. `src/config/contact.js`: replace `WHATSAPP_NUMBER`, then fill in email, phone and social links.
2. `src/data/site.js`: add the consultant's portrait, the client's real figures, and the testimonial videos and names. Values left as `null` stay hidden or show as "coming soon".
3. `src/data/workshops.js`: add fees (`fee`).
4. `src/data/articles.js` (`body`) and `src/data/crops.js` (`sections`): add article and crop guide text.
5. `src/data/info.js`: have the client review the FAQs, privacy, terms and refund wording.
6. `src/pages/ConsultationForm.jsx`: confirm the Project Scale options. Only "Below 1 acre" came from the PDF.

## Deploy

Netlify and Vercel both work without extra setup. Page refreshes are handled by `public/_redirects` and `vercel.json`.

## Photos

Files are in `public/images` as `name-width.webp`; alt text, sizes and credits are in `src/data/photos.json`.
To replace one, save it at the listed widths under the same name, or edit its entry.
Photographs come from Unsplash and Pexels. `melon` is enlarged from the client's PDF.
`thai-basil` and `amaranthus` are drawn plates, to be replaced with photographs when available.
