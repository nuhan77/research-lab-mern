import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { motion } from "motion/react";
import { SmartLabLoader } from "@/utils/SmartLabLoader";
import { useContent } from "@/lib/useContent";

/** Pages that render immediately, without the centered loading screen. */
const LOADING_EXEMPT_PATHS = ["/", "/about"];

export function Layout() {
  const { loading } = useContent();
  const location = useLocation();

  const isExempt = LOADING_EXEMPT_PATHS.includes(location.pathname);

  // While the initial data load is in flight, gated pages show only the
  // centered loader on an empty page — nothing else renders until it
  // finishes.
  if (loading && !isExempt) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
        <SmartLabLoader width="min(28vw, 180px)" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 md:pt-20" id="main-content" role="main">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="w-full"
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

function BackToTop() {
  return (
    <button
      type="button"
      className="fixed bottom-6 right-6 z-40 p-3 bg-[var(--accent-primary)] text-white rounded-full shadow-lg opacity-0 pointer-events-none transition-all duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
      aria-label="Scroll to top"
      data-show="false"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
      </svg>
    </button>
  );
}