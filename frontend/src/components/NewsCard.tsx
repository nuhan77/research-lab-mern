import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Calendar, ChevronRight, Award, BookOpen, Users, Mic, Zap } from "lucide-react";
import type { NewsItem } from "@/lib/api";
import { ContentImage } from "@/components/ContentImage";

const categoryIcons = {
  Research: Zap,
  Publications: BookOpen,
  Awards: Award,
  Conferences: Mic,
  Events: Users,
  "Student Achievements": Award,
  Collaborations: Users,
} as const;

interface NewsCardProps {
  news: NewsItem;
  delay?: number;
}

/** Shared news card used on the home and news listing pages. */
export function NewsCard({ news, delay = 0 }: NewsCardProps) {
  const Icon = categoryIcons[news.category as keyof typeof categoryIcons] || Zap;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden">
        <ContentImage
          src={news.image}
          alt={news.title}
          zoomOnHover
          imgClassName="absolute inset-0 h-full w-full object-cover"
          fallback={
            <div className="text-center p-4">
              <Icon className="w-12 h-12 mx-auto mb-3 text-[var(--accent-primary)]/50" aria-hidden="true" />
              <p className="text-[var(--text-tertiary)]">News Image</p>
            </div>
          }
        />
        <div className="absolute top-4 right-4">
          <span className="px-2.5 py-1 text-xs font-medium bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full">
            {news.category}
          </span>
        </div>
      </div>

      <div className="p-6 space-y-3 flex flex-col flex-1">
        <time className="text-sm text-[var(--text-tertiary)] flex items-center gap-1.5" dateTime={news.date}>
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          {new Date(news.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </time>

        <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2">
          <Link to={`/news-and-events/${news.slug}`} className="hover:text-[var(--accent-primary)] transition-colors">
            {news.title}
          </Link>
        </h3>



        <div className="pt-2 mt-auto">
          <Link
            to={`/news-and-events/${news.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
          >
            Read More
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
