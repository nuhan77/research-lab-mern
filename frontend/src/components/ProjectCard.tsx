import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ChevronRight, GitBranch, Users } from "lucide-react";
import type { Project } from "@/lib/api";
import { ContentImage } from "@/components/ContentImage";

interface ProjectCardProps {
  project: Project;
  /** Stagger delay for the entrance animation, in seconds. */
  delay?: number;
}

/** Shared project card used on the home and projects listing pages. */
export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
    >
      <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden">
        <ContentImage
          src={project.thumbnail}
          alt={`${project.title} thumbnail`}
          zoomOnHover
          imgClassName="absolute inset-0 h-full w-full object-cover"
          fallback={<GitBranch className="w-12 h-12 text-[var(--accent-primary)]/50" aria-hidden="true" />}
        />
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

      <div className="p-6 flex flex-col flex-1 gap-4">
        <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
          <Link
            to={`/projects/${project.id}`}
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-sm text-[var(--text-tertiary)]">
          <span className="font-medium text-[var(--text-secondary)]">Area:</span>{" "}
          {project.category}
          <span className="mx-2" aria-hidden="true">•</span>
          <time dateTime={project.startDate}>
            {new Date(project.startDate).getFullYear()}–
            {project.endDate ? new Date(project.endDate).getFullYear() : "Present"}
          </time>
        </p>

        <p className="text-[var(--text-secondary)] leading-relaxed line-clamp-3">
          {project.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4 text-sm text-[var(--text-tertiary)] pt-4 border-t border-[var(--border-primary)]">
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" aria-hidden="true" />
            {project.teamMembers.length} members
          </span>
          <Link
            to={`/projects/${project.id}`}
            className="text-[var(--accent-primary)] hover:text-[var(--accent-primary)]/80 font-medium flex items-center gap-1"
          >
            Details
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
