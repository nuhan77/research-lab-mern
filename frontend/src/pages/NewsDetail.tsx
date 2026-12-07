import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Calendar, Award, BookOpen, Users, Mic, Zap, Share2 } from "lucide-react";
import { news } from "@/data/news";
import { people } from "@/data/people";
import { projects } from "@/data/projects";
import { publications } from "@/data/publications";

const categoryIcons = {
  Research: Zap,
  Publications: BookOpen,
  Awards: Award,
  Conferences: Mic,
  Events: Users,
  "Student Achievements": Award,
  Collaborations: Users,
} as const;

export function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const item = news.find(n => n.slug === slug);
  
  if (!item) return null;

  const author = item.author ? people.find(p => p.name === item.author) : null;
  const relatedProjects = item.relatedProjects ? projects.filter(p => item.relatedProjects!.includes(p.id)) : [];
  const relatedPublications = item.relatedPublications ? publications.filter(p => item.relatedPublications!.includes(p.id)) : [];
  const relatedPeople = item.relatedPeople ? people.filter(p => item.relatedPeople!.includes(p.id)) : [];

  const IconComponent = categoryIcons[item.category as keyof typeof categoryIcons] || Zap;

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
            <Link to="/news" className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors mb-6">
              <ChevronLeft className="w-4 h-4" /> Back to News
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full text-sm font-medium">
                {item.category}
              </span>
              {item.featured && (
                <span className="px-3 py-1 bg-[var(--accent-primary)] text-white rounded-full text-sm font-medium">Featured</span>
              )}
            </div>
            <h1 id="page-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-6">
              {item.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-tertiary)]">
              <time className="flex items-center gap-1" dateTime={item.date}>
                <Calendar className="w-4 h-4" />
                {new Date(item.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </time>
              {author && (
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {author.name}
                </span>
              )}
              <div className="flex items-center gap-1">
                <Share2 className="w-4 h-4" />
                <button className="hover:text-[var(--accent-primary)] transition-colors">Share</button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20 lg:py-28" aria-labelledby="content-title">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="grid lg:grid-cols-3 gap-12"
          >
            <div className="lg:col-span-2 space-y-10">
              {/* Featured Image Placeholder */}
              <div className="aspect-video bg-[var(--bg-tertiary)] rounded-2xl relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <IconComponent className="w-16 h-16 text-[var(--accent-primary)]/30" />
                </div>
              </div>

              {/* Article Body */}
              <div className="prose prose-[var(--text-secondary)] max-w-none space-y-6">
                <div dangerouslySetInnerHTML={{ __html: item.content }} />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-[var(--border-primary)]">
                <span className="text-sm font-medium text-[var(--text-secondary)]">Tags:</span>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-full text-sm text-[var(--text-secondary)]">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-8">
              {/* Author Card */}
              {author && (
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24">
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Author</h3>
                  <Link to={`/people/${author.id}`} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center shrink-0">
                      <Users className="w-6 h-6 text-[var(--accent-primary)]" />
                    </div>
                    <div>
                      <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">{author.name}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{author.position}</p>
                    </div>
                  </Link>
                </div>
              )}

              {/* Related Projects */}
              {relatedProjects.length > 0 && (
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24" style={{ top: author ? '240px' : '24px' }}>
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Related Projects</h3>
                  <div className="space-y-3">
                    {relatedProjects.map(project => (
                      <Link key={project.id} to={`/projects/${project.id}`} className="block p-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group">
                        <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors truncate">{project.title}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">{project.category}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Publications */}
              {relatedPublications.length > 0 && (
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24" style={{ top: author ? '460px' : '244px' }}>
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Related Publications</h3>
                  <div className="space-y-3">
                    {relatedPublications.map(pub => (
                      <Link key={pub.id} to={`/publications/${pub.id}`} className="block p-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group">
                        <p className="font-serif text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2">{pub.title}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">{pub.year} • {pub.type}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related People */}
              {relatedPeople.length > 0 && (
                <div className="bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl p-6 sticky top-24" style={{ top: '680px' }}>
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Related People</h3>
                  <div className="space-y-3">
                    {relatedPeople.map(person => (
                      <Link key={person.id} to={`/people/${person.id}`} className="block p-3 bg-[var(--bg-secondary)] rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors group">
                        <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">{person.name}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">{person.position}</p>
                      </Link>
                    ))}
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
            {news.filter(n => n.id !== item.id).slice(0, 3).map((otherItem, index) => (
              <motion.article
                key={otherItem.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {(() => {
                      const Icon = categoryIcons[otherItem.category as keyof typeof categoryIcons] || Zap;
                      return <Icon className="w-12 h-12 text-[var(--accent-primary)]/50" />;
                    })()}
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 text-xs font-medium bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20 rounded-full">
                      {otherItem.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <time className="text-sm text-[var(--text-tertiary)]" dateTime={otherItem.date}>
                    {new Date(otherItem.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </time>
                  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-2">{otherItem.title}</h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed line-clamp-2">{otherItem.shortDescription}</p>
                  <Link to={`/news/${otherItem.slug}`} className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80">Read More <ChevronRight className="w-3.5 h-3.5" /></Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/news" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80">View All News <ChevronRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}