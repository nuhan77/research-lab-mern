import { motion } from "motion/react";
import { ArrowRight, Users, Award, BookOpen, CheckCircle, Clock, Mail, MapPin, Calendar } from "lucide-react";
import { useResearchAreas } from "@/lib/useContent";

const positions = [
  {
    id: "masters",
    title: "Master's Thesis Projects",
    icon: BookOpen,
    description: "Thesis-based M.Sc. projects aligned with ongoing lab research.",
    requirements: [
      "B.Sc. in EEE, CS, or related field (CGPA ≥ 3.3/4.0)",
      "Relevant coursework in target research area",
      "Programming skills (Python, C++, or MATLAB)",
    ],
    benefits: [
      "Tuition scholarship (partial/full based on merit)",
      "Monthly stipend (BDT 15,000–25,000)",
      "Access to all lab facilities",
      "Co-authorship on publications",
      "Industry networking opportunities",
    ],
    duration: "1.5–2 years",
    applicationDeadline: "Semester-based (Jan/Jul intake)",
    howToApply: "Contact potential supervisors directly with CV and transcript. Formal application through the Islamic University, Kushtia graduate admissions office.",
  },
  {
    id: "hons",
    title: "Hons Student Research",
    icon: Award,
    description: "Research projects and final-year theses for 4th-year B.Sc. Hons students.",
    requirements: [
      "Currently enrolled in B.Sc. Hons EEE/CS (3rd year or above)",
      "CGPA ≥ 3.2/4.0",
      "Strong interest in research",
      "Basic programming skills",
    ],
    benefits: [
      "Mentorship by Master's students and faculty",
      "Access to lab equipment and software",
      "Certificate of completion",
      "Letter of recommendation",
      "Pathway to M.Sc. graduate studies",
    ],
    duration: "3–6 months (summer or semester)",
    applicationDeadline: "Rolling basis",
    howToApply: "Email CV and brief statement of interest to smart-lab@iu.ac.bd",
  },
  {
    id: "visiting",
    title: "Visiting Researchers",
    icon: Users,
    description: "Short-term visits for established researchers and faculty from other institutions.",
    requirements: [
      "Ph.D. holder with active research program",
      "Alignment with lab's research areas",
      "Institutional support/leave approval",
    ],
    benefits: [
      "Desk space and lab access",
      "Collaboration with lab members",
      "Access to HPC and experimental facilities",
      "Seminar presentation opportunity",
      "Accommodation assistance",
    ],
    duration: "1–12 months",
    applicationDeadline: "At least 3 months before intended start",
    howToApply: "Email collaboration proposal, CV, and host preference to jalal.uddin@eee.iu.ac.bd",
  },
];

const desiredSkills = [
  { category: "Programming", skills: ["Python (PyTorch, TensorFlow, JAX)", "C/C++ (ROS 2, embedded)", "MATLAB/Simulink", "Rust (emerging)"] },
  { category: "Hardware & Embedded", skills: ["ARM Cortex-M / RISC-V", "FPGA (Vivado, Verilog)", "PCB Design (KiCad, Altium)", "Soldering & Assembly"] },
  { category: "Robotics & Control", skills: ["ROS 2 / ROS", "MoveIt 2, Nav2", "Model Predictive Control", "Reinforcement Learning"] },
  { category: "ML & AI", skills: ["Deep Learning (CNN, RNN, Transformer)", "Reinforcement Learning", "Probabilistic ML", "TinyML / Edge AI"] },
  { category: "Signal Processing", skills: ["Digital Signal Processing", "Sensor Fusion", "Estimation Theory", "System Identification"] },
  { category: "Power Electronics", skills: ["GaN/SiC Device Characterization", "Converter Topologies", "Magnetics Design", "Thermal Management"] },
];

const researchExpectations = [
  "Publish in top-tier venues (ICRA, IROS, CoRL, IEEE T-RO, T-PEL, TIE, SenSys, etc.)",
  "Contribute to open-source software and hardware projects",
  "Present work at international conferences and workshops",
  "Collaborate across research areas within the lab",
  "Mentor junior students and contribute to lab culture",
  "Maintain high standards of research integrity and reproducibility",
  "Engage in interdisciplinary projects and industry partnerships",
];

