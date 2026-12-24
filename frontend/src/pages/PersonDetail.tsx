import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Award,
  BookOpen,
  ExternalLink,
  Users,
  ArrowRight,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram, FaYoutube, FaWhatsapp, FaTelegram } from "react-icons/fa6";
import { usePerson, usePublications, useProjects } from "@/lib/useContent";
import { ContentImage } from "@/components/ContentImage";
import { PublicationCard } from "@/components/PublicationCard";
import { ProjectCard } from "@/components/ProjectCard";
import { gmailComposeUrl } from "@/lib/links";

export function PersonDetail() {
  const { personId } = useParams<{ personId: string }>();
  const person = usePerson(personId);
  const publications = usePublications();
  const projects = useProjects();

  if (!person) return null;

  const surname = person.name.split(/\s+/).pop() || person.name;
  const personPublications = publications.filter((p) =>
    Array.isArray(p.authors) && p.authors.some((author) => {
      const name = typeof author === "string" ? author : (author && typeof author === "object" && "name" in author ? String((author as { name: unknown }).name ?? "") : "");
      return name.includes(surname);
    })
  );
  const personProjects = projects.filter((p) => Array.isArray(p.teamMembers) && p.teamMembers.includes(person.id));

  return (
    <>
      {/* Page Header */}

{/* Page Header - Modern Person Profile Hero */}
<section
  className="relative overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
  aria-labelledby="page-title"
>
  {/* Subtle background decoration */}
  <div
    aria-hidden="true"
    className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[var(--accent-primary)]/[0.04] blur-3xl pointer-events-none"
  />

  <div className="relative mx-auto max-w-[1400px] px-4 md:px-8 py-16 lg:py-24">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="grid lg:grid-cols-[380px_1fr] gap-10 lg:gap-16 items-center"
    >
      {/* Large Profile Image */}
      <div className="relative mx-auto lg:mx-0 w-full max-w-[380px]">
        {/* Decorative background frame */}
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-[2rem] border border-[var(--accent-primary)]/20 rotate-3"
        />

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-[var(--bg-tertiary)] shadow-2xl">
          <ContentImage
            src={person.image}
            alt={person.name}
            imgClassName="h-full w-full object-cover"
            fallback={
              <div className="h-full w-full flex items-center justify-center">
                <Users className="w-20 h-20 text-[var(--accent-primary)]/40" />
              </div>
            }
          />

          {/* Bottom image gradient */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
        </div>

        {/* Principal Investigator Badge */}
        {person.category === "Principal Investigator" && (
          <div className="absolute -bottom-4 -right-3 flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] text-white px-5 py-3 shadow-lg">
            <Award className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide">
              Principal Investigator
            </span>
          </div>
        )}
      </div>

      {/* Profile Information */}
      <div className="min-w-0 text-center lg:text-left">
        {/* Category */}
        <div className="flex justify-center lg:justify-start mb-5">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--accent-primary)]/25 bg-[var(--accent-primary)]/[0.07] text-[var(--accent-primary)] text-xs font-semibold uppercase tracking-[0.15em]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
            {person.category}
          </span>
        </div>

        {/* Name */}
        <h1
          id="page-title"
          className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium text-[var(--text-primary)] tracking-tight leading-[1.08] break-words"
        >
          {person.name}
        </h1>

        {/* Position */}
        <p className="mt-5 text-lg md:text-xl text-[var(--accent-primary)] font-medium">
          {person.position}
        </p>

        {/* Research Stats */}
        <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 sm:gap-8" aria-label={`${person.name} research counts`}>
          <div className="text-center lg:text-left">
            <p className="font-serif text-3xl md:text-4xl font-medium text-[var(--accent-primary)] leading-none">
              {personProjects.length}
            </p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
              {personProjects.length === 1 ? "Project" : "Projects"}
            </p>
          </div>
          <div className="w-px h-12 bg-[var(--border-primary)]" aria-hidden="true" />
          <div className="text-center lg:text-left">
            <p className="font-serif text-3xl md:text-4xl font-medium text-[var(--accent-primary)] leading-none">
              {personPublications.length}
            </p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
              {personPublications.length === 1 ? "Publication" : "Publications"}
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-x-7 gap-y-4 text-sm text-[var(--text-tertiary)]">
          {person.email && (
            <a
              href={gmailComposeUrl(person.email)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[var(--accent-primary)] transition-colors"
            >
              <Mail className="w-4 h-4 text-[var(--accent-primary)]" />
              {person.email}
            </a>
          )}

          {person.phone && (
            <span className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4 text-[var(--accent-primary)]" />
              {person.phone}
            </span>
          )}

          {person.office && (
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[var(--accent-primary)]" />
              {person.office}
            </span>
          )}
        </div>

        {/* Profile accent line */}
        <div className="mt-10 flex justify-center lg:justify-start">
          <div className="h-1 w-20 rounded-full bg-[var(--accent-primary)]" />
        </div>
      </div>
    </motion.div>
  </div>
</section>


      {/* Main Content */}
      <section className="py-20 lg:py-28" aria-labelledby="bio-title">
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
                <h2 id="bio-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-6">
                  Biography
                </h2>
                <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
                  <p className="text-justify text-lg">{person.biography}</p>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">Research Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {person.researchInterests.map((interest, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="px-4 py-2 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-secondary)]"
                    >
                      {interest}
                    </motion.span>
                  ))}
                </div>
              </div>

              {person.education.length > 0 && (
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6 flex items-center gap-3">
                    <GraduationCap className="w-6 h-6 text-[var(--accent-primary)]" />
                    Education
                  </h3>
                  <dl className="space-y-6">
                    {person.education.map((edu, index) => (
                      <div key={index} className="border-l-2 border-[var(--accent-primary)] pl-6">
                        <dt className="font-medium text-[var(--text-primary)]">{edu.degree}</dt>
                        <dd className="text-[var(--text-secondary)]">{edu.institution}</dd>
                        <dd className="text-sm text-[var(--text-tertiary)]">
                          {edu.year}{(edu as { status?: string }).status ? ` (${(edu as { status?: string }).status})` : ""}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {person.experience.length > 0 && (
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6 flex items-center gap-3">
                    <Briefcase className="w-6 h-6 text-[var(--accent-primary)]" />
                    Professional Experience
                  </h3>
                  <dl className="space-y-6">
                    {person.experience.map((exp, index) => (
                      <div key={index} className="border-l-2 border-[var(--accent-primary)] pl-6">
                        <dt className="font-medium text-[var(--text-primary)]">{exp.role}</dt>
                        <dd className="text-[var(--text-secondary)]">{exp.institution}</dd>
                        <dd className="text-sm text-[var(--text-tertiary)]">{exp.period}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {person.awards.length > 0 && (
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6 flex items-center gap-3">
                    <Award className="w-6 h-6 text-[var(--accent-primary)]" />
                    Awards & Honors
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {person.awards.map((award, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-5"
                      >
                        <p className="text-[var(--text-secondary)]">{award}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-8">
              {/* Contact & Links */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Contact & Links</h3>
                <div className="space-y-3">
                  {person.email && (
                    <a href={gmailComposeUrl(person.email)} target="_blank" rel="noopener noreferrer" aria-label={`Compose an email to ${person.name} in Gmail (opens in a new tab)`} className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <Mail className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">Email</span>
                    </a>
                  )}
                  {person.googleScholar && (
                    <a href={person.googleScholar} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <GraduationCap className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">Google Scholar</span>
                    </a>
                  )}
                  {person.orcid && (
                    <a href={`https://orcid.org/${person.orcid}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <Award className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">ORCID</span>
                    </a>
                  )}
                  {person.researchGate && (
                    <a href={person.researchGate} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <BookOpen className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">ResearchGate</span>
                    </a>
                  )}
                  {person.linkedin && (
                    <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <FaLinkedin  className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">LinkedIn</span>
                    </a>
                  )}
                  {person.github && (
                    <a href={person.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <FaGithub  className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">GitHub</span>
                    </a>
                  )}
                  {person.website && (
                    <a href={person.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <ExternalLink className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">Personal Website</span>
                    </a>
                  )}
                  {person.facebook && (
                    <a href={person.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <FaFacebook className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">Facebook</span>
                    </a>
                  )}
                  {person.instagram && (
                    <a href={person.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <FaInstagram className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">Instagram</span>
                    </a>
                  )}
                  {person.youtube && (
                    <a href={person.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <FaYoutube className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">YouTube</span>
                    </a>
                  )}
                  {person.whatsapp && (
                    <a href={person.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <FaWhatsapp className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">WhatsApp</span>
                    </a>
                  )}
                  {person.telegram && (
                    <a href={person.telegram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <FaTelegram className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--text-primary)]">Telegram</span>
                    </a>
                  )}
                </div>
              </div>

            </aside>
          </motion.div>
        </div>
      </section>

      {/* Publications */}
      {personPublications.length > 0 && (
        <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="pub-title">
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mb-12"
            >
              <h2 id="pub-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
                Publications
              </h2>
              <p className="text-[var(--text-secondary)]">Selected publications by {person.name}.</p>
            </motion.div>

            <div className="space-y-4">
              {personPublications.slice(0, 10).map((pub, index) => (
                <PublicationCard key={pub.id} publication={pub} delay={index * 0.05} />
              ))}
            </div>

            {personPublications.length > 10 && (
              <div className="text-center mt-8">
                <Link to="/publications" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80">
                  View All Publications
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Projects */}
      {personProjects.length > 0 && (
        <section className="py-20 lg:py-28" aria-labelledby="proj-title">
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mb-12"
            >
              <h2 id="proj-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
                Projects
              </h2>
              <p className="text-[var(--text-secondary)]">Projects {person.name} is involved in.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {personProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} delay={index * 0.1} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}