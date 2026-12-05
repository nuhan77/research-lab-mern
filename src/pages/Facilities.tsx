
"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  X,
  Search,
  Zap,
  Cpu,
  Radio,
  Bot,
  Monitor,
  Box,
  MapPin,
} from "lucide-react";
import { facilities, facilityCategories } from "@/data/facilities";

const categoryIcons = {
  "Robotics Equipment": Bot,
  "Embedded Development Platforms": Cpu,
  "Electronic Instruments": Zap,
  "Oscilloscopes and Measurement Tools": Radio,
  "Simulation and Computing Facilities": Monitor,
  "Experimental Setups": Box,
} as const;

export function Facilities() {
  const [selectedCategory, setSelectedCategory] = useState(facilityCategories[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFacilities = useMemo(() => {
    return facilities.filter((fac) => {
      const matchesCategory =
        selectedCategory === "All" || fac.category === selectedCategory;

      const matchesSearch =
        searchQuery === "" ||
        fac.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fac.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        fac.equipment.some((e) =>
          e.toLowerCase().includes(searchQuery.toLowerCase())
        );

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const hasActiveFilters = selectedCategory !== "All" || searchQuery !== "";

  return (
    <>
      {/* Page Header */}
      <section
        className="py-16 lg:py-24 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
        aria-labelledby="page-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">
              Facilities
            </p>
            <h1
              id="page-title"
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
            >
              Laboratory Facilities & Equipment
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Explore our state-of-the-art research facilities, cutting-edge
              equipment, and experimental testbeds that enable groundbreaking
              research across all our research areas.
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
            transition={{
              duration: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="space-y-6"
          >
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-tertiary)]" />
              <input
                type="search"
                placeholder="Search facilities by name, description, or equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent"
                aria-label="Search facilities"
              />
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Category filter"
            >
              {facilityCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                    selectedCategory === cat
                      ? "bg-[var(--accent-primary)] text-white"
                      : "bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-primary)] hover:border-[var(--accent-primary)]/50"
                  }`}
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
                <span className="text-sm text-[var(--text-tertiary)]">
                  Active filters:
                </span>

                {selectedCategory !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    {selectedCategory}
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("All")}
                      className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}

                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    Search: "{searchQuery}"
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)]"
                >
                  Clear all
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Results Count */}
      <div className="px-4 md:px-8 pb-4">
        <p
          className="text-sm text-[var(--text-tertiary)]"
          aria-live="polite"
        >
          Showing <strong>{filteredFacilities.length}</strong> of{" "}
          <strong>{facilities.length}</strong> facilities
        </p>
      </div>

      {/* Facilities Grid */}
      <section
        className="py-8 lg:py-16"
        aria-labelledby="facilities-list-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          {filteredFacilities.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Box className="w-16 h-16 mx-auto mb-4 text-[var(--text-tertiary)]/50" />
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-2">
                No Facilities Found
              </h2>
              <p className="text-[var(--text-secondary)]">
                Try adjusting your filters or search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90"
              >
                <X className="w-4 h-4" />
                Clear All Filters
              </button>
            </motion.div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFacilities.map((facility, index) => (
                <motion.article
                  key={facility.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {(() => {
                        const Icon =
                          categoryIcons[
                            facility.category as keyof typeof categoryIcons
                          ] || Box;

                        return (
                          <Icon className="w-12 h-12 text-[var(--accent-primary)]/50" />
                        );
                      })()}
                    </div>

                    {facility.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-2.5 py-1 text-xs font-medium bg-[var(--accent-primary)] text-white rounded-full">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                      <span className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full">
                        {facility.category}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {facility.name}
                    </h3>

                    <p className="text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                      {facility.shortDescription}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-[var(--text-tertiary)] pt-2 border-t border-[var(--border-primary)]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {facility.location}
                      </span>

                      <Link
                        to={`/facilities/${facility.id}`}
                        className="text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 font-medium flex items-center gap-1"
                      >
                        View Details
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
