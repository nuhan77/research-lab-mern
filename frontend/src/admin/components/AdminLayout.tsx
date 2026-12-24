"use client";

import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  BookOpen,
  Shapes,
  Newspaper,
  Mail,
  Shield,
  Info,
  Home as HomeIcon,
  LogOut,
  ShieldCheck,
  Images,
} from "lucide-react";
import { useAdminAuth } from "../contexts/AdminAuthContext";
import { useTheme } from "@/hooks/useTheme";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/people", label: "People", icon: Users },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/publications", label: "Publications", icon: BookOpen },
  { to: "/admin/research-areas", label: "Research Areas", icon: Shapes },
  { to: "/admin/news", label: "News", icon: Newspaper },
  { to: "/admin/gallery", label: "Gallery", icon: Images },
  { to: "/admin/messages", label: "Messages", icon: Mail },
  { to: "/admin/admins", label: "Admins", icon: Shield },
  { to: "/admin/about", label: "About", icon: Info },
  { to: "/admin/home", label: "Home", icon: HomeIcon },
];

export function AdminLayout() {
  const { user, logout } = useAdminAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden md:flex w-60 flex-col border-r border-[var(--border-primary)] bg-[var(--bg-secondary)]">
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-[var(--border-primary)]">
          <div className="w-9 h-9 rounded-xl bg-[var(--accent-primary)] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-serif text-lg font-medium leading-tight">Smart Lab</p>
            <p className="text-xs text-[var(--text-tertiary)]">Admin Panel</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Admin navigation">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]"
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Main column */}
      <div className="md:pl-60">
        {/* Topbar */}
        <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-[var(--border-primary)] bg-[var(--bg-secondary)] px-6 py-3">
          <p className="text-sm text-[var(--text-tertiary)]">
            Admin / Content Management
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="px-3 py-1.5 text-sm rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors"
            >
              {theme === "light" ? "Dark" : "Light"}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-xs font-semibold text-white">
                {user?.name?.charAt(0) ?? "?"}
              </div>
              <div className="leading-tight">
                <p className="text-sm font-medium text-[var(--text-primary)]">{user?.name}</p>
                <p className="text-xs text-[var(--text-tertiary)]">{user?.role}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate("/admin/login");
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-xl border border-[var(--border-primary)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] transition-colors"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
