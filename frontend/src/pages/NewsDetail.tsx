import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Calendar, Users, Zap, BookOpen, Award, Mic } from "lucide-react";
import { useNewsItem, useNews, usePeople, useProjects, usePublications, useResearchAreas } from "@/lib/useContent";
import { NewsCard } from "@/components/NewsCard";
import { ContentImage } from "@/components/ContentImage";

const categoryIcons = {
  Research: Zap,
  Publications: BookOpen,
  Awards: Award,
  Conferences: Mic,
  Events: Users,
  "Student Achievements": Award,
  Collaborations: Users,
} as const;

function looksLikeHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

function NewsContent({ content }: { content: string }) {
  const value = content?.trim() ?? "";
  if (!value) return null;

  if (looksLikeHtml(value)) {
    return <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6" dangerouslySetInnerHTML={{ __html: value }} />;
  }

  // Plain text from MongoDB/admin: preserve paragraphs/line breaks.
  const paragraphs = value.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
      {paragraphs.length > 0 ? (
        paragraphs.map((para, i) => (
          <p key={i} className="text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
            {para}
          </p>
        ))
      ) : (
        <p className="text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">{value}</p>
      )}
    </div>
  );
}

export function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const item = useNewsItem(slug);
  const news = useNews();
  const people = usePeople();
  const projects = useProjects();
  const publications = usePublications();
  const researchAreas = useResearchAreas();

  if (!item) return null;

  const relatedProjects = item.relatedProjects ? projects.filter((p) => item.relatedProjects!.includes(p.id)) : [];
  const relatedPublications = item.relatedPublications ? publications.filter((p) => item.relatedPublications!.includes(p.id)) : [];
  const relatedPeople = item.relatedPeople ? people.filter((p) => item.relatedPeople!.includes(p.id)) : [];

  const IconComponent = categoryIcons[item.category as keyof typeof categoryIcons] || Zap;
  const hasQuickInfo = relatedProjects.length > 0 || relatedPublications.length > 0 || relatedPeople.length > 0;

  const researchAreaName = (id?: string) => {
    if (!id) return "—";
    return researchAreas.find((a) => a.id === id)?.name ?? id;
  };

  return (
    <>
      {/* Article Content */}
      <section className="py-16 lg:py-24" aria-labelledby="page-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-3 gap-12"
          >
            <div className="lg:col-span-2 space-y-8">
              <Link
                to="/news-and-events"
                className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Back to News
              </Link>

              {/* Featured Image */}
              <div className="aspect-video bg-[var(--bg-tertiary)] rounded-2xl relative overflow-hidden border border-[var(--border-primary)]">
                <ContentImage
                  src={item.image}
                  alt={item.title}
                  loading="eager"
                  imgClassName="h-full w-full object-cover"
                  fallback={<IconComponent className="w-16 h-16 text-[var(--accent-primary)]/30" aria-hidden="true" />}
                />
              </div>

              {/* Title + meta */}
              <div className="space-y-3">
                <h1
                  id="page-title"
                  className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-[var(--text-primary)] tracking-tight"
                >
                  {item.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full font-medium">
                    {item.category}
                  </span>
                  <time className="inline-flex items-center gap-1.5 text-[var(--text-tertiary)]" dateTime={item.date}>
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    {new Date(item.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </time>
                </div>
              </div>

              {/* Article Body */}
              <NewsContent content={item.content} />
            </div>

            <aside>
              {hasQuickInfo && (
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-5">Quick Info</h3>

                  <div className="space-y-6">
                    {relatedProjects.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3">Related Projects</p>
                        <ul className="space-y-3">
                          {relatedProjects.map((project) => (
                            <li key={project.id} className="border-b border-[var(--border-primary)] last:border-0 pb-3 last:pb-0">
                              <Link
                                to={`/projects/${project.id}`}
                                className="block font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors leading-snug"
                              >
                                {project.title}
                              </Link>
                              <p className="text-xs text-[var(--text-tertiary)] mt-1">{project.category}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {relatedPublications.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3">Related Publications</p>
                        <ul className="space-y-3">
                          {relatedPublications.map((pub) => (
                            <li key={pub.id} className="border-b border-[var(--border-primary)] last:border-0 pb-3 last:pb-0">
                              <Link
                                to={`/publications/${pub.id}`}
                                className="block font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors leading-snug"
                              >
                                {pub.title}
                              </Link>
                              <p className="text-xs text-[var(--text-tertiary)] mt-1">{researchAreaName(pub.researchArea)}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {relatedPeople.length > 0 && (
                      <div>
                        <p className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-3">Related People</p>
                        <ul className="space-y-3">
                          {relatedPeople.map((person) => (
                            <li key={person.id} className="border-b border-[var(--border-primary)] last:border-0 pb-3 last:pb-0">
                              <Link
                                to={`/people/${person.id}`}
                                className="block font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                              >
                                {person.name}
                              </Link>
                              <p className="text-xs text-[var(--text-tertiary)] mt-1">{person.position}</p>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </aside>
          </motion.div>
        </div>
      </section>

      {/* More News */}
      <section className="py-20 lg:py-28 bg-[var(--bg-secondary)]" aria-labelledby="more-news-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-12"
          >
            <h2 id="more-news-title" className="font-serif text-3xl md:text-4xl font-medium text-[var(--text-primary)] tracking-tight mb-4">
              More News
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.filter((n) => n.id !== item.id).slice(0, 3).map((otherItem, index) => (
              <NewsCard key={otherItem.id} news={otherItem} delay={index * 0.1} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/news-and-events" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80">
              View All News <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
