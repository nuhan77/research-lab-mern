
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  ArrowRight,
  BookOpen,
  Zap,
  Cpu,
  Radio,
  Bot,
  GitBranch,
  Award,
  Users,
  Layers,
} from "lucide-react";
import { ResearchIcon, type ResearchIconName } from "@/assets/svg/research-icons";
import researchAreas from "@/data/research-areas.json";

export function Research() {
  return (
    <>
      {/* Page Header */}
      <section
        className="py-12 lg:py-16 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
        aria-labelledby="page-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">
              Research
            </p>
            <h1
              id="page-title"
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
            >
              Interdisciplinary Research at the Smart Lab
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Our seven research areas converge to solve complex challenges
              in microfluidics, microactuation, energy harvesting, computer
              vision, machine learning, and applied innovation. Each area is
              led by dedicated faculty and supported by state-of-the-art
              facilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Research Areas Grid */}
      <section className="py-12 lg:py-16" aria-labelledby="areas-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-12"
          >
            <h2
              id="areas-title"
              className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight"
            >
              Our Research Areas
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchAreas.map((area, index) => (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="group relative bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 md:p-8 hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-6">
                  <ResearchIcon
                    name={area.svg as ResearchIconName}
                    size={80}
                    animated={true}
                    className="text-[var(--accent-primary)] group-hover:scale-105 transition-transform duration-300"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="font-serif text-xl md:text-2xl font-medium text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent-primary)] transition-colors">
                  {area.name}
                </h2>

                <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                  {area.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {area.keywords.slice(0, 5).map((keyword) => (
                    <span
                      key={keyword}
                      className="px-2.5 py-1 text-xs font-medium bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] rounded-full border border-[var(--border-primary)]"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/research/${area.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors group"
                >
                  Explore Research Area
                  <ChevronRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Research Statistics */}
      <section
        className="py-12 lg:py-16 bg-[var(--bg-secondary)]"
        aria-labelledby="stats-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="text-center"
            >
              <p className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--accent-primary)] tabular-nums">
                7
              </p>
              <p className="mt-2 text-[var(--text-secondary)] font-medium">
                Research Areas
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="text-center"
            >
              <p className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--accent-primary)] tabular-nums">
                8
              </p>
              <p className="mt-2 text-[var(--text-secondary)] font-medium">
                Active Projects
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="text-center"
            >
              <p className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--accent-primary)] tabular-nums">
                45
              </p>
              <p className="mt-2 text-[var(--text-secondary)] font-medium">
                Publications
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="text-center"
            >
              <p className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--accent-primary)] tabular-nums">
                4
              </p>
              <p className="mt-2 text-[var(--text-secondary)] font-medium">
                Collaborations
              </p>
            </motion.div>
          </div>

          <div className="text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200"
            >
              View All Projects
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Research Approach */}
      <section className="py-12 lg:py-16" aria-labelledby="approach-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-3 gap-12"
          >
            <div className="lg:col-span-2 space-y-8">
              <h2
                id="approach-title"
                className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight"
              >
                Our Research Approach
              </h2>

              <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
                <p className="text-lg leading-relaxed">
                  At NEXUS Lab, we believe that transformative research emerges
                  at the intersection of disciplines. Our approach combines
                  fundamental theoretical advances with practical, deployable
                  systems—always guided by scientific rigor, ethical
                  responsibility, and societal impact.
                </p>

                <p>
                  We organize our work around seven interconnected research
                  areas, each addressing critical challenges in intelligent
                  engineering. Cross-pollination between these areas drives
                  innovation: microfluidic platforms leverage our sensing
                  advances; actuation and control benefit from our AI models;
                  energy harvesting powers our autonomous devices; computer
                  vision sharpens our measurement systems; and all areas feed
                  into our hands-on training and innovation programs.
                </p>

                <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mt-8 mb-4">
                  Core Principles
                </h3>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Zap
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Interdisciplinary Convergence:</strong> Breaking
                      down silos between microfluidics, actuation, sensing,
                      AI, and energy.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <BookOpen
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Fundamental to Applied:</strong> From theoretical
                      breakthroughs to field-deployed systems.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <Cpu
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Edge Intelligence:</strong> Bringing AI to
                      resource-constrained devices and real-time systems.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <Radio
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Measurement-Driven:</strong> Grounding models in
                      physical reality through precision sensing.
                    </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <Bot
                      className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      <strong>Human-Centered:</strong> Designing technology
                      that augments human capability and addresses societal
                      needs.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">
                  Research Highlights
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Layers
                      className="w-6 h-6 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-medium text-[var(--text-primary)]">
                        Our Research Areas
                      </h4>
                      <p className="text-sm text-[var(--text-tertiary)]">
                        Seven interdisciplinary areas from microfluidics and
                        actuation to energy harvesting and AI
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GitBranch
                      className="w-6 h-6 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-medium text-[var(--text-primary)]">
                        45+ Peer-Reviewed Publications
                      </h4>
                      <p className="text-sm text-[var(--text-tertiary)]">
                        In top-tier venues: ICRA, IROS, CoRL, IEEE T-RO, T-PEL,
                        TIE, SenSys
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award
                      className="w-6 h-6 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-medium text-[var(--text-primary)]">
                        2 Patents Filed
                      </h4>
                      <p className="text-sm text-[var(--text-tertiary)]">
                        In robotics, power electronics, sensing, and embedded AI
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users
                      className="w-6 h-6 text-[var(--accent-primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-medium text-[var(--text-primary)]">
                        6 M.Sc. Graduates
                      </h4>
                      <p className="text-sm text-[var(--text-tertiary)]">
                        Now at leading universities and industry across
                        Bangladesh and abroad
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-12 lg:py-16 bg-[var(--bg-secondary)]"
        aria-labelledby="cta-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-3xl mx-auto"
          >
            <h2
              id="cta-title"
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-6"
            >
              Interested in Collaborating?
            </h2>

            <p className="text-[var(--text-secondary)] text-lg md:text-xl leading-relaxed mb-10">
              We welcome research collaborations with academic institutions,
              industry partners, and government agencies. Let's work together
              to advance the frontiers of intelligent systems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[var(--accent-primary)] text-[var(--bg-primary)] font-semibold rounded-lg hover:bg-[var(--accent-secondary)] transition-all duration-200"
              >
                Contact Us
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href="/join"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-[var(--border-secondary)] text-[var(--text-primary)] font-semibold rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200"
              >
                Join Our Lab
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
