"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { X, Users } from "lucide-react";
import { useContent } from "@/lib/useContent";
import { PersonCard } from "@/components/PersonCard";
import { SearchBar } from "@/components/filters";
import { PeopleIllustration } from "@/assets/svg/PeopleIllustration";

export function People() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { people, personCategories: sortedCategories } = useContent();

  const filters = [
    {
      id: "category",
      label: "Category",
      value: selectedCategory,
      defaultValue: "All",
      description: "Filter people by their role in the lab.",
      options: ["All", ...sortedCategories].map((category) => ({
        label: category,
        value: category,
      })),
      onChange: setSelectedCategory,
    },
  ];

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

  return (
    <>
      {/* Hero section */}
      <section className="relative overflow-hidden isolate border-b border-[var(--border-primary)] bg-[var(--bg-secondary)]" aria-labelledby="page-title">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[var(--accent-primary)]/[0.07] blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 h-[26rem] w-[26rem] rounded-full bg-[var(--accent-primary)]/[0.05] blur-3xl" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-14 sm:px-6 md:px-8 lg:min-h-[580px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-2xl"
          >
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">People</p>
            <h1 id="page-title" className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl xl:text-7xl">
              Our Research <span className="text-[var(--accent-primary)]">Team</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
              Meet the researchers, faculty, students, and alumni who make Smart Lab a vibrant interdisciplinary research community.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--text-tertiary)]">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />Faculty, students &amp; alumni</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />Interdisciplinary expertise</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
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
              <PeopleIllustration className="mx-auto w-full drop-shadow-[0_16px_48px_rgba(0,0,0,0.12)]" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Search and filters */}
      <section className="py-8 lg:py-12" aria-labelledby="filters-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h2 id="filters-title" className="sr-only">
              Search and filter people
            </h2>

            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search by name, position, or research interest..."
              label="Search people"
              className="mx-auto max-w-2xl"
              filters={filters}
            />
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