import { Link } from "react-router-dom";
import usePageMeta from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("Page not found | Suba Grows", "This page could not be found.");
  return (
    <main id="main" className="wrap flex min-h-[80svh] flex-col items-start justify-center pt-28">
      <h1 className="d1 text-forest">Nothing is planted here.</h1>
      <p className="lead mt-6">The page may have moved, or the link may be wrong.</p>
      <Link to="/" className="btn btn-forest mt-8">Go to the homepage</Link>
    </main>
  );
}
