
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ChevronLeft,
  MapPin,
  Users,
  Calendar,
  Zap,
  Cpu,
  Radio,
  Bot,
  Monitor,
  Box,
  Image,
  ChevronRight,
} from "lucide-react";
import { facilities } from "@/data/facilities";

const categoryIcons = {
  "Robotics Equipment": Bot,
  "Embedded Development Platforms": Cpu,
  "Electronic Instruments": Zap,
  "Oscilloscopes and Measurement Tools": Radio,
  "Simulation and Computing Facilities": Monitor,
  "Experimental Setups": Box,
} as const;

export function FacilityDetail() {
  const { facilityId } = useParams<{ facilityId: string }>();
  const facility = facilities.find((f) => f.id === facilityId);

  if (!facility) return null;

  const IconComponent =
    categoryIcons[facility.category as keyof typeof categoryIcons] || Box;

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
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Facilities
            </Link>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                <IconComponent className="w-8 h-8 text-[var(--accent-primary)]" />
              </div>

              <div>
                <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider">
                  Facility
                </p>
                <h1
                  id="page-title"
                  className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight"
                >
                  {facility.name}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-tertiary)]">
              <span className="px-3 py-1 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-full font-medium">
                {facility.category}
              </span>

              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {facility.location}
              </span>

              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {facility.accessLevel}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="py-20 lg:py-28"
        aria-labelledby="overview-title"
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
            className="grid lg:grid-cols-3 gap-12"
          >
            <div className="lg:col-span-2 space-y-10">
              {/* Image Gallery */}
              <div>
                <h2
                  id="overview-title"
                  className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6"
                >
                  Image Gallery
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {facility.images.map((_img, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1,
                      }}
                      className="aspect-video bg-[var(--bg-tertiary)] rounded-xl overflow-hidden relative group"
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Image className="w-12 h-12 text-[var(--accent-primary)]/30" />
                      </div>

                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="px-4 py-2 bg-[var(--accent-primary)] text-white rounded-lg text-sm font-medium">
                          View Fullscreen
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">
                  Overview
                </h2>

                <div className="prose prose-[var(--text-secondary)] max-w-none text-justify">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: facility.description,
                    }}
                  />
                </div>
              </div>

              {/* Specifications */}
              {facility.specifications &&
                facility.specifications.length > 0 && (
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">
                      Specifications
                    </h2>

                    <div className="grid md:grid-cols-2 gap-4">
                      {facility.specifications.map((spec, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.05,
                          }}
                          className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl p-5"
                        >
                          <dt className="font-medium text-[var(--text-secondary)] mb-1">
                            {spec.label}
                          </dt>
                          <dd className="text-[var(--text-tertiary)] font-mono text-sm">
                            {spec.value}
                          </dd>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

              {/* Equipment */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-6">
                  Key Equipment
                </h2>

                <div className="flex flex-wrap gap-2">
                  {facility.equipment.map((item, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.05,
                      }}
                      className="px-4 py-2 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-secondary)]"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-8">
              {/* Facility Info */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">
                  Facility Information
                </h3>

                <dl className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Location
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {facility.location}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Access Level
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {facility.accessLevel}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">
                        Contact
                      </dt>
                      <dd className="text-[var(--text-tertiary)]">
                        {facility.contact}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Featured Badge */}
              {facility.featured && (
                <div
                  className="bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded-2xl p-6 sticky top-24"
                  style={{ top: "280px" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary)] flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>

                    <div>
                      <h4 className="font-medium text-[var(--accent-primary)]">
                        Featured Facility
                      </h4>
                      <p className="text-sm text-[var(--text-secondary)]">
                        This is one of our flagship research facilities.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </aside>
          </motion.div>
        </div>
      </section>

      {/* Other Facilities */}
      <section
        className="py-20 lg:py-28 bg-[var(--bg-secondary)]"
        aria-labelledby="other-title"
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
              id="other-title"
              className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
            >
              Other Facilities
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities
              .filter((f) => f.id !== facilityId)
              .slice(0, 3)
              .map((otherFac, index) => (
                <motion.article
                  key={otherFac.id}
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
                      {(() => {
                        const Icon =
                          categoryIcons[
                            otherFac.category as keyof typeof categoryIcons
                          ] || Box;

                        return (
                          <Icon className="w-12 h-12 text-[var(--accent-primary)]/50" />
                        );
                      })()}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                      <span className="px-2 py-0.5 bg-[var(--bg-tertiary)] rounded-full">
                        {otherFac.category}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {otherFac.name}
                    </h3>

                    <p className="text-[var(--text-secondary)] text-sm leading-relaxed line-clamp-2">
                      {otherFac.shortDescription}
                    </p>

                    <Link
                      to={`/facilities/${otherFac.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80"
                    >
                      View Details
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.article>
              ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80"
            >
              View All Facilities
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
