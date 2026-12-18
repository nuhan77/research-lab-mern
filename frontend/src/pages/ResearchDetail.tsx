import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ChevronLeft,
  BookOpen,
  GitBranch,
  Users,
  ArrowRight,
  ChevronRight,
  Zap,
  Radio,
  ImageOff,
} from "lucide-react";
import { ResearchIcon, type ResearchIconName } from "@/assets/svg/research-icons";
import { useResearchArea, useProjects, usePublications, usePeople } from "@/lib/useContent";
import { ContentImage } from "@/components/ContentImage";
import { PersonCard } from "@/components/PersonCard";
import { PublicationCard } from "@/components/PublicationCard";

export function ResearchDetail() {
  const { areaId } = useParams<{ areaId: string }>();
  const area = useResearchArea(areaId);
  console.log(area);
  const projects = useProjects();
  const publications = usePublications();
  const people = usePeople();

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
                  <ContentImage
                    src={src}
                    alt={`${area.name} — image ${index + 1}`}
                    imgClassName="h-full w-full object-cover"
                    fallback={<ImageOff className="w-10 h-10 text-[var(--accent-primary)]/40" aria-hidden="true" />}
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
                  <p className="text-lg leading-relaxed text-justify">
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
                  <button
                    type="button"
                    onClick={() => document.getElementById("key-publications")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="w-full flex items-start gap-3 text-left rounded-lg p-2 -m-2 cursor-pointer hover:bg-[var(--bg-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    aria-label="Scroll to related publications section"
                  >
                    <BookOpen
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Related Publications
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {areaPublications.length}
                      </dd>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => document.getElementById("related-projects")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="w-full flex items-start gap-3 text-left rounded-lg p-2 -m-2 cursor-pointer hover:bg-[var(--bg-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    aria-label="Scroll to related projects section"
                  >
                    <GitBranch
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Active Projects
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {areaProjects.length}
                      </dd>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => document.getElementById("research-team")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="w-full flex items-start gap-3 text-left rounded-lg p-2 -m-2 cursor-pointer hover:bg-[var(--bg-secondary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    aria-label="Scroll to research team section"
                  >
                    <Users
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Team Members
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {areaTeam.length}
                      </dd>
                    </div>
                  </button>
                </dl>
              </div>
            </aside>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      {areaProjects.length > 0 && (
        <section
          id="related-projects"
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
                  className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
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

                  <div className="p-6 flex flex-col flex-1 gap-4">
                    <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      <Link
                        to={`/projects/${project.id}`}
                        className="hover:text-[var(--accent-primary)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[var(--text-tertiary)]">
                      <span className="font-medium text-[var(--text-secondary)]">Area:</span>{" "}
                      {project.category}
                      <span className="mx-2" aria-hidden="true">•</span>
                      <time dateTime={project.startDate}>
                        {new Date(project.startDate).getFullYear()}–
                        {project.endDate
                          ? new Date(project.endDate).getFullYear()
                          : "Present"}
                      </time>
                    </p>
                    <p className="text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-4 text-sm text-[var(--text-tertiary)] pt-4 border-t border-[var(--border-primary)]">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" aria-hidden="true" />
                        {project.teamMembers.length} members
                      </span>
                      <Link
                        to={`/projects/${project.id}`}
                        className="text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 font-medium flex items-center gap-1"
                      >
                        Details
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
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
          id="key-publications"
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
              {areaPublications.map((pub, index) => (
                <PublicationCard key={pub.id} publication={pub} delay={index * 0.1} />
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
          id="research-team"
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
                <PersonCard key={member.id} person={member} delay={index * 0.1} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
