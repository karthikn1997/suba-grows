import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import PageTransition from "./components/PageTransition";
import SplashScreen from "./components/SplashScreen";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Consultancy = lazy(() => import("./pages/Consultancy"));
const Booking = lazy(() => import("./pages/Booking"));
const ConsultationForm = lazy(() => import("./pages/ConsultationForm"));
const Workshops = lazy(() => import("./pages/Workshops"));
const WorkshopDetail = lazy(() => import("./pages/WorkshopDetail"));
const CropGuides = lazy(() => import("./pages/CropGuides"));
const CropDetail = lazy(() => import("./pages/CropDetail"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const Blog = lazy(() => import("./pages/Blog"));
const Article = lazy(() => import("./pages/Article"));
const Info = lazy(() => import("./pages/Info"));
const Credits = lazy(() => import("./pages/Credits"));
const NotFound = lazy(() => import("./pages/NotFound"));

const scrollTop = () => window.scrollTo({ top: 0, behavior: "instant" });

export default function App() {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashDone = useCallback(() => setShowSplash(false), []);

  // Browsers restore the old scroll position on reload; page changes here always start at the top.
  useEffect(() => { window.history.scrollRestoration = "manual"; }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showSplash && <SplashScreen key="splash" onDone={handleSplashDone} />}
      </AnimatePresence>
      <a href="#main" className="btn btn-forest fixed left-4 top-3 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={scrollTop}>
        <PageTransition key={location.pathname}>
          <Suspense fallback={<div className="min-h-screen" role="status" aria-label="Loading page" />}>
            <Routes location={location}>
              <Route path="/" element={<Home ready={!showSplash} />} />
              <Route path="/about" element={<About />} />
              <Route path="/consultancy" element={<Consultancy />} />
              <Route path="/book" element={<Booking />} />
              <Route path="/contact" element={<ConsultationForm />} />
              <Route path="/workshops" element={<Workshops />} />
              <Route path="/workshops/:slug" element={<WorkshopDetail />} />
              <Route path="/crop-guides" element={<CropGuides />} />
              <Route path="/crop-guides/:slug" element={<CropDetail />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<Article />} />
              <Route path="/faqs" element={<Info page="faqs" />} />
              <Route path="/privacy" element={<Info page="privacy" />} />
              <Route path="/terms" element={<Info page="terms" />} />
              <Route path="/refund-policy" element={<Info page="refund" />} />
              <Route path="/photo-credits" element={<Credits />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
        </PageTransition>
      </AnimatePresence>
      <FloatingWhatsApp />
    </MotionConfig>
  );
}
