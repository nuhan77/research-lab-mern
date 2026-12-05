import { motion } from "motion/react";
import {Link} from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowRight, ChevronRight, ExternalLink, Award, Users, FlaskConical, BookOpen, GitBranch } from "lucide-react";
import { HeroIllustration } from "@/assets/svg/hero-illustration";
import { ResearchIcon } from "@/assets/svg/research-icons";
import { labInfo } from "@/data/lab";
import { researchAreas } from "@/data/research";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";
import { people } from "@/data/people";
import { news } from "@/data/news";
import { LogoWordmark } from "@/assets/svg/logo";

const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
const featuredPublications = publications.filter(p => p.featured).slice(0, 3);
const latestNews = news.filter(n => n.featured).slice(0, 3);
const coreTeam = people.filter(p => p.category !== "Alumni" && p.featured).slice(0, 4);
const statItems = [
  { label: "Researchers", value: labInfo.stats.researchers, suffix: "+" },
  { label: "Publications", value: labInfo.stats.publications, suffix: "+" },
  { label: "Active Projects", value: labInfo.stats.projects, suffix: "+" },
  { label: "Collaborations", value: labInfo.stats.collaborations, suffix: "+" },
];

const researchIcons = {
  "intelligent-robotics": "robotics",
  "embedded-iot": "embedded",
  "intelligent-sensing": "sensing",
  "ai-ml": "ai",
  "power-renewable": "power",
} as const;

function StatCounter({ value, suffix }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          const duration = 1500;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(value * eased));
            if (progress < 1) requestAnimationFrame(animate);
            else setCount(value);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    const el = document.querySelector(`[data-stat="${value}"]`);
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <span className="font-mono text-4xl md:text-5xl lg:text-6xl font-semibold text-[var(--text-primary)] tabular-nums" data-stat={value}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}



