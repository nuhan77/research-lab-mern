import { motion } from "motion/react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import {
  ArrowRight, Award, BookOpen, Bot, Cpu, GitBranch, Layers, Radio,
  Users, Zap,
} from "lucide-react";
import { ResearchAreaCard } from "@/components/ResearchAreaCard";
import WorkspaceIllustration from "@/components/WorkspaceIllustration";
import { useResearchAreas } from "@/lib/useContent";

const ease: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

const statistics = [
  { value: "7", label: "Research areas" },
  { value: "8", label: "Active projects" },
  { value: "45+", label: "Publications" },
  { value: "4", label: "Collaborations" },
];

const principles = [
  {
    icon: Zap,
    title: "Interdisciplinary convergence",
    description: "Connecting microfluidics, actuation, sensing, artificial intelligence, and energy to solve challenges across traditional boundaries.",
  },
  {
    icon: BookOpen,
    title: "From fundamentals to application",
    description: "Taking ideas from theoretical foundations through experiments and into practical, deployable systems.",
  },
  {
    icon: Cpu,
    title: "Edge intelligence",
    description: "Developing intelligent methods for resource-constrained devices and real-time engineering applications.",
  },
  {
    icon: Radio,
    title: "Measurement-driven discovery",
    description: "Grounding models and decisions in physical reality through careful sensing, observation, and validation.",
  },
  {
    icon: Bot,
    title: "Human-centered innovation",
    description: "Creating technology that augments human capability and responds to meaningful societal needs.",
  },
];

const highlights = [
  {
    icon: Layers,
    title: "Seven connected research areas",
    description: "A connected portfolio spanning microfluidics, actuation, energy harvesting, sensing, computer vision, and intelligent systems.",
  },
  {
    icon: GitBranch,
    title: "45+ peer-reviewed publications",
    description: "Research published in venues including ICRA, IROS, CoRL, IEEE T-RO, T-PEL, TIE, and SenSys.",
  },
  {
    icon: Award,
    title: "2 patents filed",
    description: "Intellectual property activity across robotics, power electronics, sensing, and embedded AI.",
  },
  {
    icon: Users,
    title: "6 M.Sc. graduates",
    description: "Graduates now contributing to universities and industry in Bangladesh and abroad.",
  },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
      {children}
    </p>
  );
}

