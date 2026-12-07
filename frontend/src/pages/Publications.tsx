"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import {Link} from "react-router-dom";
import { X, Search, BookOpen, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { publications, publicationTypes, publicationYears } from "@/data/publications";

const allAuthors = [...new Set(publications.flatMap(p => p.authors))].sort();

export function Publications() {
  const [selectedYear, setSelectedYear] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [selectedAuthor, setSelectedAuthor] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"year" | "title" | "type">("year");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [showFilters, setShowFilters] = useState(false);

  const filteredPublications = useMemo(() => {
    let result = publications.filter(pub => {
      const matchesYear = selectedYear === "All" || pub.year.toString() === selectedYear;
      const matchesType = selectedType === "All" || pub.type === selectedType;
      const matchesAuthor = selectedAuthor === "All" || pub.authors.includes(selectedAuthor);
      const matchesSearch = searchQuery === "" || 
        pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.authors.some(a => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
        pub.journal.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pub.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesYear && matchesType && matchesAuthor && matchesSearch;
    });

    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === "year") comparison = a.year - b.year;
      else if (sortBy === "title") comparison = a.title.localeCompare(b.title);
      else if (sortBy === "type") comparison = a.type.localeCompare(b.type);
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [selectedYear, selectedType, selectedAuthor, searchQuery, sortBy, sortOrder]);

  const hasActiveFilters = selectedYear !== "All" || selectedType !== "All" || selectedAuthor !== "All" || searchQuery !== "";

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === "asc" ? "desc" : "asc");
  };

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
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">Publications</p>
            <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Publication Library
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Browse our collection of journal articles, conference papers, book chapters, and patents. 
              Filter by year, type, author, or search across all fields.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search */}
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
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-tertiary)]" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search publications by title, author, journal, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200"
                aria-label="Search publications"
              />
            </div>

            {/* Filter Dropdowns */}
            <div className="flex flex-wrap gap-3" role="group" aria-label="Publication filters">
              <div className="relative" role="group" aria-label="Year filter">
                <button
                  type="button"
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 transition-all duration-200"
                  onClick={() => setShowFilters(!showFilters)}
                  aria-haspopup="listbox"
                  aria-expanded={showFilters}
                >
                  <span>{selectedYear === "All" ? "All Years" : selectedYear}</span>
                  {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {showFilters && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl shadow-lg py-2 z-10"
                    role="listbox"
                  >
                    <button
                      type="button"
                      role="option"
                      aria-selected={selectedYear === "All"}
                      onClick={() => { setSelectedYear("All"); setShowFilters(false); }}
                      className="w-full px-4 py-2 text-left text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
                    >
                      All Years
                    </button>
                    {publicationYears.map(year => (
                      <button
                        key={year}
                        type="button"
                        role="option"
                        aria-selected={selectedYear === year.toString()}
                        onClick={() => { setSelectedYear(year.toString()); setShowFilters(false); }}
                        className="w-full px-4 py-2 text-left text-sm text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
                      >
                        {year}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              <div className="relative" role="group" aria-label="Type filter">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-2 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] appearance-none pr-10"
                  aria-label="Filter by publication type"
                >
                  <option value="All">All Types</option>
                  {publicationTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="relative" role="group" aria-label="Author filter">
                <select
                  value={selectedAuthor}
                  onChange={(e) => setSelectedAuthor(e.target.value)}
                  className="px-4 py-2 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] appearance-none pr-10"
                  aria-label="Filter by author"
                >
                  <option value="All">All Authors</option>
                  {allAuthors.map(author => (
                    <option key={author} value={author}>{author}</option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2" role="group" aria-label="Sort options">
                <label htmlFor="sort-by" className="text-sm text-[var(--text-tertiary)]">Sort by:</label>
                <select
                  id="sort-by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "year" | "title" | "type")}
                  className="px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-sm font-medium text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] appearance-none pr-8"
                >
                  <option value="year">Year</option>
                  <option value="title">Title</option>
                  <option value="type">Type</option>
                </select>
                <button
                  type="button"
                  onClick={toggleSortOrder}
                  className="p-2 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 transition-all duration-200"
                  aria-label={sortOrder === "asc" ? "Sort descending" : "Sort ascending"}
                >
                  {sortOrder === "asc" ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="text-sm text-[var(--text-tertiary)]">Active filters:</span>
                {selectedYear !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    Year: {selectedYear}
                    <button type="button" onClick={() => setSelectedYear("All")} className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5" aria-label="Remove year filter"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
                {selectedType !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    Type: {selectedType}
                    <button type="button" onClick={() => setSelectedType("All")} className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5" aria-label="Remove type filter"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
                {selectedAuthor !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    Author: {selectedAuthor}
                    <button type="button" onClick={() => setSelectedAuthor("All")} className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5" aria-label="Remove author filter"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    Search: "{searchQuery}"
                    <button type="button" onClick={() => setSearchQuery("")} className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5" aria-label="Remove search filter"><X className="w-3.5 h-3.5" /></button>
                  </span>
                )}
                <button type="button" onClick={() => { setSelectedYear("All"); setSelectedType("All"); setSelectedAuthor("All"); setSearchQuery(""); }} className="text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors">Clear all</button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Results Count */}
      <div className="px-4 md:px-8 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="text-sm text-[var(--text-tertiary)]" aria-live="polite">
          Showing <strong>{filteredPublications.length}</strong> of <strong>{publications.length}</strong> publications
        </p>
      </div>

      {/* Publications List */}
      <section className="py-8 lg:py-16" aria-labelledby="publications-list-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          {filteredPublications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-[var(--text-tertiary)]/50" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-2">No Publications Found</h2>
              <p className="text-[var(--text-secondary)]">Try adjusting your filters or search query.</p>
              <button type="button" onClick={() => { setSelectedYear("All"); setSelectedType("All"); setSelectedAuthor("All"); setSearchQuery(""); }} className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200"><X className="w-4 h-4" /> Clear All Filters</button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filteredPublications.map((pub, index) => (
                <motion.article
                  key={pub.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.03, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-6 hover:border-[var(--accent-primary)]/50 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 text-sm text-[var(--text-tertiary)] mb-2">
                        <span className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full font-medium">{pub.type}</span>
                        <span>•</span>
                        <time dateTime={pub.year.toString()}>{pub.year}</time>
                        {pub.doi && (
                          <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-primary)] transition-colors" aria-label="DOI">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <h3 className="font-serif text-lg md:text-xl font-medium text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                        {pub.title}
                      </h3>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-1">
                        {pub.authors.slice(0, 4).join(", ")}{pub.authors.length > 4 ? " et al." : ""}
                      </p>
                      <p className="text-[var(--text-tertiary)] text-sm">{pub.journal}</p>
                      {pub.volume && (
                        <p className="text-[var(--text-tertiary)] text-sm">Vol. {pub.volume}{pub.issue ? `, Issue ${pub.issue}` : ""}{pub.pages ? `, pp. ${pub.pages}` : ""}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {pub.pdfAvailable && (
                        <Link
                          to={`/publications/${pub.id}`}
                          className="inline-flex items-center gap-1 px-4 py-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 border border-[var(--accent-primary)]/30 rounded-lg transition-colors"
                        >
                          <BookOpen className="w-4 h-4" aria-hidden="true" />
                          View Paper
                        </Link>
                      )}
                      {pub.doi && (
                        <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="p-2 text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-colors" aria-label="Open DOI">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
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