export function Join() {
  const researchAreas = useResearchAreas();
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
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">Join Our Lab</p>
            <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Research Opportunities at Smart Lab
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              We're looking for passionate researchers, engineers, and students to tackle the world's most challenging problems 
              in robotics, AI, embedded systems, sensing, and sustainable energy. Position details, benefits, and 
              funding amounts listed below are placeholder content for demonstration purposes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who Can Apply */}
      <section className="py-20 lg:py-28" aria-labelledby="who-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          >
            <div>
              <h2 id="who-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-6">
                Who Can Apply
              </h2>
              <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
                <p className="text-lg leading-relaxed">
                  We welcome applications from talented individuals worldwide who share our passion for advancing 
                  intelligent systems through interdisciplinary research.
                </p>
                <p>
                  <strong>We particularly encourage applications from:</strong>
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" /> M.Sc. students in Electrical and Electronic Engineering, Computer Science, Physics, Applied Mathematics, or related fields</li>
                  <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" /> B.Sc. Hons students in their 3rd/4th year seeking research experience</li>
                  <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" /> Visiting faculty and researchers from partner institutions</li>
                  <li className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" /> Industry professionals seeking research sabbaticals</li>
                </ul>
                <p>
                  We are committed to fostering a diverse and inclusive research environment. Candidates from underrepresented 
                  groups in STEM are strongly encouraged to apply.
                </p>
              </div>
            </div>

            <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-8 sticky top-24">
              <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-6">Research Areas with Openings</h3>
              <div className="space-y-3">
                {researchAreas.map((area) => (
                  <div key={area.id} className="p-4 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-primary)]">
                    <h4 className="font-medium text-[var(--text-primary)]">{area.name}</h4>
                    <p className="text-sm text-[var(--text-tertiary)] mt-1">{area.shortDescription}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Available Positions */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="positions-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-12"
          >
            <h2 id="positions-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Available Positions
            </h2>
            <p className="text-[var(--text-secondary)]">Explore our current research opportunities across all career stages.</p>
          </motion.div>

          <div className="space-y-8">
            {positions.map((pos, index) => (
              <motion.article
                key={pos.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 transition-all duration-300"
              >
                <div className="p-6 md:p-8">
                  <div className="flex items-start gap-6 md:gap-8">
                    <div className="w-16 h-16 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                      <pos.icon className="w-8 h-8 text-[var(--accent-primary)]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">{pos.title}</h3>
                        <span className="px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm font-medium">Open</span>
                      </div>
                      <p className="text-[var(--text-secondary)] leading-relaxed mb-6 text-justify">{pos.description}</p>
                      
                      <div className="grid md:grid-cols-3 gap-6 mb-6">
                        <div>
                          <h4 className="font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2"><Clock className="w-4 h-4 text-[var(--accent-primary)]" /> Duration</h4>
                          <p className="text-[var(--text-secondary)]">{pos.duration}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2"><Calendar className="w-4 h-4 text-[var(--accent-primary)]" /> Deadline</h4>
                          <p className="text-[var(--text-secondary)]">{pos.applicationDeadline}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2"><Award className="w-4 h-4 text-[var(--accent-primary)]" /> Requirements</h4>
                          <ul className="text-[var(--text-secondary)] text-sm space-y-1">
                            {pos.requirements.slice(0, 2).map((req, i) => <li key={i} className="flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5 text-[var(--accent-primary)]" />{req}</li>)}
                            {pos.requirements.length > 2 && <li className="text-[var(--text-tertiary)]">+{pos.requirements.length - 2} more...</li>}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-[var(--border-primary)]">
                    <div>
                      <h4 className="font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2"><CheckCircle className="w-4 h-4 text-[var(--accent-primary)]" /> Key Benefits</h4>
                      <ul className="space-y-2">
                        {pos.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center gap-2 text-[var(--text-secondary)] text-sm">
                            <CheckCircle className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-[var(--text-primary)] mb-3 flex items-center gap-2"><Mail className="w-4 h-4 text-[var(--accent-primary)]" /> How to Apply</h4>
                      <p className="text-[var(--text-secondary)] text-sm mb-4">{pos.howToApply}</p>
                      <button className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200 text-sm">
                        Apply Now
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Desired Skills */}
      <section className="py-20 lg:py-28" aria-labelledby="skills-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-12"
          >
            <h2 id="skills-title" className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              Desired Skills & Expertise
            </h2>
            <p className="text-[var(--text-secondary)]">We value diverse technical backgrounds. Here are the key skill areas we look for across our research groups.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {desiredSkills.map((cat, index) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6"
              >
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">{cat.category}</h3>
                <ul className="space-y-2">
                  {cat.skills.map((skill, i) => (
                    <li key={i} className="flex items-center gap-2 text-[var(--text-secondary)] text-sm">
                      <CheckCircle className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Expectations */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="expectations-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          >
            <div>
              <h2 id="expectations-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-6">
                Research Expectations
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed mb-8 text-justify">
                Joining Smart Lab means becoming part of a research community committed to excellence, 
                collaboration, and real-world impact. Here's what we expect from our members:
              </p>
              <ul className="space-y-4">
                {researchExpectations.map((exp, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start gap-3 p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl"
                  >
                    <CheckCircle className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                    <span className="text-[var(--text-secondary)]">{exp}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-8 sticky top-24">
              <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-6">Ready to Apply?</h3>
              <p className="text-[var(--text-secondary)] mb-6">
                Choose the position that best matches your background and career goals. 
                Each position has its own application process detailed above.
              </p>
              <div className="space-y-3">
                <a href="mailto:jalal.uddin@eee.iu.ac.bd?subject=M.Sc.%20Application%3A%20[Your%20Name]" className="block p-4 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded-xl hover:bg-[var(--accent-primary)]/20 transition-all">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[var(--accent-primary)]" />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">M.Sc. & Hons Inquiries</p>
                      <p className="text-sm text-[var(--text-tertiary)]">Direct email to Dr. Md. Jalal Uddin</p>
                    </div>
                  </div>
                </a>
                <a href="mailto:smart-lab@iu.ac.bd?subject=Research%20Inquiry%3A%20[Your%20Name]" className="block p-4 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[var(--text-secondary)]" />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">General Research Inquiries</p>
                      <p className="text-sm text-[var(--text-tertiary)]">Lab administrative email</p>
                    </div>
                  </div>
                </a>
                <a href="/contact" className="block p-4 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[var(--text-secondary)]" />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Visit Us</p>
                      <p className="text-sm text-[var(--text-tertiary)]">Schedule a lab tour</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-[var(--bg-tertiary)] border-t border-[var(--border-primary)]" aria-labelledby="disclaimer-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <details className="group">
            <summary className="flex items-center gap-2 cursor-pointer select-none">
              <h3 id="disclaimer-title" className="font-serif text-lg font-medium text-[var(--text-primary)]">Important Disclaimer</h3>
              <span className="ml-auto text-[var(--accent-primary)]">▸</span>
            </summary>
            <div className="mt-4 p-4 bg-[var(--bg-primary)] rounded-lg text-sm text-[var(--text-secondary)] leading-relaxed">
              <p><strong>Position details, benefits, and funding amounts on this page are placeholder content created for demonstration purposes.</strong></p>
              <p>The Principal Investigator, Dr. Md. Jalal Uddin, is a faculty member of the Department of Electrical and Electronic Engineering at Islamic University, Kushtia. The students associated with the laboratory are B.Sc. Hons and M.Sc. students. All positions, funding amounts, and application procedures above are not verified facts. Any resemblance to real opportunities is purely coincidental.</p>
              <p>This content is organized to be easily replaced with actual laboratory information when the website is deployed for real use.</p>
            </div>
          </details>
        </div>
      </section>
    </>
  );
}