
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { GitBranch, Users, BookOpen } from "lucide-react";
import type { Project } from "@/api";
import { usePublications } from "@/lib/useContent";
import { ContentImage } from "@/components/ContentImage";

interface ProjectCardProps {
  project: Project;
  /** Stagger delay for the entrance animation, in seconds. */
  delay?: number;
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const publications = usePublications();
  const navigate = useNavigate();

  const publicationCount = publications.filter((pub) =>
    project.publications.includes(pub.id)
  ).length;

  const openProject = () => {
    navigate(`/projects/${project.id}`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      role="link"
      tabIndex={0}
      aria-label={`View project: ${project.title}`}
      onClick={(event) => {
        const target = event.target as HTMLElement;

        if (target.closest("a")) return;

        openProject();
      }}
      onKeyDown={(event) => {
        if (
          event.target === event.currentTarget &&
          event.key === "Enter"
        ) {
          event.preventDefault();
          openProject();
        }
      }}
      className="group relative bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
    >
      {/* Thumbnail */}
      <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden shrink-0">
        <ContentImage
          src={project.thumbnail}
          alt={`${project.title} thumbnail`}
          zoomOnHover
          imgClassName="absolute inset-0 h-full w-full object-cover"
          fallback={
            <GitBranch
              className="w-12 h-12 text-[var(--accent-primary)]/50"
              aria-hidden="true"
            />
          }
        />

        {/* Project status */}
        <div className="absolute top-4 right-4">
          <span
            className={`px-2.5 py-1 text-xs font-medium rounded-full ${
              project.status === "Ongoing"
                ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                : "bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-primary)]"
            }`}
          >
            {project.status}
          </span>
        </div>
      </div>

      {/* Information panel */}
      <div
        className="
          relative z-10
          bg-[var(--bg-primary)]
          px-6 pt-5 pb-4
          flex flex-col flex-1 gap-4
          -mt-2
          
          transition-all duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:-translate-y-9
          group-focus-within:-translate-y-9
          group-hover:rounded-t-[1.5rem]
          group-focus-within:rounded-t-[1.5rem]
        "
      >
        {/* Title */}
        <h3 className="mt-auto min-h-[3.5rem] line-clamp-2 leading-7 font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
          <Link
            to={`/projects/${project.id}`}
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            {project.title}
          </Link>
        </h3>

        {/* Category and duration */}
        <p className="min-h-[2.5rem] line-clamp-2 leading-5 text-sm text-[var(--text-tertiary)]">
          <span className="font-medium text-[var(--text-secondary)]">
            Area:
          </span>{" "}
          {project.category}
          <span className="mx-2" aria-hidden="true">
            •
          </span>
          <time dateTime={project.startDate}>
            {new Date(project.startDate).getFullYear()}–
            {project.endDate
              ? new Date(project.endDate).getFullYear()
              : "Present"}
          </time>
        </p>

        {/* Description */}
        <p className="min-h-[4.875rem] line-clamp-3 leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription}
        </p>
      </div>

      {/* Bottom stats */}
      <div className="absolute inset-x-0 pb-4 bottom-0 z-20 h-9 flex items-center justify-center gap-4 bg-[var(--bg-primary)] text-xs font-medium text-[var(--text-secondary)] translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
        {/* Team members */}
        <span className="inline-flex items-center gap-1.5">
          <Users
            className="h-3.5 w-3.5 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[var(--text-primary)]">
            {project.teamMembers.length}
          </span>
          {project.teamMembers.length === 1 ? "Member" : "Members"}
        </span>

        {/* Divider */}
        <span
          aria-hidden="true"
          className="h-3 w-px bg-[var(--border-primary)]"
        />

        {/* Publications */}
        <div
          className="inline-flex items-center gap-1.5"
          aria-label={`View publications for ${project.title}`}
        >
          <BookOpen
            className="h-3.5 w-3.5 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[var(--text-primary)]">
            {publicationCount}
          </span>
          {publicationCount === 1 ? "Publication" : "Publications"}
        </div>
      </div>
    </motion.article>
  );
}
