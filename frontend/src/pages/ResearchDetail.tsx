import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ChevronLeft,
  BookOpen,
  GitBranch,
  Users,
  ExternalLink,
  ArrowRight,
  Zap,
  Radio,
} from "lucide-react";
import { ResearchIcon, type ResearchIconName } from "@/assets/svg/research-icons";
import researchAreas from "@/data/research-areas.json";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";
import { people } from "@/data/people";

export function ResearchDetail() {
  const { areaId } = useParams<{ areaId: string }>();
  const area = researchAreas.find((a) => a.id === areaId);

  if (!area) {
    return (
      <section
        className="py-32 lg:py-40 bg-[var(--bg-secondary)]"
        aria-labelledby="not-found-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8 text-center">
          <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">
            Research Area Not Found
          </p>
          <h1
            id="not-found-title"
            className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
          >
            This research area does not exist.
          </h1>
          <p className="text-[var(--text-secondary)] mb-8">
            The area you are looking for may have been moved or renamed.
          </p>
          <Link
            to="/research"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            Back to Research Areas
          </Link>
        </div>
      </section>
    );
  }

  const areaProjects = projects.filter((p) =>
    (area.relatedProjects as string[]).includes(p.id)
  );
  const areaPublications = publications.filter((p) =>
    (area.relatedPublications as string[]).includes(p.id)
  );
  const areaTeam = people.filter(
    (p) => (area.teamMembers as string[]).includes(p.id) && !p.isAlumni
  );

  const icon = area.svg as ResearchIconName;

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
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-6">
              Research Area
            </p>

            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center">
                <ResearchIcon
                  name={icon}
                  size={32}
                  className="text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
              </div>

              <h1
                id="page-title"
                className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight"
              >
                {area.name}
              </h1>
            </div>

            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {area.shortDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery */}
      {area.images.length > 0 && (
        <section
          className="py-12 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
          aria-label={`${area.name} gallery`}
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {area.images.map((src, index) => (
                <motion.figure
                  key={src}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="rounded-2xl overflow-hidden border border-[var(--border-primary)] bg-[var(--bg-tertiary)] aspect-video"
                >
                  <img
                    src={src}
                    alt={`${area.name} — image ${index + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Overview Section */}
      <section className="py-20 lg:py-28" aria-labelledby="overview-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="grid lg:grid-cols-3 gap-12"
          >
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2
                  id="overview-title"
                  className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-6"
                >
                  Overview
                </h2>

                <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
                  <p className="text-lg leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">
                  Research Objectives
                </h3>

                <ul className="space-y-3">
                  {area.researchObjectives.map((obj, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.1,
                      }}
                      className="flex items-start gap-3 p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl"
                    >
                      <Zap
                        className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--text-secondary)]">
                        {obj}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">
                  Problems Addressed
                </h3>

                <ul className="space-y-3">
                  {area.problemsAddressed.map((prob, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.1,
                      }}
                      className="flex items-start gap-3 p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl"
                    >
                      <Radio
                        className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--text-secondary)]">
                        {prob}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-8">
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">
                  Quick Facts
                </h3>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <BookOpen
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Related Publications
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {area.publicationsCount}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GitBranch
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Active Projects
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {area.projectsCount}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Team Members
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {area.teamMembers.length}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </aside>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      {areaProjects.length > 0 && (
        <section
          className="py-20 lg:py-28 bg-[var(--bg-secondary)]"
          aria-labelledby="projects-title"
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="mb-12"
            >
              <h2
                id="projects-title"
                className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
              >
                Related Projects
              </h2>
              <p className="text-[var(--text-secondary)]">
                Active and completed projects in this research area.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {areaProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ResearchIcon
                        name={icon}
                        size={48}
                        className="text-[var(--accent-primary)]/50"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                          project.status === "Ongoing"
                            ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                            : "bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-primary)]"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                      <time dateTime={project.startDate}>
                        {new Date(project.startDate).getFullYear()}–
                        {project.endDate
                          ? new Date(project.endDate).getFullYear()
                          : "Present"}
                      </time>
                    </div>

                    <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>

                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
                    >
                      View Project
                      <ArrowRight
                        className="w-3.5 h-3.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link
                to={area.projectsReference}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
              >
                View All Projects
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Publications */}
      {areaPublications.length > 0 && (
        <section
          className="py-20 lg:py-28"
          aria-labelledby="publications-title"
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="mb-12"
            >
              <h2
                id="publications-title"
                className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
              >
                Key Publications
              </h2>
              <p className="text-[var(--text-secondary)]">
                Selected publications from this research area.
              </p>
            </motion.div>

            <div className="space-y-4">
              {areaPublications.slice(0, 5).map((pub, index) => (
                <motion.article
                  key={pub.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-6 hover:border-[var(--accent-primary)]/50 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 text-sm text-[var(--text-tertiary)] mb-2">
                        <span className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full font-medium">
                          {pub.type}
                        </span>
                        <span>•</span>
                        <time dateTime={pub.year.toString()}>{pub.year}</time>

                        {pub.doi && (
                          <a
                            href={`https://doi.org/${pub.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[var(--accent-primary)] transition-colors"
                          >
                            <ExternalLink
                              className="w-3.5 h-3.5"
                              aria-label="DOI"
                            />
                          </a>
                        )}
                      </div>

                      <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                        {pub.title}
                      </h3>

                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                        {pub.authors.slice(0, 3).join(", ")}
                        {pub.authors.length > 3 ? " et al." : ""}
                      </p>

                      <p className="text-[var(--text-tertiary)] text-sm mt-1">
                        {pub.journal}
                      </p>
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

            <div className="text-center mt-8">
              <Link
                to={area.publicationsReference}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
              >
                View All Publications
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Team Members */}
      {areaTeam.length > 0 && (
        <section
          className="py-20 lg:py-28 bg-[var(--bg-secondary)]"
          aria-labelledby="team-title"
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="mb-12"
            >
              <h2
                id="team-title"
                className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
              >
                Research Team
              </h2>
              <p className="text-[var(--text-secondary)]">
                Members actively contributing to this research area.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {areaTeam.map((member, index) => (
                <motion.article
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="group text-center"
                >
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--bg-tertiary)] mb-4">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center">
                        <Users
                          className="w-10 h-10 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {member.category === "Principal Investigator" && (
                      <div className="absolute -bottom-3 -right-3 bg-[var(--accent-primary)] text-white text-xs font-medium px-2 py-1 rounded-full">
                        PI
                      </div>
                    )}
                  </div>

                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)]">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[var(--accent-primary)] font-medium">
                    {member.position}
                  </p>
                  <p className="text-xs text-[var(--text-tertiary)] mt-1">
                    {member.category}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
