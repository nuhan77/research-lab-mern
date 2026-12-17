import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, BookOpen, GitBranch, Users, Award, ExternalLink, Calendar } from "lucide-react";
import { PersonCard } from "@/components/PersonCard";
import { PublicationCard } from "@/components/PublicationCard";
import { ContentImage } from "@/components/ContentImage";
import { useProject, usePublications, usePeople, useResearchArea } from "@/lib/useContent";

export function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = useProject(projectId);
  const publications = usePublications();
  const people = usePeople();
  
  const researchArea = useResearchArea(project?.researchArea);

  if (!project) return null;

  const projectPublications = publications.filter(p => project.publications.includes(p.id));
  const projectTeam = people.filter(p => project.teamMembers.includes(p.id) && !p.isAlumni);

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
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Back to Projects
            </Link>

            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-6">
              Research Project
            </p>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0 overflow-hidden relative">
                <ContentImage
                  src={project.thumbnail}
                  alt={`${project.title} thumbnail`}
                  imgClassName="h-full w-full object-cover"
                  fallback={<GitBranch className="w-8 h-8 text-[var(--accent-primary)]" aria-hidden="true" />}
                />
              </div>
              <h1
                id="page-title"
                className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight"
              >
                {project.title}
              </h1>
            </div>

            <p className="text-sm text-[var(--text-tertiary)] mb-3">
              <span className="font-medium text-[var(--text-secondary)]">Area:</span>{" "}
              {researchArea ? (
                <Link to={`/research/${researchArea.id}`} className="text-[var(--accent-primary)] hover:underline">
                  {researchArea.name}
                </Link>
              ) : (
                project.category
              )}
              <span className="mx-2" aria-hidden="true">•</span>
              <time dateTime={project.startDate}>
                {new Date(project.startDate).getFullYear()}–
                {project.endDate ? new Date(project.endDate).getFullYear() : "Present"}
              </time>
              <span className="mx-2" aria-hidden="true">•</span>
              <span
                className={
                  project.status === "Ongoing"
                    ? "text-[var(--accent-primary)] font-medium"
                    : ""
                }
              >
                {project.status}
              </span>
            </p>

            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {project.shortDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Gallery */}
      {project.images.length > 0 && (
        <section
          className="py-12 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
          aria-label={`${project.title} gallery`}
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.images.map((src, index) => (
                <motion.figure
                  key={src}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="rounded-2xl overflow-hidden border border-[var(--border-primary)] bg-[var(--bg-tertiary)] aspect-video"
                >
                  <img
                    src={src}
                    alt={`${project.title} — image ${index + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="py-20 lg:py-28" aria-labelledby="overview-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-3 gap-12"
          >
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 id="overview-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-6">
                  Project Overview
                </h2>
                <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
                  <p className="text-lg leading-relaxed">{project.description}</p>
                </div>
              </div>

                            <div>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">Project Outcomes</h3>
                <ul className="space-y-3">
                  {project.outcomes.map((outcome, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl"
                    >
                      <Award className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-[var(--text-secondary)]">{outcome}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {projectPublications.length > 0 && (
                <div id="related-publications">
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">Related Publications</h3>
                  <div className="space-y-4">
                    {projectPublications.map((pub, index) => (
                      <PublicationCard key={pub.id} publication={pub} delay={index * 0.1} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-8">
              {/* Quick Facts */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">
                  Project Details
                </h3>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3 p-2 -m-2 rounded-lg">
                    <Users
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Supervisor</dt>
                      <dd className="text-[var(--text-tertiary)]">{project.supervisor}</dd>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById("project-team")?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }
                    className="w-full flex items-start gap-3 text-left rounded-lg p-2 -m-2 cursor-pointer hover:bg-[var(--bg-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    aria-label="Scroll to project team section"
                  >
                    <Users
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Team Members</dt>
                      <dd className="text-[var(--text-tertiary)]">{project.teamMembers.length} researchers</dd>
                    </div>
                  </button>

                  <div className="flex items-start gap-3 p-2 -m-2 rounded-lg">
                    <Calendar
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Duration</dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {new Date(project.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                        {" – "}
                        {project.endDate
                          ? new Date(project.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })
                          : "Present"}
                      </dd>
                    </div>
                  </div>

                  {projectPublications.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById("related-publications")
                          ?.scrollIntoView({ behavior: "smooth", block: "start" })
                      }
                      className="w-full flex items-start gap-3 text-left rounded-lg p-2 -m-2 cursor-pointer hover:bg-[var(--bg-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                      aria-label="Scroll to related publications section"
                    >
                      <BookOpen
                        className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="font-medium text-[var(--text-secondary)]">Publications</dt>
                        <dd className="text-[var(--text-tertiary)]">{projectPublications.length}</dd>
                      </div>
                    </button>
                  )}

                  {researchArea && (
                    <Link
                      to={`/research/${researchArea.id}`}
                      className="w-full flex items-start gap-3 text-left rounded-lg p-2 -m-2 cursor-pointer hover:bg-[var(--bg-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                      aria-label={`View research area: ${researchArea.name}`}
                    >
                      <ExternalLink
                        className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0">
                        <dt className="font-medium text-[var(--text-secondary)]">Research Area</dt>
                        <dd className="text-[var(--accent-primary)]">{researchArea.name}</dd>
                      </div>
                    </Link>
                  )}
                </dl>
              </div>

            </aside>
          </motion.div>
        </div>
      </section>

      {/* Project Team */}
      {projectTeam.length > 0 && (
        <section id="project-team" className="py-20 lg:py-28 bg-[var(--bg-secondary)] scroll-mt-20" aria-labelledby="project-team-title">
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">People</p>
                <h2 id="project-team-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight">
                  Project Team
                </h2>
              </motion.div>
              <Link
                to="/people"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
              >
                View All Members
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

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