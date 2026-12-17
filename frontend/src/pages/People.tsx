"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { X, Search, Users } from "lucide-react";
import { useContent } from "@/lib/useContent";
import { PersonCard } from "@/components/PersonCard";

export function People() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { people, personCategories: sortedCategories } = useContent();

  const filteredPeople = useMemo(() => {
    return people.filter(person => {
      const matchesCategory = selectedCategory === "All" || person.category === selectedCategory;
      const matchesSearch = searchQuery === "" || 
        person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.researchInterests.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch && person.isActive;
    });
  }, [people, selectedCategory, searchQuery]);

  const alumni = people.filter(p => p.isAlumni);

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
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">People</p>
            <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Our Research Team
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Meet the researchers, faculty, students, and alumni who make Smart Lab a vibrant interdisciplinary research community.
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
            {/* Search */}
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-tertiary)]" />
              <input
                type="search"
                placeholder="Search by name, position, or research interest..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent"
                aria-label="Search people"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${selectedCategory === "All" ? "bg-[var(--accent-primary)] text-white" : "bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-primary)] hover:border-[var(--accent-primary)]/50"}`}
                aria-pressed={selectedCategory === "All"}
              >
                All
              </button>
              {sortedCategories.map((cat) => (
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

            {/* Active Filters */}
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
          Showing <strong>{filteredPeople.length}</strong> active members
        </p>
      </div>

      {/* People Grid */}
      <section className="py-8 lg:py-16" aria-labelledby="people-list-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          {filteredPeople.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <Users className="w-16 h-16 mx-auto mb-4 text-[var(--text-tertiary)]/50" />
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-2">No Members Found</h2>
              <p className="text-[var(--text-secondary)]">Try adjusting your filters or search query.</p>
              <button type="button" onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }} className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90"><X className="w-4 h-4" /> Clear All Filters</button>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPeople.map((person, index) => (
                <PersonCard key={person.id} person={person} delay={index * 0.05} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Alumni Section */}
      {selectedCategory === "All" || selectedCategory === "Alumni" ? (
        <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="alumni-title">
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mb-12"
            >
              <h2 id="alumni-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
                Alumni
              </h2>
              <p className="text-[var(--text-secondary)]">Our former lab members who have gone on to successful careers in academia and industry.</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {alumni.map((person, index) => (
                <PersonCard key={person.id} person={person} delay={index * 0.05} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}