import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { BookOpen, ExternalLink, Calendar, FileText, ChevronLeft } from "lucide-react";
import { usePublications, usePeople, useResearchArea, useProject } from "@/lib/useContent";
import { PublicationCard } from "@/components/PublicationCard";
import { PersonCard } from "@/components/PersonCard";

export function PublicationDetail() {
  const { pubId } = useParams<{ pubId: string }>();
  const publications = usePublications();
  const people = usePeople();
  const pub = publications.find((p) => p.id === pubId);
  const researchArea = useResearchArea(pub?.researchArea);
  const project = useProject(pub?.projectId);

  if (!pub) return null;

  const pubAuthors = pub.authors.map((authorName) => {
    const person = people.find((p) => p.name === authorName);
    return { name: authorName, person };
  });
  const matchedAuthors = pubAuthors
    .map((a) => a.person)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  // Related publications are derived from shared project membership.
  const relatedPublications = pub.projectId
    ? publications
        .filter((p) => p.id !== pub.id && p.projectId === pub.projectId)
        .slice(0, 6)
    : [];

  const isJournalArticle = pub.type.toLowerCase().includes("journal");
  const venueLabel = isJournalArticle ? "Journal" : "Published In";
  const additionalInfo = [
    pub.additionalInformation?.trim() || null,
    pub.issue ? `Issue ${pub.issue}` : null,
    pub.pages ? `Pages ${pub.pages}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  // Prefer an explicit PDF/document URL; fall back to the DOI page so the
  // button never points at a non-existent route.
  const pdfHref =
    pub.pdfUrl?.trim() ||
    pub.documentUrl?.trim() ||
    (pub.doi ? `https://doi.org/${pub.doi}` : "");
  const showPdfButton = pub.pdfAvailable && Boolean(pdfHref);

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
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Link
              to="/publications"
              className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Back to Publications
            </Link>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                <BookOpen className="w-8 h-8 text-[var(--accent-primary)]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider">
                  {pub.type}
                </p>
                <h1
                  id="page-title"
                  className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-[var(--text-primary)] tracking-tight leading-tight"
                >
                  {pub.title}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--text-tertiary)]">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                {pub.year}
              </span>
              {pub.journal && <span>{pub.journal}</span>}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Details + Access */}
      <section className="py-20 lg:py-28" aria-labelledby="details-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-3 gap-12"
          >
            <div className="lg:col-span-2 space-y-10">
              {/* Publication Details */}
              <div>
                <h2
                  id="details-title"
                  className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-6"
                >
                  Publication Details
                </h2>
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 md:p-8">
                  <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)] mb-1">Type</dt>
                      <dd className="text-[var(--text-tertiary)]">{pub.type}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)] mb-1">Publication Year</dt>
                      <dd className="text-[var(--text-tertiary)]">{pub.year}</dd>
                    </div>
                    {pub.journal && (
                      <div className="sm:col-span-2">
                        <dt className="font-medium text-[var(--text-secondary)] mb-1">{venueLabel}</dt>
                        <dd className="text-[var(--text-tertiary)]">{pub.journal}</dd>
                      </div>
                    )}
                    {pub.doi && (
                      <div className="sm:col-span-2">
                        <dt className="font-medium text-[var(--text-secondary)] mb-1">DOI</dt>
                        <dd className="text-[var(--text-tertiary)]">
                          <a
                            href={`https://doi.org/${pub.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors break-all"
                          >
                            {pub.doi}
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </dd>
                      </div>
                    )}
                  </dl>

                  {additionalInfo && (
                    <div className="mt-6 pt-6 border-t border-[var(--border-primary)]">
                      <p className="text-sm text-[var(--text-tertiary)]">
                        <span className="font-medium text-[var(--text-secondary)]">
                          Additional Information:{" "}
                        </span>
                        {additionalInfo}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Abstract */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-4">
                  Abstract
                </h2>
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 md:p-8">
                  <p className="text-[var(--text-secondary)] leading-relaxed">{pub.abstract}</p>
                </div>
              </div>

              {/* Authors */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-4">
                  Authors
                </h2>
                {matchedAuthors.length > 0 ? (
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {matchedAuthors.map((person, index) => (
                      <PersonCard key={person.id} person={person} delay={index * 0.08} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6">
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      {pub.authors.join(", ")}
                    </p>
                  </div>
                )}
                {matchedAuthors.length > 0 && matchedAuthors.length < pubAuthors.length && (
                  <p className="mt-4 text-sm text-[var(--text-tertiary)]">
                    <span className="font-medium text-[var(--text-secondary)]">All authors: </span>
                    {pub.authors.join(", ")}
                  </p>
                )}
              </div>
            </div>

            {/* Access */}
            <aside>
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">
                  Access
                </h3>
                <div className="space-y-3">
                  {showPdfButton && (
                    <a
                      href={pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded-xl hover:bg-[var(--accent-primary)]/20 transition-all"
                    >
                      <FileText className="w-5 h-5 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span className="font-medium text-[var(--accent-primary)]">Download PDF</span>
                    </a>
                  )}

                  {pub.doi && (
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all"
                    >
                      <ExternalLink className="w-5 h-5 text-[var(--text-secondary)]" aria-hidden="true" />
                      <span className="font-medium text-[var(--text-primary)]">Publisher's Site</span>
                    </a>
                  )}

                  {researchArea && (
                    <div className="pt-3 mt-3 border-t border-[var(--border-primary)]">
                      <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3">
                        Research Area
                      </p>
                      <Link
                        to={`/research/${researchArea.id}`}
                        className="flex items-start gap-3 p-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                            {researchArea.name}
                          </p>
                          <p className="text-xs text-[var(--text-tertiary)] mt-0.5 line-clamp-2">
                            {researchArea.shortDescription}
                          </p>
                        </div>
                      </Link>
                    </div>
                  )}

                  {project && (
                    <div className={researchArea ? "mt-3" : "pt-3 mt-3 border-t border-[var(--border-primary)]"}>
                      <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3">
                        Project
                      </p>
                      <Link
                        to={`/projects/${project.id}`}
                        className="flex items-start gap-3 p-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                            {project.title}
                          </p>
                          <p className="text-xs text-[var(--text-tertiary)] mt-0.5 line-clamp-2">
                            {project.shortDescription}
                          </p>
                        </div>
                      </Link>
                    </div>
                  )}

                  {!showPdfButton && !pub.doi && !researchArea && !project && (
                    <p className="text-sm text-[var(--text-tertiary)]">
                      No external access links available.
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </motion.div>
        </div>
      </section>

      {/* Related Publications */}
      {relatedPublications.length > 0 && (
        <section
          className="py-20 lg:py-28 bg-[var(--bg-secondary)]"
          aria-labelledby="related-publications-title"
        >
          <div className="mx-auto max-w-[1400px] px-4 md:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mb-12"
            >
              <h2
                id="related-publications-title"
                className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
              >
                Related Publications
              </h2>
              <p className="text-[var(--text-secondary)]">
                More publications from this project.
              </p>
            </motion.div>

            <div className="space-y-4">
              {relatedPublications.map((related, index) => (
                <PublicationCard key={related.id} publication={related} delay={index * 0.1} />
              ))}
            </div>

            {researchArea && (
              <div className="text-center mt-8">
                <Link
                  to={`/research/${researchArea.id}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 transition-colors"
                >
                  View Research Area
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
