import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ChevronLeft,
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
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { people } from "@/data/people";
import { publications } from "@/data/publications";
import { projects } from "@/data/projects";

export function PersonDetail() {
  const { personId } = useParams<{ personId: string }>();
  const person = people.find(p => p.id === personId);
  
  if (!person) return null;

  const personPublications = publications.filter((p) =>
    p.authors.some((author) => author.includes(person.name.split(/\s+/).pop() || person.name))
  );
  const personProjects = projects.filter(p => p.teamMembers.includes(person.id));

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
            <Link to="/people" className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Back to People
            </Link>
            <div className="flex items-start gap-6">
              <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-[var(--bg-tertiary)] shrink-0">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center">
                    <Users className="w-10 h-10 text-[var(--accent-primary)]" />
                  </div>
                </div>
                {person.category === "Principal Investigator" && (
                  <div className="absolute -bottom-3 -right-3 bg-[var(--accent-primary)] text-white text-xs font-medium px-2 py-1 rounded-full">PI</div>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-2">{person.category}</p>
                <h1 id="page-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight">{person.name}</h1>
                <p className="text-lg text-[var(--accent-primary)] font-medium mt-2">{person.position}</p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-[var(--text-tertiary)]">
                  {person.email && <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{person.email}</span>}
                  {person.phone && <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{person.phone}</span>}
                  {person.office && <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{person.office}</span>}
                </div>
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
                  <p>{person.biography}</p>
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
                    <a href={`mailto:${person.email}`} className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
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
                </div>
              </div>

              {/* Statistics */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24" style={{ top: '480px' }}>
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Statistics</h3>
                <dl className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 bg-[var(--bg-secondary)] rounded-xl">
                    <dt className="font-mono text-2xl font-bold text-[var(--accent-primary)]">{personPublications.length}</dt>
                    <dd className="text-xs text-[var(--text-tertiary)]">Publications</dd>
                  </div>
                  <div className="p-4 bg-[var(--bg-secondary)] rounded-xl">
                    <dt className="font-mono text-2xl font-bold text-[var(--accent-primary)]">{personProjects.length}</dt>
                    <dd className="text-xs text-[var(--text-tertiary)]">Projects</dd>
                  </div>
                  <div className="p-4 bg-[var(--bg-secondary)] rounded-xl">
                    <dt className="font-mono text-2xl font-bold text-[var(--accent-primary)]">{person.researchInterests.length}</dt>
                    <dd className="text-xs text-[var(--text-tertiary)]">Research Interests</dd>
                  </div>
                  <div className="p-4 bg-[var(--bg-secondary)] rounded-xl">
                    <dt className="font-mono text-2xl font-bold text-[var(--accent-primary)]">{person.awards.length}</dt>
                    <dd className="text-xs text-[var(--text-tertiary)]">Awards</dd>
                  </div>
                </dl>
              </div>

              {/* Supervised Students */}
              {person.supervisedStudents && person.supervisedStudents.length > 0 && (
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24" style={{ top: '680px' }}>
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Supervised Students</h3>
                  <div className="space-y-3">
                    {person.supervisedStudents.map(studentId => {
                      const student = people.find(p => p.id === studentId);
                      return student ? (
                        <Link key={student.id} to={`/people/${student.id}`} className="block p-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group">
                          <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">{student.name}</p>
                          <p className="text-xs text-[var(--text-tertiary)]">{student.position}</p>
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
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
                <motion.article
                  key={pub.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.05, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-6 hover:border-[var(--accent-primary)]/50 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 text-sm text-[var(--text-tertiary)] mb-2">
                        <span className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full font-medium">{pub.type}</span>
                        <span>•</span>
                        <time dateTime={pub.year.toString()}>{pub.year}</time>
                      </div>
                      <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">{pub.title}</h3>
                      <p className="text-[var(--text-secondary)] text-sm">{pub.journal}</p>
                    </div>
                    {pub.pdfAvailable && (
                      <Link to={`/publications/${pub.id}`} className="inline-flex items-center gap-1 px-4 py-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 border border-[var(--accent-primary)]/30 rounded-lg transition-colors shrink-0">
                        <BookOpen className="w-4 h-4" /> View Paper
                      </Link>
                    )}
                  </div>
                </motion.article>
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
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Users className="w-12 h-12 text-[var(--accent-primary)]/50" />
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${project.status === "Ongoing" ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20" : "bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-primary)]"}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                      <span className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full">{project.category}</span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">{project.title}</h3>
                    <Link to={`/projects/${project.id}`} className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80">View Project <ArrowRight className="w-3.5 h-3.5" /></Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}