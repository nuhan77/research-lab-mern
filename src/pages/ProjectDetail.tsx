import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronLeft, BookOpen, GitBranch, Users, Award, ExternalLink, Calendar, Tag, DollarSign, Zap } from "lucide-react";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";
import { people } from "@/data/people";

export function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projects.find(p => p.id === projectId);
  
  if (!project) return null;

  const projectPublications = publications.filter(p => project.publications.includes(p.id));
  const projectTeam = people.filter(p => project.teamMembers.includes(p.id) && !p.isAlumni);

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
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Back to Projects
            </Link>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                <GitBranch className="w-8 h-8 text-[var(--accent-primary)]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider">Research Project</p>
                <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight">
                  {project.title}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-tertiary)]">
              <span className="px-3 py-1 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-full font-medium">{project.category}</span>
              <span className={`px-3 py-1 rounded-full font-medium ${
                project.status === "Ongoing"
                  ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                  : "bg-[var(--bg-primary)] text-[var(--text-tertiary)] border border-[var(--border-primary)]"
              }`}>
                {project.status}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                {new Date(project.startDate).getFullYear()}–{project.endDate ? new Date(project.endDate).getFullYear() : "Present"}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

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
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">Research Objectives</h3>
                <ul className="space-y-3">
                  {project.objectives.map((obj, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl"
                    >
                      <Zap className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-[var(--text-secondary)]">{obj}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="px-3 py-1.5 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-secondary)]"
                    >
                      {tech}
                    </motion.span>
                  ))}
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
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">Related Publications</h3>
                  <div className="space-y-4">
                    {projectPublications.map((pub, index) => (
                      <motion.article
                        key={pub.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-6 hover:border-[var(--accent-primary)]/50 transition-all duration-300"
                      >
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 text-sm text-[var(--text-tertiary)] mb-2">
                              <span className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full font-medium">{pub.type}</span>
                              <span>•</span>
                              <time dateTime={pub.year.toString()}>{pub.year}</time>
                              {pub.doi && (
                                <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-primary)] transition-colors">
                                  <ExternalLink className="w-3.5 h-3.5" aria-label="DOI" />
                                </a>
                              )}
                            </div>
                            <h4 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                              {pub.title}
                            </h4>
                            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                              {pub.authors.slice(0, 3).join(", ")}{pub.authors.length > 3 ? " et al." : ""}
                            </p>
                            <p className="text-[var(--text-tertiary)] text-sm mt-1">{pub.journal}</p>
                          </div>
                          {pub.pdfAvailable && (
                            <Link
                              to={`/publications/${pub.id}`}
                              className="inline-flex items-center gap-1 px-4 py-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 border border-[var(--accent-primary)]/30 rounded-lg transition-colors shrink-0"
                            >
                              <BookOpen className="w-4 h-4" aria-hidden="true" />
                              View Paper
                            </Link>
                          )}
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-8">
              {/* Project Info Card */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-6">Project Details</h3>
                <dl className="space-y-5">
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Supervisor</dt>
                      <dd className="text-[var(--text-tertiary)]">{project.supervisor}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Team Members</dt>
                      <dd className="text-[var(--text-tertiary)]">{project.teamMembers.length} researchers</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Duration</dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {new Date(project.startDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                        – 
                        {project.endDate 
                          ? new Date(project.endDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })
                          : "Present"}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <BookOpen className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Publications</dt>
                      <dd className="text-[var(--text-tertiary)]">{project.publications.length}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Team Members */}
              {projectTeam.length > 0 && (
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24" style={{ top: '320px' }}>
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Team Members</h3>
                  <div className="space-y-3">
                    {projectTeam.map((member) => (
                      <Link
                        key={member.id}
                        to={`/people/${member.id}`}
                        className="flex items-center gap-3 p-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                          <Users className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">{member.name}</p>
                          <p className="text-xs text-[var(--text-tertiary)]">{member.position}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </motion.div>
        </div>
      </section>
    </>
  );
}