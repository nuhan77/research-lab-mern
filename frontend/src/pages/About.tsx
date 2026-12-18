import { motion } from "motion/react";
import { Award, GraduationCap, Briefcase, Medal, MapPin, Mail, Phone, ExternalLink, ChevronRight } from "lucide-react";
import { usePeople, useSettings, useAbout } from "@/lib/useContent";
import { ContentImage } from "@/components/ContentImage";

export function About() {
  const people = usePeople();
  const settings = useSettings();
  const about = useAbout();
  const pi = people.find(p => p.category === "Principal Investigator");
  const faculty = people.filter(p => p.category === "Faculty Members");
  const awards = pi?.awards || [];
  const education = pi?.education || [];
  const experience = pi?.experience || [];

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
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">About Smart Lab</p>
            <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight">
              Advancing the Frontiers of Intelligent Systems
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28" aria-labelledby="mission-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 id="mission-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-6">
                  Mission & Vision
                </h2>
                <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
                  <p className="text-lg leading-relaxed text-justify">{about.mission}</p>
                  <p className="text-lg leading-relaxed text-justify">{about.vision}</p>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">Research Philosophy</h3>
                <div className="prose prose-[var(--text-secondary)] max-w-none space-y-4">
                  <p>{about.philosophy}</p>
                </div>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="space-y-8"
            >
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6">
                <h4 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Laboratory Info</h4>
                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Location</dt>
                      <dd className="text-[var(--text-tertiary)]">{settings.location}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Email</dt>
                      <dd className="text-[var(--text-tertiary)]"><a href={`mailto:${settings.email}`} className="hover:text-[var(--accent-primary)]">{settings.email}</a></dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Phone</dt>
                      <dd className="text-[var(--text-tertiary)]">{settings.phone}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Established</dt>
                      <dd className="text-[var(--text-tertiary)]">{settings.established}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded-2xl p-6">
                <h4 className="font-serif text-lg font-medium text-[var(--accent-primary)] mb-3">Join Our Lab</h4>
                <p className="text-[var(--text-secondary)] text-sm mb-4">We're always looking for talented researchers and students.</p>
                <a href="/join" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80">
                  Explore Opportunities
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="history-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-4xl"
          >
            <h2 id="history-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-8">
              Our History
            </h2>
            <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
              <p>{about.history}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Principal Investigator */}
      <section className="py-20 lg:py-28" aria-labelledby="pi-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start"
          >
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-primary)] sticky top-24">
                <ContentImage
                  src={pi?.image}
                  alt={pi?.name ?? "Principal Investigator"}
                  imgClassName="h-full w-full object-cover"
                  fallback={
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center">
                        <GraduationCap className="w-12 h-12 text-[var(--accent-primary)]" aria-hidden="true" />
                      </div>
                      <p className="font-serif text-xl font-medium text-[var(--text-primary)]">{pi?.name}</p>
                      <p className="text-sm text-[var(--text-tertiary)]">{pi?.position}</p>
                    </div>
                  }
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 mx-auto mt-8 max-w-xs bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-4 shadow-xl">
                <p className="font-mono text-3xl font-bold text-[var(--accent-primary)] text-center">15+</p>
                <p className="text-sm text-[var(--text-secondary)] text-center mt-1">Years Experience</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded-full text-sm font-medium text-[var(--accent-primary)]">
                Principal Investigator
              </div>
              <h2 id="pi-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight">
                {pi?.name}
              </h2>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                {pi?.position}
              </p>
              <div className="prose prose-[var(--text-secondary)] max-w-none space-y-4">
                <p>{pi?.biography}</p>
              </div>

              {/* Contact Links */}
              <div className="flex flex-wrap gap-4 pt-4 border-t border-[var(--border-primary)]">
                {pi?.email && (
                  <a href={`mailto:${pi.email}`} className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Email
                  </a>
                )}
                {pi?.googleScholar && (
                  <a href={pi.googleScholar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200">
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    Google Scholar
                  </a>
                )}
                {pi?.github && (
                  <a href={pi.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200">
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PI Education & Experience */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="pi-education-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-2 gap-12"
          >
            <div>
              <h3 id="pi-education-title" className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6 flex items-center gap-3">
                <GraduationCap className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />
                Education
              </h3>
              <dl className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="border-l-2 border-[var(--accent-primary)] pl-6">
                    <dt className="font-medium text-[var(--text-primary)]">{edu.degree}</dt>
                    <dd className="text-[var(--text-secondary)]">{edu.institution}</dd>
                    <dd className="text-sm text-[var(--text-tertiary)]">
                      {edu.year}
                      {(edu as { status?: string }).status ? ` (${(edu as { status?: string }).status})` : ""}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6 flex items-center gap-3">
                <Briefcase className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />
                Professional Experience
              </h3>
              <dl className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-[var(--accent-primary)] pl-6">
                    <dt className="font-medium text-[var(--text-primary)]">{exp.role}</dt>
                    <dd className="text-[var(--text-secondary)]">{exp.institution}</dd>
                    <dd className="text-sm text-[var(--text-tertiary)]">{exp.period}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>

          {/* Awards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-16"
          >
            <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6 flex items-center gap-3">
              <Medal className="w-6 h-6 text-[var(--accent-primary)]" aria-hidden="true" />
              Awards & Honors
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {awards.map((award, index) => (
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
          </motion.div>
        </div>
      </section>

      {/* Faculty Members */}
      <section className="py-20 lg:py-28" aria-labelledby="faculty-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-12"
          >
            <h2 id="faculty-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Faculty Members
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-2xl mx-auto text-justify">
              Our affiliated faculty members bring diverse expertise across electrical engineering, computer science, and applied physics.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faculty.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="relative w-20 h-20 rounded-xl bg-[var(--bg-tertiary)] shrink-0 overflow-hidden">
                    <ContentImage
                      src={member.image}
                      alt={member.name}
                      imgClassName="h-full w-full object-cover"
                      fallback={<GraduationCap className="w-8 h-8 text-[var(--accent-primary)]" aria-hidden="true" />}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">{member.name}</h3>
                    <p className="text-sm text-[var(--accent-primary)] font-medium">{member.position}</p>
                    <p className="text-sm text-[var(--text-tertiary)] mt-1 line-clamp-2">{member.biography}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[var(--border-primary)] flex items-center gap-2 text-sm text-[var(--text-tertiary)]">
                  <Award className="w-4 h-4" aria-hidden="true" />
                  <span>{member.awards.length} Awards</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* University Info */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="university-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 id="university-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight mb-6">
              Islamic University, Kushtia
            </h2>
            <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
              <p>
                Islamic University, Kushtia is a public university established in 1996 and 
                one of the oldest public universities in Bangladesh. Located in Kushtia city, 
                the university is committed to research-driven education and offers strong 
                undergraduate and graduate programs across engineering, science, and 
                applied disciplines.
              </p>
              <p>
                The Department of Electrical and Electronic Engineering (EEE) offers B.Sc. Hons and M.Sc. 
                programs with specializations in power systems, electronics, telecommunications, 
                and control systems. The department houses well-equipped laboratories, including 
                Smart Lab, and maintains strong collaborations with industry 
                and national research institutions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Affiliations */}
      <section className="py-20 lg:py-28" aria-labelledby="affiliations-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-16"
          >
            <h2 id="affiliations-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Institutional Affiliations & Partners
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-2xl mx-auto text-justify">
              We collaborate with leading universities, research institutes, and industry partners worldwide.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {settings.affiliations.map((aff, index) => (
              <motion.div
                key={aff.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col items-center gap-2 p-6 opacity-60 hover:opacity-100 transition-opacity duration-300"
              >
                <div className="w-20 h-20 bg-[var(--bg-tertiary)] rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-10 h-10 text-[var(--text-tertiary)]" aria-hidden="true" />
                </div>
                <p className="text-sm text-[var(--text-secondary)] text-center font-medium">{aff.name}</p>
                <p className="text-xs text-[var(--text-tertiary)] text-center">{aff.type}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}