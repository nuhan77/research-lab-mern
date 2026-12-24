
"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { X, BookOpen } from "lucide-react";
import { useContent } from "@/lib/useContent";
import { PublicationCard } from "@/components/PublicationCard";
import { SearchBar } from "@/components/filters";
import { LibraryIllustration } from "@/assets/svg/LibraryIllustration";

// ==================================================
// TYPES
// ==================================================

type PublicationSort =
  | "order"
  | "year-asc"
  | "year-desc"
  | "title-asc"
  | "title-desc"
  | "type-asc"
  | "type-desc";

// ==================================================
// HELPERS
// ==================================================

function authorName(author: unknown): string {
  if (typeof author === "string") return author;

  if (author && typeof author === "object" && "name" in author) {
    const name = (author as { name: unknown }).name;
    return typeof name === "string" ? name : "";
  }

  return "";
}

// ==================================================
// PUBLICATION FILTER CONFIGURATION
//
// All filter definitions are maintained here.
// SearchBar handles the dropdowns, active selections,
// filter count, and clearing automatically.
// ==================================================

function createPublicationFilters({
  publicationYears,
  publicationTypes,
  allAuthors,
  selectedYear,
  selectedType,
  selectedAuthor,
  sort,
  setSelectedYear,
  setSelectedType,
  setSelectedAuthor,
  setSort,
}: {
  publicationYears: number[];
  publicationTypes: string[];
  allAuthors: string[];
  selectedYear: string;
  selectedType: string;
  selectedAuthor: string;
  sort: PublicationSort;
  setSelectedYear: (value: string) => void;
  setSelectedType: (value: string) => void;
  setSelectedAuthor: (value: string) => void;
  setSort: (value: PublicationSort) => void;
}) {
  return [
    // PUBLICATION YEAR
    {
      id: "year",
      label: "Publication year",
      value: selectedYear,
      defaultValue: "All",
      description: "Filter publications by their publication year.",
      options: [
        { label: "All Years", value: "All" },
        ...publicationYears.map((year) => ({
          label: year.toString(),
          value: year.toString(),
        })),
      ],
      onChange: setSelectedYear,
    },

    // PUBLICATION TYPE
    {
      id: "type",
      label: "Publication type",
      value: selectedType,
      defaultValue: "All",
      description: "Choose a category of research publication.",
      options: [
        { label: "All Types", value: "All" },
        ...publicationTypes.map((type) => ({
          label: type,
          value: type,
        })),
      ],
      onChange: setSelectedType,
    },

    // AUTHOR
    {
      id: "author",
      label: "Author",
      value: selectedAuthor,
      defaultValue: "All",
      description: "Find publications by a specific researcher.",
      options: [
        { label: "All Authors", value: "All" },
        ...allAuthors.map((author) => ({
          label: author,
          value: author,
        })),
      ],
      onChange: setSelectedAuthor,
    },

    // SORTING
    {
      id: "sort",
      label: "Sort results",
      value: sort,
      defaultValue: "order",
      description: "Choose how publication results are organized.",
      options: [
        { label: "Default order", value: "order" },
        { label: "Publication year — Ascending", value: "year-asc" },
        { label: "Publication year — Descending", value: "year-desc" },
        { label: "Title — Ascending (A–Z)", value: "title-asc" },
        { label: "Title — Descending (Z–A)", value: "title-desc" },
        { label: "Publication type — Ascending", value: "type-asc" },
        { label: "Publication type — Descending", value: "type-desc" },
      ],
      onChange: (value: string) => setSort(value as PublicationSort),
    },
  ];
}

// ==================================================
// PUBLICATIONS PAGE
// ==================================================

