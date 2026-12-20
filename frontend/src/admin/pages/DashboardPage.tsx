"use client";

import { Route } from "react-router-dom";
import { motion } from "motion/react";
import { Users, FolderKanban, BookOpen, Shapes, Newspaper, Images, Mail } from "lucide-react";
import { useAdminAuth } from "../contexts/AdminAuthContext";
import { useAdminContent } from "../contexts/AdminContentContext";

export function DashboardPage() {
  const { user } = useAdminAuth();
  const { dashboard } = useAdminContent();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-medium text-[var(--text-primary)]">
          Welcome back{user ? `, ${user.name.replace(/^Dr\.?\s+/, "")}` : ""}
        </h1>
        <p className="text-[var(--text-secondary)] mt-1">
          Overview of the content stored in MongoDB.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { label: "People", value: dashboard?.people.total ?? 0, icon: Users },
          { label: "Projects", value: dashboard?.projects.total ?? 0, icon: FolderKanban },
          { label: "Publications", value: dashboard?.publications.total ?? 0, icon: BookOpen },
          { label: "Research Areas", value: dashboard?.researchAreas.total ?? 0, icon: Shapes },
          { label: "News", value: dashboard?.news.total ?? 0, icon: Newspaper },
          { label: "Gallery", value: dashboard?.gallery.total ?? 0, icon: Images },
          { label: "Unread Messages", value: dashboard?.messages.unread ?? 0, icon: Mail },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[var(--accent-primary)]" />
                </div>
                <p className="text-3xl font-semibold text-[var(--text-primary)] tabular-nums">
                  {card.value}
                </p>
              </div>
              <p className="text-sm text-[var(--text-tertiary)] mt-2">{card.label}</p>
            </motion.div>
          );
        })}
      </div>

      <p className="text-sm text-[var(--text-tertiary)]">
        All admin routes are protected by JWT. Use the sidebar to manage people,
        projects, publications, research areas, news, messages and admin accounts.
      </p>
    </div>
  );
}

export const DashboardRoute = <Route index element={<DashboardPage />} />;
