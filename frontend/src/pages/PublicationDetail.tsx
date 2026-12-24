
import { useParams, Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  ExternalLink,
  Calendar,
  ArrowUpRight,
  Layers3,
  Quote,
  BookMarked,
  Download,
} from "lucide-react";

import {
  usePublications,
  usePeople,
  useResearchArea,
  useProject,
} from "@/lib/useContent";

import { PublicationCard } from "@/components/PublicationCard";
import { PersonCard } from "@/components/PersonCard";
import { getAuthorName, getAuthorNames } from "@/utils/authors";

/* =========================================
   ANIMATED PUBLICATION SVG
========================================= */


function PublicationIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto flex aspect-[5/4] w-full max-w-[560px] items-center justify-center">
      {/* Rotating orbital rings */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute h-[88%] aspect-square rounded-full border border-dashed border-[var(--accent-primary)]/25"
      />

      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        className="absolute h-[70%] aspect-square rounded-full border border-[var(--border-primary)]"
      >
        <span className="absolute left-[12%] top-[16%] h-3 w-3 rounded-full bg-[var(--accent-primary)] shadow-[0_0_24px_var(--accent-primary)]" />
        <span className="absolute bottom-[14%] right-[10%] h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]/60" />
      </motion.div>

      <div className="absolute inset-[18%] rounded-full bg-[var(--accent-primary)]/[0.07] blur-3xl" />

      {/* Floating research data card */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -10, 0], rotate: [0, 3, 0] }
        }
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[5%] top-[13%] z-20 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-3.5 shadow-xl"
      >
        <div className="mb-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
            Research data
          </span>
        </div>

        <div className="flex h-9 items-end gap-1.5">
          {[35, 58, 44, 78, 62, 92, 70].map((height, index) => (
            <motion.span
              key={index}
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      height: [
                        `${height}%`,
                        `${Math.max(18, height - 22)}%`,
                        `${height}%`,
                      ],
                    }
              }
              transition={{
                duration: 2.4 + index * 0.15,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.08,
              }}
              className="w-2 rounded-t-sm bg-[var(--accent-primary)]/70"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </motion.div>

      {/* Main publication sheet */}
      <motion.div
        initial={
          shouldReduceMotion
            ? false
            : { opacity: 0, y: 24, rotate: -5, scale: 0.96 }
        }
        animate={{ opacity: 1, y: 0, rotate: -2, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[61%] max-w-[330px]"
      >
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg
            viewBox="0 0 340 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-auto w-full overflow-visible drop-shadow-2xl"
            role="img"
            aria-label="Research publication document illustration"
          >
            <defs>
              <linearGradient
                id="publicationPaper"
                x1="18"
                y1="12"
                x2="322"
                y2="408"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="var(--bg-primary)" />
                <stop offset="1" stopColor="var(--bg-secondary)" />
              </linearGradient>

              <linearGradient
                id="publicationAccent"
                x1="35"
                y1="40"
                x2="295"
                y2="350"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="var(--accent-primary)" />
                <stop
                  offset="1"
                  stopColor="var(--accent-primary)"
                  stopOpacity=".35"
                />
              </linearGradient>

              <clipPath id="publicationPaperClip">
                <rect x="16" y="12" width="308" height="396" rx="18" />
              </clipPath>
            </defs>

            <rect
              x="7"
              y="8"
              width="326"
              height="404"
              rx="22"
              fill="var(--bg-tertiary)"
              stroke="var(--border-primary)"
            />

            <rect
              x="16"
              y="12"
              width="308"
              height="396"
              rx="18"
              fill="url(#publicationPaper)"
              stroke="var(--border-primary)"
            />

            <g clipPath="url(#publicationPaperClip)">
              <path
                d="M16 30C90 5 178 10 324 54V12H16V30Z"
                fill="var(--accent-primary)"
                fillOpacity=".07"
              />

              {/* Publication identity */}
              <rect
                x="38"
                y="39"
                width="38"
                height="38"
                rx="11"
                fill="var(--accent-primary)"
                fillOpacity=".13"
              />

              <path
                d="M49 49H65V68H49V49Z"
                stroke="var(--accent-primary)"
                strokeWidth="1.6"
              />

              <path
                d="M53 54H61M53 59H61M53 64H59"
                stroke="var(--accent-primary)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <text
                x="88"
                y="55"
                fill="var(--text-primary)"
                fontSize="10"
                fontWeight="700"
                letterSpacing="1.6"
              >
                SMART LAB
              </text>

              <text
                x="88"
                y="70"
                fill="var(--text-tertiary)"
                fontSize="8"
                letterSpacing="1.2"
              >
                RESEARCH PUBLICATION
              </text>

              <path d="M38 94H302" stroke="var(--border-primary)" />

              {/* Article type */}
              <rect
                x="38"
                y="113"
                width="104"
                height="23"
                rx="6"
                fill="var(--accent-primary)"
                fillOpacity=".12"
              />

              <text
                x="50"
                y="128"
                fill="var(--accent-primary)"
                fontSize="8"
                fontWeight="700"
                letterSpacing="1"
              >
                RESEARCH ARTICLE
              </text>

              {/* Title representation */}
              <rect
                x="38"
                y="157"
                width="248"
                height="11"
                rx="5.5"
                fill="var(--text-primary)"
                fillOpacity=".82"
              />

              <rect
                x="38"
                y="177"
                width="218"
                height="11"
                rx="5.5"
                fill="var(--text-primary)"
                fillOpacity=".72"
              />

              <rect
                x="38"
                y="197"
                width="165"
                height="11"
                rx="5.5"
                fill="var(--text-primary)"
                fillOpacity=".62"
              />

              {/* Author representation */}
              <circle
                cx="45"
                cy="235"
                r="8"
                fill="var(--accent-primary)"
                fillOpacity=".18"
              />

              <path
                d="M41 238C41 232 49 232 49 238"
                stroke="var(--accent-primary)"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              <rect
                x="61"
                y="231"
                width="105"
                height="7"
                rx="3.5"
                fill="var(--text-secondary)"
                fillOpacity=".65"
              />

              <rect
                x="61"
                y="243"
                width="72"
                height="5"
                rx="2.5"
                fill="var(--text-tertiary)"
                fillOpacity=".4"
              />

              {/* Abstract representation */}
              <text
                x="38"
                y="281"
                fill="var(--text-primary)"
                fontSize="9"
                fontWeight="700"
                letterSpacing="1.4"
              >
                ABSTRACT
              </text>

              <rect
                x="38"
                y="293"
                width="260"
                height="5"
                rx="2.5"
                fill="var(--text-tertiary)"
                fillOpacity=".42"
              />

              <rect
                x="38"
                y="305"
                width="238"
                height="5"
                rx="2.5"
                fill="var(--text-tertiary)"
                fillOpacity=".42"
              />

              <rect
                x="38"
                y="317"
                width="251"
                height="5"
                rx="2.5"
                fill="var(--text-tertiary)"
                fillOpacity=".42"
              />

              {/* Bottom document detail */}
              <path
                d="M38 350H302"
                stroke="var(--border-primary)"
                strokeWidth="1"
              />

              <rect
                x="38"
                y="366"
                width="112"
                height="5"
                rx="2.5"
                fill="var(--accent-primary)"
                fillOpacity=".35"
              />

              <rect
                x="38"
                y="378"
                width="75"
                height="5"
                rx="2.5"
                fill="var(--text-tertiary)"
                fillOpacity=".3"
              />
            </g>

            <path
              d="M296 12V47H261"
              stroke="url(#publicationAccent)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
/* =========================================
   PUBLICATION DETAIL PAGE
========================================= */

export function PublicationDetail() {
  const { pubId } = useParams<{ pubId: string }>();

  const publications = usePublications();
  const people = usePeople();

  const shouldReduceMotion = useReducedMotion();

  const pub = publications.find((p) => p.id === pubId);

  const researchArea = useResearchArea(pub?.researchArea);
  const project = useProject(pub?.projectId);

  if (!pub) return null;

  const pubAuthors = (Array.isArray(pub.authors) ? pub.authors : []).map((author) => {
    const name = getAuthorName(author);
    const person = people.find((p) => p.name === name);

    return {
      name,
      person,
    };
  });

  const matchedAuthors = pubAuthors
    .map((a) => a.person)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedPublications = pub.projectId
    ? publications
        .filter(
          (p) =>
            p.id !== pub.id &&
            p.projectId === pub.projectId
        )
        .slice(0, 6)
    : [];

  const isJournalArticle = pub.type
    .toLowerCase()
    .includes("journal");

  const venueLabel = isJournalArticle
    ? "Journal"
    : "Published In";

  const additionalInfo = [
    pub.additionalInformation?.trim() || null,
    pub.issue ? `Issue ${pub.issue}` : null,
    pub.pages ? `Pages ${pub.pages}` : null,
  ]
    .filter(Boolean)
    .join(" Â· ");

  const pdfHref =
    pub.pdfUrl?.trim() ||
    pub.documentUrl?.trim() ||
    (pub.doi ? `https://doi.org/${pub.doi}` : "");

  const showPdfButton = pub.pdfAvailable && Boolean(pdfHref);

  const sectionAnimation = {
    initial: shouldReduceMotion
      ? false
      : { opacity: 0, y: 24 },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
      amount: 0.12,
    },
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  };

  return (
    <>
      {/* =================================
          HERO SECTION
      ================================= */}

      <section
        className="relative overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
        aria-labelledby="page-title"
      >
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-32 w-[500px] h-[500px] rounded-full bg-[var(--accent-primary)]/[0.045] blur-3xl" />

          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-[var(--accent-primary)]/[0.035] blur-3xl" />

          <div
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-4 md:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] items-center gap-10 lg:gap-16">
            {/* LEFT: PUBLICATION INFORMATION */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10"
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-7">
                <span className="h-px w-8 bg-[var(--accent-primary)]" />

                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
                  Research Publication
                </p>
              </div>

              {/* Type badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 mb-6">
                <BookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)]" />

                <span className="text-xs font-semibold text-[var(--accent-primary)] uppercase tracking-wider">
                  {pub.type}
                </span>
              </div>

              {/* Title */}
              <h1
                id="page-title"
                className="font-serif text-3xl sm:text-[2.5rem] lg:text-[3rem] font-medium leading-[1.15] tracking-tight text-[var(--text-primary)]"
              >
                {pub.title}
              </h1>

              {/* Publication metadata */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-7 text-sm text-[var(--text-tertiary)]">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--accent-primary)]" />
                  {pub.year}
                </span>

                {pub.journal && (
                  <>
                    <span className="hidden sm:block w-1 h-1 rounded-full bg-[var(--text-tertiary)]/50" />

                    <span className="inline-flex items-center gap-2">
                      <BookMarked className="w-4 h-4 text-[var(--accent-primary)]" />
                      {pub.journal}
                    </span>
                  </>
                )}
              </div>

              {/* Authors preview */}
              <div className="mt-9 pt-7 border-t border-[var(--border-primary)]">
                <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--text-tertiary)] mb-3">
                  Research Contributors
                </p>

                <p className="text-sm md:text-base leading-relaxed text-[var(--text-secondary)]">
                  {getAuthorNames(pub.authors).join(", ")}
                </p>
              </div>

              {/* Publication access actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                {showPdfButton && (
                  <a
                    href={pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
                  >
                    <Download className="h-4 w-4" />
                    Access PDF
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}

                {pub.doi && (
                  <a
                    href={`https://doi.org/${pub.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/50"
                  >
                    View on Publisher's Site
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.div>

            {/* RIGHT: SVG ILLUSTRATION */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.94, x: 25 }
              }
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <PublicationIllustration />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================
          PUBLICATION DETAILS
      ================================= */}

      <section
        className="py-16 lg:py-24"
        aria-labelledby="details-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <div className="grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-16">
            {/* LEFT CONTENT */}
            <div className="space-y-14">
              {/* DETAILS */}
              <motion.div {...sectionAnimation}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-8 bg-[var(--accent-primary)]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    Bibliographic Information
                  </p>
                </div>

                <h2
                  id="details-title"
                  className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-8"
                >
                  Publication Details
                </h2>

                <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] overflow-hidden">
                  <dl className="grid sm:grid-cols-2">
                    {/* Type */}
                    <div className="p-6 border-b sm:border-r border-[var(--border-primary)]">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                        Publication Type
                      </dt>

                      <dd className="text-base font-medium text-[var(--text-primary)]">
                        {pub.type}
                      </dd>
                    </div>

                    {/* Year */}
                    <div className="p-6 border-b border-[var(--border-primary)]">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                        Publication Year
                      </dt>

                      <dd className="text-base font-medium text-[var(--text-primary)]">
                        {pub.year}
                      </dd>
                    </div>

                    {/* Venue */}
                    {pub.journal && (
                      <div className="p-6 border-b border-[var(--border-primary)] sm:col-span-2">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                          {venueLabel}
                        </dt>

                        <dd className="text-base text-[var(--text-secondary)] leading-relaxed">
                          {pub.journal}
                        </dd>
                      </div>
                    )}

                    {/* DOI */}
                    {pub.doi && (
                      <div className="p-6 sm:col-span-2 border-b border-[var(--border-primary)]">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                          Digital Object Identifier
                        </dt>

                        <dd>
                          <a
                            href={`https://doi.org/${pub.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm md:text-base text-[var(--accent-primary)] hover:underline break-all"
                          >
                            {pub.doi}
                            <ExternalLink className="w-4 h-4 shrink-0" />
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>

                  {additionalInfo && (
                    <div className="p-6 bg-[var(--bg-secondary)]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                        Additional Information
                      </p>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {additionalInfo}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* ABSTRACT */}
              {pub.abstract && (
                <motion.div {...sectionAnimation}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="h-px w-8 bg-[var(--accent-primary)]" />

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                      Research Summary
                    </p>
                  </div>

                  <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)] mb-7">
                    Abstract
                  </h2>

                  <div className="relative rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-6 md:p-9 overflow-hidden">
                    <Quote className="absolute top-5 right-6 w-14 h-14 text-[var(--accent-primary)] opacity-[0.08]" />

                    <p className="relative text-base md:text-lg leading-[1.95] text-justify text-[var(--text-secondary)] whitespace-pre-line">
                      {pub.abstract}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* AUTHORS */}
              <motion.div {...sectionAnimation}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-px w-8 bg-[var(--accent-primary)]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                    Contributors
                  </p>
                </div>

                <div className="flex items-center gap-3 mb-7">
                  <h2 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
                    Authors
                  </h2>

                  <span className="text-xs px-2.5 py-1 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] font-medium">
                    {pubAuthors.length}
                  </span>
                </div>

                {matchedAuthors.length > 0 ? (
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {matchedAuthors.map((person, index) => (
                      <PersonCard
                        key={person.id}
                        person={person}
                        delay={index * 0.08}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-6">
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {getAuthorNames(pub.authors).join(", ")}
                    </p>
                  </div>
                )}

                {matchedAuthors.length > 0 &&
                  matchedAuthors.length < pubAuthors.length && (
                    <p className="mt-5 text-sm leading-relaxed text-[var(--text-tertiary)]">
                      <span className="font-medium text-[var(--text-secondary)]">
                        All authors:{" "}
                      </span>

                      {getAuthorNames(pub.authors).join(", ")}
                    </p>
                  )}
              </motion.div>
            </div>

            {/* RIGHT SIDEBAR */}
            <aside className="relative">
              <div className="lg:sticky lg:top-24 space-y-6">
                {/* RESEARCH AREA */}
                {researchArea && (
                  <motion.div
                    {...sectionAnimation}
                    className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-6"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-9 h-9 rounded-lg bg-[var(--accent-primary)]/10 flex items-center justify-center">
                        <Layers3 className="w-4 h-4 text-[var(--accent-primary)]" />
                      </div>

                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Research Area
                      </p>
                    </div>

                    <Link
                      to={`/research/${researchArea.id}`}
                      className="group block"
                    >
                      <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {researchArea.name}
                      </h3>

                      {researchArea.shortDescription && (
                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-tertiary)] line-clamp-3">
                          {researchArea.shortDescription}
                        </p>
                      )}

                      <span className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[var(--accent-primary)]">
                        Explore Research Area
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </Link>
                  </motion.div>
                )}

                {/* ASSOCIATED PROJECT */}
                {project && (
                  <motion.div
                    {...sectionAnimation}
                    className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-4">
                      Associated Project
                    </p>

                    <Link
                      to={`/projects/${project.id}`}
                      className="group block"
                    >
                      <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-tertiary)] line-clamp-3">
                        {project.shortDescription}
                      </p>

                      <span className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[var(--accent-primary)]">
                        View Project
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </Link>
                  </motion.div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* =================================
          RELATED PUBLICATIONS
      ================================= */}

      {relatedPublications.length > 0 && (
        <section
          className="py-20 lg:py-28 bg-[var(--bg-secondary)] border-t border-[var(--border-primary)]"
          aria-labelledby="related-publications-title"
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <motion.div
              {...sectionAnimation}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-[var(--accent-primary)]" />

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                  More Research
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
                <div>
                  <h2
                    id="related-publications-title"
                    className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight"
                  >
                    Related Publications
                  </h2>

                  <p className="mt-4 text-sm md:text-base text-[var(--text-secondary)]">
                    Explore other research publications associated with this project.
                  </p>
                </div>

                {researchArea && (
                  <Link
                    to={`/research/${researchArea.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] hover:gap-3 transition-all"
                  >
                    Explore Research Area
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </motion.div>

            <div className="space-y-4">
              {relatedPublications.map((related, index) => (
                <PublicationCard
                  key={related.id}
                  publication={related}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