export function Publications() {
  const { publications, publicationTypes, publicationYears } = useContent();

  // -----------------------------------------------
  // AUTHOR OPTIONS
  // -----------------------------------------------

  const allAuthors = useMemo(
    () =>
      [...new Set(
        publications
          .flatMap((publication) =>
            (Array.isArray(publication.authors) ? publication.authors : [])
              .map(authorName)
              .filter(Boolean)
          )
      )].sort(),
    [publications]
  );

  // -----------------------------------------------
  // FILTER AND SEARCH STATE
  // -----------------------------------------------

  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedAuthor, setSelectedAuthor] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // -----------------------------------------------
  // SORT STATE
  // -----------------------------------------------

  const [sort, setSort] = useState<PublicationSort>("order");

  // -----------------------------------------------
  // FILTER CONFIGURATION
  // -----------------------------------------------

  const publicationFilters = createPublicationFilters({
    publicationYears,
    publicationTypes,
    allAuthors,
    selectedYear,
    selectedType,
    selectedAuthor,
    sort,
    setSelectedYear,
    setSelectedType,
    setSelectedAuthor,
    setSort,
  });

  // -----------------------------------------------
  // FILTER AND SORT PUBLICATIONS
  // -----------------------------------------------

  const filteredPublications = useMemo(() => {
    let result = publications.filter((pub) => {
      const authors = (Array.isArray(pub.authors) ? pub.authors : []).map(authorName);
      const keywords = Array.isArray(pub.keywords) ? pub.keywords : [];
      const q = searchQuery.toLowerCase();

      const matchesYear =
        selectedYear === "All" || pub.year.toString() === selectedYear;

      const matchesType =
        selectedType === "All" || pub.type === selectedType;

      const matchesAuthor =
        selectedAuthor === "All" || authors.includes(selectedAuthor);

      const matchesSearch =
        searchQuery === "" ||
        (pub.title || "").toLowerCase().includes(q) ||
        authors.some((author) => author.toLowerCase().includes(q)) ||
        (pub.journal || "").toLowerCase().includes(q) ||
        keywords.some((keyword: unknown) => String(keyword).toLowerCase().includes(q));

      return matchesYear && matchesType && matchesAuthor && matchesSearch;
    });

    result.sort((a, b) => {
      const orderingA = (a as { ordering?: number }).ordering ?? 0;
      const orderingB = (b as { ordering?: number }).ordering ?? 0;

      switch (sort) {
        case "year-asc":
          return a.year - b.year || orderingA - orderingB;
        case "year-desc":
          return b.year - a.year || orderingA - orderingB;
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        case "type-asc":
          return a.type.localeCompare(b.type);
        case "type-desc":
          return b.type.localeCompare(a.type);
        default:
          return orderingA - orderingB || b.year - a.year;
      }
    });

    return result;
  }, [
    publications,
    selectedYear,
    selectedType,
    selectedAuthor,
    searchQuery,
    sort,
  ]);

  // -----------------------------------------------
  // RESET ALL SEARCH AND FILTER OPTIONS
  // -----------------------------------------------

  const resetPublicationSearch = () => {
    setSearchQuery("");
    setSelectedYear("All");
    setSelectedType("All");
    setSelectedAuthor("All");
    setSort("order");
  };

  // -----------------------------------------------
  // PAGE
  // -----------------------------------------------

  return (
    <>
      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <section className="relative isolate overflow-hidden border-b border-[var(--border-primary)] bg-[var(--bg-secondary)]" aria-labelledby="page-title">

        {/* BACKGROUND DECORATION */}

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[var(--accent-primary)]/[0.07] blur-3xl" />
          <div className="absolute -bottom-48 -left-32 h-[26rem] w-[26rem] rounded-full bg-[var(--accent-primary)]/[0.05] blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-14 sm:px-6 md:px-8 lg:min-h-[560px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-20">

          {/* HERO TEXT */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative z-10 max-w-2xl"
          >
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-[var(--accent-primary)]">
              Publications
            </p>

            <h1 id="page-title" className="mb-4 font-serif text-4xl font-medium tracking-tight text-[var(--text-primary)] md:text-5xl lg:text-6xl">
              Publication Library
            </h1>

            <p className="max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)]">
              Browse our collection of journal articles, conference papers, book chapters, and patents. Filter by year, type, author, or search across all fields.
            </p>

            {/* PUBLICATION STATISTICS */}

            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-[var(--text-tertiary)]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-primary)] bg-[var(--bg-primary)]/70 px-4 py-2">
                <BookOpen className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                {publications.length} publications
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-primary)] bg-[var(--bg-primary)]/70 px-4 py-2">
                {publicationYears.length} years covered
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-primary)] bg-[var(--bg-primary)]/70 px-4 py-2">
                {publicationTypes.length} publication types
              </span>
            </div>
          </motion.div>

          {/* HERO ILLUSTRATION */}

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative mx-auto w-full max-w-[620px] lg:max-w-none"
          >
            <motion.div
              aria-hidden="true"
              className="absolute inset-[12%] rounded-full bg-[var(--accent-primary)]/[0.08] blur-3xl"
              animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.55, 0.85, 0.55] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className="relative"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <LibraryIllustration className="mx-auto w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.08)]" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          SEARCH AND FILTERS
      ========================================== */}

      <section className="relative z-30 py-8 lg:py-12" aria-labelledby="filters-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h2 id="filters-title" className="sr-only">
              Search and filter publications
            </h2>

            {/* SINGLE SEARCH BAR COMPONENT */}

            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search publications by title, author, journal, or keyword..."
              label="Search publications"
              className="mx-auto max-w-2xl"
              filters={publicationFilters}
            />
          </motion.div>
        </div>
      </section>

      {/* ==========================================
          RESULTS COUNT
      ========================================== */}

      <div className="flex flex-col gap-2 px-4 pb-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p className="text-sm text-[var(--text-tertiary)]" aria-live="polite">
          Showing <strong>{filteredPublications.length}</strong> of <strong>{publications.length}</strong> publications
        </p>
      </div>

      {/* ==========================================
          PUBLICATIONS LIST
      ========================================== */}

      <section className="py-8 lg:py-16" aria-labelledby="publications-list-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">

          {filteredPublications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center"
            >
              <BookOpen className="mx-auto mb-4 h-16 w-16 text-[var(--text-tertiary)]/50" aria-hidden="true" />

              <h2 id="publications-list-title" className="mb-2 font-serif text-2xl font-medium text-[var(--text-primary)]">
                No Publications Found
              </h2>

              <p className="text-[var(--text-secondary)]">
                Try adjusting your filters or search query.
              </p>

              <button type="button" onClick={resetPublicationSearch} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 font-medium text-white transition-all duration-200 hover:bg-[var(--accent-primary)]/90">
                <X className="h-4 w-4" />
                Clear All Filters
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filteredPublications.map((pub, index) => (
                <PublicationCard key={pub.id} publication={pub} delay={index * 0.03} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
