
import { useParams, Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ChevronRight,
  BookOpen,
  GitBranch,
  Users,
  Award,
  ExternalLink,
  Calendar,
  ImageOff,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

import { PersonCard } from "@/components/PersonCard";
import { PublicationCard } from "@/components/PublicationCard";
import { ContentImage } from "@/components/ContentImage";

import {
  useProject,
  usePublications,
  usePeople,
  useResearchArea,
} from "@/lib/useContent";

export function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();

  const project = useProject(projectId);
  const publications = usePublications();
  const people = usePeople();

  const shouldReduceMotion = useReducedMotion();

  const researchArea = useResearchArea(project?.researchArea);

  if (!project) return null;

  const projectPublications = publications.filter((p) =>
    project.publications.includes(p.id)
  );

  const projectTeam = people.filter(
    (p) => project.teamMembers.includes(p.id) && !p.isAlumni
  );

  const galleryImages = project.images ?? [];

  const startYear = new Date(project.startDate).getFullYear();
  const endYear = project.endDate
    ? new Date(project.endDate).getFullYear()
    : "Present";

  const galleryItem = (src: string, index: number) => (
    <figure
      key={`${src}-${index}`}
      className="group relative h-[240px] sm:h-[280px] lg:h-[320px] w-[300px] sm:w-[380px] lg:w-[440px] shrink-0 overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-tertiary)]"
    >
      <ContentImage
        src={src}
        alt={`${project.title} — image ${index + 1}`}
        imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        fallback={
          <div className="flex h-full w-full items-center justify-center">
            <ImageOff className="h-10 w-10 text-[var(--accent-primary)]/40" />
          </div>
        }
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60" />

      <figcaption className="absolute bottom-4 left-5 text-sm font-medium text-white/90">
        Research documentation / {String(index + 1).padStart(2, "0")}
      </figcaption>
    </figure>
  );

  return (
    <>
      {/* HERO SECTION */}

      <section
        className="relative overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
        aria-labelledby="page-title"
      >
        {/* Decorative background */}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-[var(--accent-primary)]/[0.045] blur-3xl" />

          <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[var(--accent-primary)]/[0.035] blur-3xl" />

          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-4 md:px-8 py-16 md:py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">

            {/* LEFT: PROJECT INFORMATION */}

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10"
            >
              {/* Category label */}

              <div className="flex items-center gap-3 mb-7">
                <span className="h-px w-8 bg-[var(--accent-primary)]" />

                <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                  Research Project
                </p>
              </div>

              {/* Project title */}

              <h1
                id="page-title"
                className="font-serif text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.12] tracking-tight text-[var(--text-primary)]"
              >
                {project.title}
              </h1>

              {/* Metadata */}

              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 mt-7 text-sm text-[var(--text-tertiary)]">
                {researchArea ? (
                  <Link
                    to={`/research/${researchArea.id}`}
                    className="inline-flex items-center gap-2 text-[var(--accent-primary)] hover:opacity-75 transition-opacity"
                  >
                    <GitBranch className="w-4 h-4" />
                    {researchArea.name}
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <GitBranch className="w-4 h-4 text-[var(--accent-primary)]" />
                    {project.category}
                  </span>
                )}

                <span className="hidden sm:block h-1 w-1 rounded-full bg-[var(--text-tertiary)]/50" />

                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {startYear} – {endYear}
                </span>

                <span className="hidden sm:block h-1 w-1 rounded-full bg-[var(--text-tertiary)]/50" />

                <span
                  className={`inline-flex items-center gap-2 ${
                    project.status === "Ongoing"
                      ? "text-[var(--accent-primary)]"
                      : ""
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      project.status === "Ongoing"
                        ? "bg-[var(--accent-primary)]"
                        : "bg-[var(--text-tertiary)]"
                    }`}
                  />
                  {project.status}
                </span>
              </div>

              {/* Short description */}

              <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
                {project.shortDescription}
              </p>

              {/* Quick project statistics */}

              <div className="mt-10 pt-8 border-t border-[var(--border-primary)] grid grid-cols-3 gap-4">
                <div>
                  <p className="text-2xl md:text-3xl font-serif text-[var(--text-primary)]">
                    {project.teamMembers.length.toString().padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                    Researchers
                  </p>
                </div>

                <div>
                  <p className="text-2xl md:text-3xl font-serif text-[var(--text-primary)]">
                    {projectPublications.length.toString().padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                    Publications
                  </p>
                </div>

                <div>
                  <p className="text-2xl md:text-3xl font-serif text-[var(--text-primary)]">
                    {project.outcomes.length.toString().padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                    Outcomes
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: PROJECT THUMBNAIL */}

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, x: 25 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <div className="relative">
                {/* Image decoration */}

                <div className="absolute -top-4 -right-4 w-28 h-28 border-t border-r border-[var(--accent-primary)]/50 rounded-tr-3xl" />

                <div className="absolute -bottom-4 -left-4 w-28 h-28 border-b border-l border-[var(--accent-primary)]/50 rounded-bl-3xl" />

                {/* Main image */}

                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-tertiary)] shadow-2xl shadow-black/10">
                  <ContentImage
                    src={project.thumbnail}
                    alt={`${project.title} research thumbnail`}
                    imgClassName="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
                    fallback={
                      <div className="flex h-full w-full items-center justify-center">
                        <GitBranch className="w-16 h-16 text-[var(--accent-primary)]/30" />
                      </div>
                    }
                  />

                  {/* Image overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 pointer-events-none">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white/70 mb-1">
                        Research Laboratory
                      </p>

                      <p className="text-sm font-medium text-white">
                        Project Documentation
                      </p>
                    </div>

                    <div className="flex items-center justify-center h-10 w-10 rounded-full border border-white/30 bg-white/10 backdrop-blur-md">
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Image bottom caption */}

              <div className="flex justify-between items-center mt-5 text-xs text-[var(--text-tertiary)]">
                <span className="uppercase tracking-[0.16em]">
                  Featured Project
                </span>

                <span>
                  {startYear} — {endYear}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}

      <section
        className="py-16 lg:py-24"
        aria-labelledby="overview-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid lg:grid-cols-3 gap-12 lg:gap-16"
          >
            {/* LEFT CONTENT */}

            <div className="lg:col-span-2 space-y-16">

              {/* PROJECT OVERVIEW */}

              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-8 bg-[var(--accent-primary)]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    Introduction
                  </p>
                </div>

                <h2
                  id="overview-title"
                  className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-7"
                >
                  Project Overview
                </h2>

                <div className="max-w-none">
                  <p className="text-base md:text-lg leading-[1.95] text-justify text-[var(--text-secondary)] whitespace-pre-line">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* PROJECT OUTCOMES */}

              {project.outcomes.length > 0 && (
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-8 bg-[var(--accent-primary)]" />

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                      Achievements
                    </p>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-[var(--text-primary)] mb-7">
                    Project Outcomes
                  </h3>

                  <div className="grid  gap-4">
                    {project.outcomes.map((outcome, index) => (
                      <motion.div
                        key={index}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: 20 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: index * 0.08,
                        }}
                        whileHover={
                          shouldReduceMotion
                            ? undefined
                            : { y: -4 }
                        }
                        className="group flex items-start gap-4 p-5 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] transition-colors duration-300 hover:border-[var(--accent-primary)]/40"
                      >
                        <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-[var(--accent-primary)]/10">
                          <Award className="w-5 h-5 text-[var(--accent-primary)]" />
                        </div>

                        <p className="text-sm md:text-base leading-relaxed text-[var(--text-secondary)] pt-1.5">
                          {outcome}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* RELATED PUBLICATIONS */}

              {projectPublications.length > 0 && (
                <div id="related-publications" className="scroll-mt-24">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-8 bg-[var(--accent-primary)]" />

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                      Research Output
                    </p>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-[var(--text-primary)] mb-7">
                    Related Publications
                  </h3>

                  <div className="space-y-5">
                    {projectPublications.map((pub, index) => (
                      <PublicationCard
                        key={pub.id}
                        publication={pub}
                        delay={index * 0.1}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDEBAR */}

            <aside className="relative">
              <div className="lg:sticky lg:top-24 space-y-6">

                {/* PROJECT DETAILS CARD */}

                <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] overflow-hidden">

                  <div className="p-6 border-b border-[var(--border-primary)]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center">
                        <GitBranch className="w-5 h-5 text-[var(--accent-primary)]" />
                      </div>

                      <div>
                        <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                          Project Details
                        </h3>

                        <p className="text-xs text-[var(--text-tertiary)] mt-1">
                          At a glance
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <dl className="space-y-6">

                      {/* STATUS */}

                      <div className="flex items-start gap-3">
                        <Clock3 className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />

                        <div>
                          <dt className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                            Project Status
                          </dt>

                          <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                            {project.status}
                          </dd>
                        </div>
                      </div>

                      {/* SUPERVISOR */}

                      <div className="flex items-start gap-3">
                        <Users className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />

                        <div>
                          <dt className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                            Supervisor
                          </dt>

                          <dd className="mt-1 text-sm text-[var(--text-secondary)]">
                            {project.supervisor}
                          </dd>
                        </div>
                      </div>

                      {/* TEAM */}

                      <button
                        type="button"
                        onClick={() =>
                          document
                            .getElementById("project-team")
                            ?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            })
                        }
                        className="w-full flex items-start gap-3 text-left rounded-lg group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                        aria-label="Scroll to project team section"
                      >
                        <Users className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />

                        <div>
                          <dt className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                            Team Members
                          </dt>

                          <dd className="mt-1 text-sm text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors">
                            {project.teamMembers.length} Researchers
                          </dd>
                        </div>
                      </button>

                      {/* DURATION */}

                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />

                        <div>
                          <dt className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                            Duration
                          </dt>

                          <dd className="mt-1 text-sm text-[var(--text-secondary)]">
                            {new Date(project.startDate).toLocaleDateString(
                              "en-US",
                              {
                                month: "long",
                                year: "numeric",
                              }
                            )}

                            {" – "}

                            {project.endDate
                              ? new Date(project.endDate).toLocaleDateString(
                                  "en-US",
                                  {
                                    month: "long",
                                    year: "numeric",
                                  }
                                )
                              : "Present"}
                          </dd>
                        </div>
                      </div>

                      {/* PUBLICATIONS */}

                      {projectPublications.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            document
                              .getElementById("related-publications")
                              ?.scrollIntoView({
                                behavior: "smooth",
                                block: "start",
                              })
                          }
                          className="w-full flex items-start gap-3 text-left rounded-lg group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                          aria-label="Scroll to related publications"
                        >
                          <BookOpen className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />

                          <div>
                            <dt className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                              Publications
                            </dt>

                            <dd className="mt-1 text-sm text-[var(--text-secondary)] group-hover:text-[var(--accent-primary)] transition-colors">
                              {projectPublications.length} Publications
                            </dd>
                          </div>
                        </button>
                      )}

                      {/* RESEARCH AREA */}

                      {researchArea && (
                        <Link
                          to={`/research/${researchArea.id}`}
                          className="flex items-start gap-3 group"
                        >
                          <ExternalLink className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />

                          <div>
                            <dt className="text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">
                              Research Area
                            </dt>

                            <dd className="mt-1 text-sm text-[var(--accent-primary)] group-hover:underline">
                              {researchArea.name}
                            </dd>
                          </div>
                        </Link>
                      )}
                    </dl>
                  </div>
                </div>

                {/* SMALL PROJECT HIGHLIGHT */}

                <div className="relative overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-6">
                  <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-[var(--accent-primary)]/10 blur-2xl" />

                  <div className="relative">
                    <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-primary)] mb-3">
                      Research & Innovation
                    </p>

                    <p className="font-serif text-xl leading-snug text-[var(--text-primary)]">
                      Advancing knowledge through research and collaboration.
                    </p>

                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-[var(--accent-primary)] hover:gap-3 transition-all"
                    >
                      Explore Projects
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </motion.div>
        </div>
      </section>

      {/* PROJECT IMAGE GALLERY */}

      {galleryImages.length > 0 && (
        <section
          className="py-16 lg:py-24 bg-[var(--bg-secondary)] border-y border-[var(--border-primary)] overflow-hidden"
          aria-label={`${project.title} research gallery`}
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8 mb-10">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-[var(--accent-primary)]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    Visual Documentation
                  </p>
                </div>

                <h2 className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight">
                  Research Gallery
                </h2>

                <p className="mt-3 text-sm text-[var(--text-tertiary)]">
                  A closer look at the project and its research activities.
                </p>
              </div>

              <span className="text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
                {String(galleryImages.length).padStart(2, "0")} Images
              </span>
            </motion.div>
          </div>

          {/* THREE OR FEWER IMAGES: GRID */}

          {galleryImages.length <= 3 ? (
            <div className="mx-auto max-w-[1400px] px-4 md:px-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {galleryImages.map((src, index) => (
                  <motion.div
                    key={`${src}-${index}`}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 25 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                    }}
                  >
                    {galleryItem(src, index)}
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            /* MORE THAN THREE IMAGES: INFINITE SCROLL */

            <div className="relative w-full overflow-hidden">

              {/* Side fade effects */}

              <div className="absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[var(--bg-secondary)] to-transparent pointer-events-none" />

              <div className="absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[var(--bg-secondary)] to-transparent pointer-events-none" />

              <motion.div
                className="flex w-max gap-5"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { x: ["0%", "-50%"] }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        x: {
                          duration: Math.max(
                            25,
                            galleryImages.length * 7
                          ),
                          ease: "linear",
                          repeat: Infinity,
                        },
                      }
                }
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { transition: { duration: 0 } }
                }
                style={{
                  willChange: shouldReduceMotion ? "auto" : "transform",
                }}
              >
                {/* First set */}

                {galleryImages.map((src, index) =>
                  galleryItem(src, index)
                )}

                {/* Duplicated set for seamless loop */}

                {galleryImages.map((src, index) =>
                  galleryItem(src, index + galleryImages.length)
                )}
              </motion.div>

              <p className="mt-6 text-center text-xs text-[var(--text-tertiary)] tracking-wider uppercase">
                Research documentation
              </p>
            </div>
          )}
        </section>
      )}

      {/* PROJECT TEAM */}

      {projectTeam.length > 0 && (
        <section
          id="project-team"
          className="py-20 lg:py-28 bg-[var(--bg-primary)] scroll-mt-20"
          aria-labelledby="project-team-title"
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">

            {/* SECTION HEADER */}

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-[var(--accent-primary)]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    The Researchers
                  </p>
                </div>

                <h2
                  id="project-team-title"
                  className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight"
                >
                  Project Team
                </h2>

                <p className="mt-4 text-sm md:text-base text-[var(--text-tertiary)]">
                  Meet the researchers contributing to this project.
                </p>
              </motion.div>

              <Link
                to="/people"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:gap-3 transition-all"
              >
                View All Members
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* TEAM GRID */}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {projectTeam.map((member, index) => (
                <PersonCard
                  key={member.id}
                  person={member}
                  delay={index * 0.08}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
