"use client";

import { MicrofluidicHero as ProjectIllustration } from "@/assets/svg/microfluidic-systems";
import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { X, Search, GitBranch } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { useContent } from "@/lib/useContent";

const statuses = ["All", "Ongoing", "Completed"] as const;

export function Projects() {
  const { projects, projectCategories } = useContent();
  const categories = ["All", ...projectCategories];
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]);
  const [selectedStatus, setSelectedStatus] = useState<typeof statuses[number]>(statuses[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
      const matchesStatus = selectedStatus === "All" || project.status === selectedStatus;
      const matchesSearch = searchQuery === "" || 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesStatus && matchesSearch;
    });
  }, [projects, selectedCategory, selectedStatus, searchQuery]);

  const hasActiveFilters = selectedCategory !== "All" || selectedStatus !== "All" || searchQuery !== "";

  return (
    <>
      {/* Page Header */}
      <section className="relative min-h-[60vh] lg:min-h-[70vh] flex items-center bg-[var(--bg-secondary)] border-b border-[var(--border-primary)] overflow-hidden" aria-labelledby="page-title">
        {/* Background Illustration - Right Side */}


{/* Background Illustration - Right Side */}
<div
  className="absolute inset-0 lg:inset-auto lg:left-1/2 lg:top-0 lg:bottom-0 lg:w-1/2 lg:max-w-[800px] pointer-events-none"
  aria-hidden="true"
>
  <div className="absolute inset-0 z-10" />

  <div className="absolute inset-0 opacity-90">
    <ProjectIllustration
      theme={"light"}
      interactive
      background="transparent"
    />
  </div>
</div>

        {/* Hero Content - Left Side */}
        <div className="relative mx-auto max-w-[1400px] px-4 md:px-8 w-full lg:w-1/2 lg:max-w-[700px] z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">Projects</p>
            <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Research Projects
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Explore our ongoing and completed research projects spanning robotics, embedded systems, sensing, AI, and power electronics.
            </p> */}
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
                placeholder="Search projects by title, description, or technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent transition-all duration-200"
                aria-label="Search projects"
              />
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap gap-3" role="group" aria-label="Project filters">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                      selectedCategory === cat
                        ? "bg-[var(--accent-primary)] text-white shadow-[0_0_0_1px_var(--accent-primary)]"
                        : "bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-primary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"
                    }`}
                    aria-pressed={selectedCategory === cat}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Status filter">
                {statuses.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setSelectedStatus(status)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                      selectedStatus === status
                        ? "bg-[var(--accent-primary)] text-white shadow-[0_0_0_1px_var(--accent-primary)]"
                        : "bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-primary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"
                    }`}
                    aria-pressed={selectedStatus === status}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Filters Display */}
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
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("All")}
                      className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5"
                      aria-label="Remove category filter"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </span>
                )}
                {selectedStatus !== "All" && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    {selectedStatus}
                    <button
                      type="button"
                      onClick={() => setSelectedStatus("All")}
                      className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5"
                      aria-label="Remove status filter"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm">
                    "{searchQuery}"
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="hover:bg-[var(--accent-primary)]/20 rounded-full p-0.5"
                      aria-label="Remove search filter"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSelectedStatus("All");
                    setSearchQuery("");
                  }}
                  className="text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors"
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
        <p className="text-sm text-[var(--text-tertiary)]" aria-live="polite">
          Showing <strong>{filteredProjects.length}</strong> of <strong>{projects.length}</strong> projects
        </p>
      </div>

      {/* Projects Grid */}
      <section className="py-8 lg:py-16" aria-labelledby="projects-list-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          {filteredProjects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <GitBranch className="w-16 h-16 mx-auto mb-4 text-[var(--text-tertiary)]/50" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-2">No Projects Found</h2>
              <p className="text-[var(--text-secondary)]">Try adjusting your filters or search query.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedStatus("All");
                  setSearchQuery("");
                }}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                Clear All Filters
              </button>
            </motion.div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    delay={index * 0.05}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}