import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronLeft, BookOpen, ExternalLink, Calendar, FileText, Copy } from "lucide-react";
import { publications } from "@/data/publications";
import { people } from "@/data/people";

export function PublicationDetail() {
  const { pubId } = useParams<{ pubId: string }>();
  const pub = publications.find(p => p.id === pubId);
  
  if (!pub) return null;

  const pubAuthors = pub.authors.map(authorName => {
    const person = people.find(p => p.name === authorName);
    return { name: authorName, person };
  });

  const copyCitation = () => {
    const citation = `${pub.authors.join(", ")}. "${pub.title}." ${pub.journal}, ${pub.year}.`;
    navigator.clipboard.writeText(citation);
  };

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
            <Link to="/publications" className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Back to Publications
            </Link>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-16 h-16 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                <BookOpen className="w-8 h-8 text-[var(--accent-primary)]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider">{pub.type}</p>
                <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight">
                  {pub.title}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-tertiary)]">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {pub.year}</span>
              {pub.volume && <span>Vol. {pub.volume}{pub.issue ? `, Issue ${pub.issue}` : ""}</span>}
              {pub.pages && <span>pp. {pub.pages}</span>}
              {pub.doi && (
                <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-[var(--accent-primary)] transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" /> DOI
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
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
              {/* Authors */}
              <div>
                <h2 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-4">Authors</h2>
                <div className="flex flex-wrap gap-2">
                  {pubAuthors.map((author, index) => (
                    <span key={index} className="px-3 py-1.5 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-secondary)]">
                      {author.person ? (
                        <Link to={`/people/${author.person.id}`} className="hover:text-[var(--accent-primary)] transition-colors">{author.name}</Link>
                      ) : (
                        author.name
                      )}
                      {index < pubAuthors.length - 1 && <span className="text-[var(--text-tertiary)]">,</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Journal/Conference Info */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6">
                <h2 className="font-serif text-xl font-medium text-[var(--text-primary)] mb-4">Publication Details</h2>
                <dl className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="font-medium text-[var(--text-secondary)]">Journal / Conference</dt>
                    <dd className="text-[var(--text-tertiary)]">{pub.journal}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[var(--text-secondary)]">Publication Year</dt>
                    <dd className="text-[var(--text-tertiary)]">{pub.year}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-[var(--text-secondary)]">Publication Type</dt>
                    <dd className="text-[var(--text-tertiary)]">{pub.type}</dd>
                  </div>
                  {pub.volume && (
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Volume</dt>
                      <dd className="text-[var(--text-tertiary)]">{pub.volume}</dd>
                    </div>
                  )}
                  {pub.issue && (
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Issue</dt>
                      <dd className="text-[var(--text-tertiary)]">{pub.issue}</dd>
                    </div>
                  )}
                  {pub.pages && (
                    <div>
                      <dt className="font-medium text-[var(--text-secondary)]">Pages</dt>
                      <dd className="text-[var(--text-tertiary)]">{pub.pages}</dd>
                    </div>
                  )}
                  {pub.doi && (
                    <div className="col-span-2">
                      <dt className="font-medium text-[var(--text-secondary)]">DOI</dt>
                      <dd className="text-[var(--text-tertiary)]"><a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-primary)]">{pub.doi}</a></dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Abstract */}
              <div>
                <h2 id="details-title" className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-4">Abstract</h2>
                <div className="prose prose-[var(--text-secondary)] max-w-none bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6">
                  <p>{pub.abstract}</p>
                </div>
              </div>

              {/* Keywords */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-4">Keywords</h2>
                <div className="flex flex-wrap gap-2">
                  {pub.keywords.map((keyword, index) => (
                    <span key={index} className="px-3 py-1.5 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-secondary)]">{keyword}</span>
                  ))}
                </div>
              </div>

              {/* Citation */}
              <div>
                <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)] mb-4">Citation</h2>
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <code className="flex-1 text-sm text-[var(--text-secondary)] bg-transparent p-0 font-mono leading-relaxed">
                      {pub.authors.join(", ")}. &ldquo;{pub.title}.&rdquo; <em>{pub.journal}</em>, {pub.year}.
                      {pub.volume && ` Vol. ${pub.volume}`}{pub.issue && `, Issue ${pub.issue}`}{pub.pages && `, pp. ${pub.pages}`}.
                      {pub.doi && ` DOI: ${pub.doi}`}
                    </code>
                    <button
                      onClick={copyCitation}
                      className="p-2 text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-colors shrink-0"
                      aria-label="Copy citation"
                    >
                      <Copy className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200">Copy BibTeX</button>
                    <button className="px-4 py-2 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200">Copy RIS</button>
                    <button className="px-4 py-2 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200">Copy APA</button>
                  </div>
                </div>
              </div>
            </div>

            <aside className="space-y-8">
              {/* Actions */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Access</h3>
                <div className="space-y-3">
                  {pub.pdfAvailable && (
                    <Link to={`/publications/${pub.id}/pdf`} className="flex items-center gap-3 p-3 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded-xl hover:bg-[var(--accent-primary)]/20 transition-all">
                      <FileText className="w-5 h-5 text-[var(--accent-primary)]" />
                      <span className="font-medium text-[var(--accent-primary)]">Download PDF</span>
                    </Link>
                  )}
                  {pub.doi && (
                    <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all">
                      <ExternalLink className="w-5 h-5 text-[var(--text-secondary)]" />
                      <span className="font-medium text-[var(--text-primary)]">View on Publisher Site</span>
                    </a>
                  )}
                  <button onClick={copyCitation} className="flex items-center gap-3 p-3 border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all w-full">
                    <Copy className="w-5 h-5 text-[var(--text-secondary)]" />
                    <span className="font-medium text-[var(--text-primary)]">Copy Citation</span>
                  </button>
                </div>
              </div>

              {/* Related Publications */}
              <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24" style={{ top: '380px' }}>
                <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Related Publications</h3>
                <div className="space-y-3">
                  {publications.filter(p => p.id !== pub.id && p.researchArea === pub.researchArea).slice(0, 5).map((related) => (
                    <Link key={related.id} to={`/publications/${related.id}`} className="block p-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group">
                      <p className="font-serif text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2">{related.title}</p>
                      <p className="text-xs text-[var(--text-tertiary)] mt-1">{related.year} • {related.type}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </motion.div>
        </div>
      </section>
    </>
  );
}