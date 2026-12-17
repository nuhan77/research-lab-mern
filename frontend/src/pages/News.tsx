"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { X, Search, Zap, ArrowRight } from "lucide-react";
import { useContent } from "@/lib/useContent";
import { galleryData } from "@/data/gallery";
import { NewsCard } from "@/components/NewsCard";

const GALLERY_PREVIEW_COUNT = 6;

export function News() {
  const { news, newsCategories } = useContent();
  const [selectedCategory, setSelectedCategory] = useState<string>(newsCategories[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNews = useMemo(() => {
    return news.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [news, selectedCategory, searchQuery]);

  const hasActiveFilters = selectedCategory !== "All" || searchQuery !== "";

  return (
    <>
      {/* Page Header */}
      <section className="py-16 lg:py-24 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]" aria-labelledby="page-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">News & Events</p>
            <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Latest Announcements
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Stay updated with our latest research breakthroughs, awards, conferences, and laboratory activities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 lg:py-12" aria-labelledby="filters-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-6"
          >
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-tertiary)]" />
              <input
                type="search"
                placeholder="Search news by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent"
                aria-label="Search news"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
              {newsCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${selectedCategory === cat ? "bg-[var(--accent-primary)] text-white" : "bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-primary)] hover:border-[var(--accent-primary)]/50"}`}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="text-sm text-[var(--text-tertiary)]">Active filters:</span>
                {selectedCategory !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    {selectedCategory}
                    <button type="button" onClick={() => setSelectedCategory("All")} className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    Search: "{searchQuery}"
                    <button type="button" onClick={() => setSearchQuery("")} className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
                <button type="button" onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }} className="text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)]">Clear all</button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Results Count */}
      <div className="px-4 md:px-8 pb-4">
        <p className="text-sm text-[var(--text-tertiary)]" aria-live="polite">
          Showing <strong>{filteredNews.length}</strong> of <strong>{news.length}</strong> news items
        </p>
      </div>

      {/* News Grid */}
      <section className="py-8 lg:py-16" aria-labelledby="news-list-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          {filteredNews.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <Zap className="w-16 h-16 mx-auto mb-4 text-[var(--text-tertiary)]/50" />
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-2">No News Found</h2>
              <p className="text-[var(--text-secondary)]">Try adjusting your filters or search query.</p>
              <button type="button" onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }} className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90"><X className="w-4 h-4" /> Clear All Filters</button>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((item, index) => (
                <NewsCard key={item.id} news={item} delay={index * 0.05} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section
        className="py-16 lg:py-24 bg-[var(--bg-secondary)] border-t border-[var(--border-primary)]"
        aria-labelledby="gallery-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
          >
            <div>
              <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">
                Gallery
              </p>
              <h2
                id="gallery-title"
                className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight"
              >
                Lab in Action
              </h2>
              <p className="text-[var(--text-secondary)] mt-3 max-w-xl">
                A look inside our workshops, deployments, and the everyday life of the
                Smart Lab.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-secondary)] shrink-0"
            >
              See More
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {galleryData.slice(0, GALLERY_PREVIEW_COUNT).map((item, index) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative overflow-hidden rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-primary)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt ?? item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 md:p-4 text-white text-xs md:text-sm leading-snug">
                  {item.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}