export function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden" aria-labelledby="hero-title">
        <div className="relative mx-auto max-w-[1400px] px-4 md:px-">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Hero Content */}
            <div className="space-y-8 ">

              <motion.h1
                id="hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
                className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] text-[var(--text-primary)] tracking-tight text-balance"
              >
                Engineering Intelligent Systems
                <br />
                <span className="text-[var(--accent-primary)]">for a Sustainable Future</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
                className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-xl"
              >
                NEXUS Research Laboratory at Islamic University, Kushtia pioneers interdisciplinary research at the convergence of power electronics, embedded systems, AI, intelligent sensing, and renewable energy.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/join"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
                >
                  Join Our Lab
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
                <Link
                  to="/research"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
                >
                  Explore Research
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.4 }}
                className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-tertiary)]"
              >
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>IEEE PELS Achievement Award 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{labInfo.stats.researchers}+ Researchers</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{labInfo.stats.publications}+ Publications</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-primary)]">
                <HeroIllustration animated={true} className="w-full h-full" />
              </div>
              {/* Floating stat badges */}
              <div className="absolute -bottom-6 -left-6 md:-left-8 lg:-left-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-[var(--bg-primary)]/95 backdrop-blur-sm border border-[var(--border-primary)] rounded-xl p-4 md:p-6 shadow-xl min-w-[200px]"
                >
                  <p className="font-mono text-3xl md:text-4xl font-bold text-[var(--accent-primary)] tabular-nums">{labInfo.stats.researchers}</p>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">Active Researchers</p>
                </motion.div>
              </div>
              <div className="absolute -top-6 -right-6 md:-right-8 lg:-right-10">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="bg-[var(--bg-primary)]/95 backdrop-blur-sm border border-[var(--border-primary)] rounded-xl p-4 md:p-6 shadow-xl min-w-[200px] text-right"
                >
                  <p className="font-mono text-3xl md:text-4xl font-bold text-[var(--accent-primary)] tabular-nums">{labInfo.stats.publications}</p>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">Publications</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Research Areas Overview */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="research-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">Research Areas</p>
            <h2 id="research-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Interdisciplinary Research at the Nexus of Technology
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              Our five core research areas converge to solve complex challenges in autonomous systems, edge intelligence, precision sensing, machine learning, and sustainable energy.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchAreas.map((area, index) => (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 md:p-8 hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-6">
                  <ResearchIcon
                    name={researchIcons[area.id as keyof typeof researchIcons]}
                    size={72}
                    animated={true}
                    className="text-[var(--accent-primary)] group-hover:scale-105 transition-transform duration-300"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-medium text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent-primary)] transition-colors">
                  {area.title}
                </h3>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-6">{area.shortDescription}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {area.keywords.slice(0, 4).map((keyword) => (
                    <span key={keyword} className="px-2.5 py-1 text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] rounded-full border border-[var(--border-primary)]">
                      {keyword}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/research/${area.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors group"
                >
                  Learn More
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/research"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
            >
              View All Research Areas
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 lg:py-28" aria-labelledby="stats-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {statItems.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-center"
              >
                <StatCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-[var(--text-secondary)] font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="projects-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">Featured Projects</p>
              <h2 id="projects-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight">
                Ongoing Research Projects
              </h2>
            </motion.div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
            >
              View All Projects
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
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
                    <div className="text-center p-4">
                      <GitBranch className="w-12 h-12 mx-auto mb-3 text-[var(--accent-primary)]/50" aria-hidden="true" />
                      <p className="text-[var(--text-tertiary)]">Project Visualization</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      project.status === "Ongoing"
                        ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                        : "bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-primary)]"
                    }`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                    <span className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full">{project.category}</span>
                    <span>•</span>
                    <time dateTime={project.startDate}>{new Date(project.startDate).getFullYear()}–{project.endDate ? new Date(project.endDate).getFullYear() : "Present"}</time>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">{project.title}</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed line-clamp-3">{project.shortDescription}</p>
                  <div className="flex items-center gap-4 text-sm text-[var(--text-tertiary)] pt-2 border-t border-[var(--border-primary)]">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" aria-hidden="true" />
                      {project.teamMembers.length} members
                    </span>
                    <Link
                      to={`/projects/${project.id}`}
                      className="text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 font-medium flex items-center gap-1"
                    >
                      Details
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Investigator */}
      <section className="py-20 lg:py-28" aria-labelledby="pi-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-primary)]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center">
                      <Users className="w-12 h-12 text-[var(--accent-primary)]" aria-hidden="true" />
                    </div>
                    <p className="text-[var(--text-tertiary)]">Dr. Md. Jalal Uddin</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 md:-left-8 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-4 md:p-6 shadow-xl min-w-[220px]">
                <p className="font-mono text-3xl font-bold text-[var(--accent-primary)]">25+</p>
                <p className="text-sm text-[var(--text-secondary)]">Years Experience</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded-full text-sm font-medium text-[var(--accent-primary)]">
                Principal Investigator
              </div>
              <h2 id="pi-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight">
                Dr. Md. Jalal Uddin
              </h2>
              <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
                Professor, Department of Electrical and Electronic Engineering<br />
                Director, NEXUS Research Laboratory
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Dr. Md. Jalal Uddin leads NEXUS Lab with a vision to advance intelligent systems through interdisciplinary research. 
                His work spans power electronics, embedded systems, control, and renewable energy, with 45+ publications 
                and 2 patents.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/about#pi"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200"
                >
                  View Full Profile
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={labInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200"
                >
                  Personal Website
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Latest Publications */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="publications-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">Publications</p>
              <h2 id="publications-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight">
                Recent Publications
              </h2>
            </motion.div>
            <Link
              to="/publications"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
            >
              View All Publications
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-4">
            {featuredPublications.map((pub, index) => (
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
                    <h3 className="font-serif text-lg md:text-xl font-medium text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                      {pub.title}
                    </h3>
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
      </section>

      {/* Latest News */}
      <section className="py-20 lg:py-28" aria-labelledby="news-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">News & Events</p>
              <h2 id="news-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight">
                Latest Announcements
              </h2>
            </motion.div>
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
            >
              View All News
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4">
                      <Award className="w-12 h-12 mx-auto mb-3 text-[var(--accent-primary)]/50" aria-hidden="true" />
                      <p className="text-[var(--text-tertiary)]">News Image</p>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 text-xs font-medium bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <time className="text-sm text-[var(--text-tertiary)]" dateTime={item.date}>
                    {new Date(item.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </time>
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed line-clamp-2">{item.shortDescription}</p>
                  <Link
                    to={`/news/${item.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
                  >
                    Read More
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="team-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">People</p>
              <h2 id="team-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight">
                Our Research Team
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

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreTeam.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group text-center"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--bg-tertiary)] mb-4">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center">
                      <Users className="w-10 h-10 text-[var(--accent-primary)]" aria-hidden="true" />
                    </div>
                  </div>
                  {member.category === "Principal Investigator" && (
                    <div className="absolute -bottom-3 -right-3 bg-[var(--accent-primary)] text-white text-xs font-medium px-2 py-1 rounded-full">PI</div>
                  )}
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)]">{member.name}</h3>
                <p className="text-sm text-[var(--accent-primary)] font-medium">{member.position}</p>
                <p className="text-xs text-[var(--text-tertiary)] mt-1">{member.category}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Collaborators */}
      {/* <section className="py-20 lg:py-28" aria-labelledby="collaborators-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center mb-16"
          >
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">Collaborations</p>
            <h2 id="collaborators-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Institutional Affiliations & Partners
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-2xl mx-auto">
              We collaborate with leading universities, research institutes, and industry partners worldwide to advance the frontiers of science and technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {labInfo.affiliations.map((aff, index) => (
              <motion.div
                key={aff.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col items-center gap-2 p-6 opacity-60 hover:opacity-100 transition-opacity duration-300"
              >
                <div className="w-20 h-20 bg-[var(--bg-tertiary)] rounded-xl flex items-center justify-center">
                  <FlaskConical className="w-10 h-10 text-[var(--text-tertiary)]" aria-hidden="true" />
                </div>
                <p className="text-sm text-[var(--text-secondary)] text-center font-medium">{aff.name}</p>
                <p className="text-xs text-[var(--text-tertiary)] text-center">{aff.type}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      {/* <section className="py-20 lg:py-28 bg-[var(--navy-900)] text-white relative overflow-hidden" aria-labelledby="cta-title">
        <div className="absolute inset-0 bg-[var(--navy-950)]/50" aria-hidden="true" />
        <div className="absolute inset-0" aria-hidden="true">
          <HeroIllustration animated={true} className="w-full h-full opacity-10" style={{ filter: "invert(1)" }} />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-3xl mx-auto"
          >
            <LogoWordmark variant="light" height={48} className="mx-auto mb-8" aria-hidden="true" />
            <h2 id="cta-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-6">
              Ready to Join the Frontier of Research?
            </h2>
            <p className="text-[var(--warm-300)] text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
              We're looking for passionate researchers, engineers, and students to tackle the world's most challenging problems in robotics, AI, embedded systems, and sustainable energy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/join"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[var(--teal-400)] text-[var(--navy-950)] font-semibold rounded-lg hover:bg-[var(--teal-300)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--navy-900)]"
              >
                Explore Opportunities
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-[var(--warm-300)] text-[var(--warm-100)] font-semibold rounded-lg hover:bg-[var(--warm-800)] hover:border-[var(--teal-400)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--teal-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--navy-900)]"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section> */}
    </>
  );
}