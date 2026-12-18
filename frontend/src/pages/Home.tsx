import { motion } from "motion/react";
import {Link} from "react-router-dom";
import { useState, useEffect } from "react";
import { ArrowRight, ChevronRight, Award, Users, BookOpen } from "lucide-react";
import { PersonCard } from "@/components/PersonCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ResearchAreaCard } from "@/components/ResearchAreaCard";
import { HeroIllustration } from "@/assets/svg/hero-illustration";
import { PublicationCard } from "@/components/PublicationCard";
import { NewsCard } from "@/components/NewsCard";
import { ContentImage } from "@/components/ContentImage";
import { useProjects, usePublications, usePeople, useNews, useResearchAreas, useSettings, useHome } from "@/lib/useContent";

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
  const projects = useProjects();
  const publications = usePublications();
  const people = usePeople();
  const news = useNews();
  const researchAreas = useResearchAreas();
  const settings = useSettings();
  const home = useHome();
  const principalInvestigator = people.find((p) => p.category === "Principal Investigator");
  const featuredResearchAreas = researchAreas.filter(a => a.featured).slice(0, 3);
  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);
  const featuredPublications = publications.filter(p => p.featured).slice(0, 3);
  const latestNews = news.filter(n => n.featured).slice(0, 3);
  const coreTeam = people.filter(p => p.category !== "Alumni" && p.featured).slice(0, 4);
  const statItems = [
    { label: "Researchers", value: settings.stats.researchers, suffix: "+" },
    { label: "Publications", value: settings.stats.publications, suffix: "+" },
    { label: "Active Projects", value: settings.stats.projects, suffix: "+" },
    { label: "Collaborations", value: settings.stats.collaborations, suffix: "+" },
  ];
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
                Smart Lab at Islamic University, Kushtia pioneers interdisciplinary research at the convergence of power electronics, embedded systems, AI, intelligent sensing, and renewable energy.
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
                  <span>{settings.stats.researchers}+ Researchers</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{settings.stats.publications}+ Publications</span>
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
                <ContentImage
                  src={home.heroImage}
                  alt="Smart Lab research"
                  loading="eager"
                  imgClassName="h-full w-full object-cover"
                  fallback={<HeroIllustration animated={true} className="w-full h-full" />}
                />
              </div>
              {/* Floating stat badges */}
              <div className="absolute -bottom-6 -left-6 md:-left-8 lg:-left-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="bg-[var(--bg-primary)]/95 backdrop-blur-sm border border-[var(--border-primary)] rounded-xl p-4 md:p-6 shadow-xl min-w-[200px]"
                >
                  <p className="font-mono text-3xl md:text-4xl font-bold text-[var(--accent-primary)] tabular-nums">{settings.stats.researchers}</p>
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
                  <p className="font-mono text-3xl md:text-4xl font-bold text-[var(--accent-primary)] tabular-nums">{settings.stats.publications}</p>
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
              Interdisciplinary Research at the Smart Lab
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed text-justify">
              Our seven research areas converge to solve complex challenges in microfluidics, microactuation, energy harvesting, computer vision, machine learning, and hands-on innovation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredResearchAreas.map((area, index) => (
              <ResearchAreaCard
                key={area.id}
                area={area}
                delay={index * 0.1}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/research"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
            >
              See More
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
              <ProjectCard
                key={project.id}
                project={project}
                delay={index * 0.1}
              />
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
              <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-primary)] relative">
                <ContentImage
                  src={principalInvestigator?.image}
                  alt={principalInvestigator?.name ?? "Principal Investigator"}
                  imgClassName="h-full w-full object-cover"
                  fallback={
                    <div className="text-center p-8">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center">
                        <Users className="w-12 h-12 text-[var(--accent-primary)]" aria-hidden="true" />
                      </div>
                      <p className="text-[var(--text-tertiary)]">Dr. Md. Jalal Uddin</p>
                    </div>
                  }
                />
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
                Director, Smart Lab
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed text-justify">
                Dr. Md. Jalal Uddin leads Smart Lab with a vision to advance intelligent systems through interdisciplinary research. 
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
              <PublicationCard key={pub.id} publication={pub} delay={index * 0.1} />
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
              to="/news-and-events"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
            >
              View All News
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((item, index) => (
              <NewsCard key={item.id} news={item} delay={index * 0.1} />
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
              <PersonCard
                key={member.id}
                person={member}
                delay={index * 0.1}
              />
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
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed max-w-2xl mx-auto text-justify">
              We collaborate with leading universities, research institutes, and industry partners worldwide to advance the frontiers of science and technology.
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
            <p className="text-[var(--warm-300)] text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto text-justify">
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