export function Research() {
  const researchAreas = useResearchAreas();

  return (
    <main className="overflow-hidden bg-[var(--bg-primary)]">
      {/* Hero: copy on the left, animated workspace illustration on the right */}
      <section className="relative isolate border-b border-[var(--border-primary)] bg-[var(--bg-secondary)]" aria-labelledby="page-title">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[var(--accent-primary)]/[0.07] blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 h-[26rem] w-[26rem] rounded-full bg-[var(--accent-primary)]/[0.05] blur-3xl" />

        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-4 py-14 sm:px-6 md:px-8 lg:min-h-[620px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease }}
            className="relative z-10 max-w-2xl"
          >
            <h1 id="page-title" className="max-w-2xl font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl xl:text-7xl">
              Interdisciplinary research for <span className="text-[var(--accent-primary)]">intelligent systems.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
              At Smart Lab, our research brings together microfluidics, microactuation, energy harvesting, computer vision, machine learning, and applied innovation to address complex engineering challenges.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#research-areas" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--accent-primary)]/15 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl">
                Explore research areas <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link to="/projects" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border-secondary)] bg-[var(--bg-primary)]/70 px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]">
                View projects
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[var(--text-tertiary)]">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />Seven connected research areas</span>
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />Fundamental and applied research</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 18 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
            className="relative mx-auto w-full max-w-[620px] lg:max-w-none"
          >
            <motion.div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-[var(--accent-primary)]/[0.08] blur-3xl" animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.55, 0.85, 0.55] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
            <motion.div className="relative" animate={{ y: [0, -7, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
              <WorkspaceIllustration className="mx-auto w-full max-h-[75vh] drop-shadow-[0_24px_45px_rgba(0,0,0,0.08)]" intensity={0.7} speed={0.9} ariaLabel="Animated illustration of a collaborative research workspace" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Research areas cards */}
      <section id="research-areas" className="scroll-mt-24 py-16 sm:py-20 lg:py-24" aria-labelledby="areas-title">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease }}
            className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-2xl">
              <SectionEyebrow>Explore what we do</SectionEyebrow>
              <h2 id="areas-title" className="font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">Our research areas</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-secondary)]">
                Each area brings a distinct perspective to intelligent engineering. Together, they create opportunities for research that moves between theory, experimentation, and real-world application.
              </p>
            </div>
            <p className="shrink-0 text-sm font-medium text-[var(--text-tertiary)]">
              01 <span className="mx-2 text-[var(--accent-primary)]">/</span> 07 research themes
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {researchAreas.map((area, index) => (
              <ResearchAreaCard key={area.id} area={area} delay={index * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* Statistics: refreshed layout immediately after the research cards */}
      <section className="border-y border-[var(--border-primary)] bg-[var(--bg-secondary)] py-14 sm:py-16 lg:py-20" aria-labelledby="stats-title">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.6, ease }} className="mb-9 max-w-2xl">
            <SectionEyebrow>Research at a glance</SectionEyebrow>
            <h2 id="stats-title" className="font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl">Research with measurable momentum.</h2>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {statistics.map((stat, index) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, delay: index * 0.08, ease }} className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-5 shadow-sm sm:p-7">
                <p className="font-mono text-4xl font-semibold tracking-tight text-[var(--accent-primary)] sm:text-5xl lg:text-6xl">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-[var(--text-secondary)] sm:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-9 flex justify-start">
            <Link to="/projects" className="group inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--text-primary)]">
              Discover our projects <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Research approach and highlights */}
      <section className="py-16 sm:py-20 lg:py-24" aria-labelledby="approach-title">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-4 sm:px-6 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, ease }}>
            <SectionEyebrow>How we work</SectionEyebrow>
            <h2 id="approach-title" className="max-w-2xl font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Connecting disciplines. Turning ideas into impact.
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
              At Smart Lab, transformative research emerges at the intersection of disciplines. We combine fundamental theoretical advances with practical, deployable systems, guided by scientific rigor, ethical responsibility, and societal impact.
            </p>
            <p className="mt-4 max-w-3xl leading-8 text-[var(--text-secondary)]">
              Our seven research areas are connected by shared methods and challenges. Microfluidic platforms benefit from advances in sensing; actuation and control can draw on intelligent models; energy harvesting supports autonomous devices; and computer vision strengthens measurement systems. This exchange helps our work move beyond individual disciplines.
            </p>

            <div className="mt-10">
              <h3 className="mb-5 font-serif text-xl font-medium text-[var(--text-primary)] sm:text-2xl">Principles that guide our work</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {principles.map((principle, index) => {
                  const Icon = principle.icon;
                  return (
                    <motion.div key={principle.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.06, ease }} className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h4 className="font-semibold text-[var(--text-primary)]">{principle.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{principle.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.aside initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: 0.08, ease }} className="h-fit rounded-3xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-6 sm:p-8 lg:sticky lg:top-24" aria-labelledby="highlights-title">
            <SectionEyebrow>Selected outcomes</SectionEyebrow>
            <h3 id="highlights-title" className="font-serif text-2xl font-medium tracking-tight text-[var(--text-primary)] sm:text-3xl">Research highlights</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
              A snapshot of the lab&apos;s research activity, scholarly output, and student development.
            </p>
            <div className="mt-7 divide-y divide-[var(--border-primary)]">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-primary)] text-[var(--accent-primary)] shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[var(--text-primary)]">{item.title}</h4>
                      <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="relative isolate overflow-hidden border-t border-[var(--border-primary)] bg-[var(--bg-secondary)] py-16 sm:py-20 lg:py-24" aria-labelledby="cta-title">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--accent-primary)]/[0.08] blur-3xl" />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, ease }} className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-8">
          <SectionEyebrow>Work with us</SectionEyebrow>
          <h2 id="cta-title" className="mx-auto max-w-3xl font-serif text-3xl font-medium tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Have a challenge worth exploring together?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            We welcome research collaborations with academic institutions, industry partners, and government agencies. Let&apos;s work together to advance the frontiers of intelligent systems.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--accent-primary)]/15 transition duration-200 hover:-translate-y-0.5">
              Discuss a collaboration <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/join" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-7 py-3 text-sm font-semibold text-[var(--text-primary)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]">
              Join our lab
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

export default Research;
