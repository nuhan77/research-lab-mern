import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { ResearchIcon, type ResearchIconName } from "@/assets/svg/research-icons";
import type { ResearchArea } from "@/lib/api";

interface ResearchAreaCardProps {
  area: ResearchArea;
  /** Stagger delay for the entrance animation, in seconds. */
  delay?: number;
}

/** Shared research area card used on the home and research listing pages. */
export function ResearchAreaCard({ area, delay = 0 }: ResearchAreaCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 md:p-8 hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="mb-6">
        <ResearchIcon
          name={area.svg as ResearchIconName}
          size={80}
          animated={true}
          className="text-[var(--accent-primary)] group-hover:scale-105 transition-transform duration-300"
          aria-hidden="true"
        />
      </div>

      <h3 className="font-serif text-xl md:text-2xl font-medium text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent-primary)] transition-colors">
        <Link
          to={`/research/${area.id}`}
          className="hover:text-[var(--accent-primary)] transition-colors"
        >
          {area.name}
        </Link>
      </h3>

      <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
        {area.shortDescription}
      </p>

      <Link
        to={`/research/${area.id}`}
        className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors group"
      >
        Explore Research Area
        <ChevronRight
          className="w-4 h-4 group-hover:translate-x-1 transition-transform"
          aria-hidden="true"
        />
      </Link>
    </motion.article>
  );
}
