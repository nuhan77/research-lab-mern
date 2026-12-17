import { motion } from "motion/react";
import {Link} from "react-router-dom";
import { Home, Search, BookOpen, Zap, Users, FlaskConical } from "lucide-react";
import main_logo from "../../src/assets/logo/lab-logo.png"


export function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-center max-w-md mx-auto"
      >
                    <Link to="/" className="inline-flex items-center" aria-label="Smart Lab - Home">
                          <img
              src={main_logo}
              className="max-w-24"
              alt="Smart Lab Logo"
            />
            </Link>
        
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          className="mb-8"
        >
          <span className="font-mono text-9xl md:text-12xl font-bold text-[var(--accent-primary)]/20">404</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-serif text-4xl md:text-5xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
        >
          Page Not Found
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-[var(--text-secondary)] text-lg mb-10 max-w-sm mx-auto"
        >
          The page you're looking for doesn't exist or has been moved. 
          Let's get you back to exploring our research.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--accent-primary)] text-white font-medium rounded-lg hover:bg-[var(--accent-primary)]/90 transition-all duration-200"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </Link>
          <Link
            to="/research"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[var(--border-primary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--bg-tertiary)] transition-all duration-200"
          >
            <BookOpen className="w-5 h-5" />
            Explore Research
          </Link>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left"
        >
          <Link to="/research" className="p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all group">
            <Zap className="w-5 h-5 text-[var(--accent-primary)] mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">Research Areas</p>
            <p className="text-sm text-[var(--text-tertiary)] mt-1">5 interdisciplinary domains</p>
          </Link>
          <Link to="/projects" className="p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all group">
            <FlaskConical className="w-5 h-5 text-[var(--accent-primary)] mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">Projects</p>
            <p className="text-sm text-[var(--text-tertiary)] mt-1">8 active projects</p>
          </Link>
          <Link to="/publications" className="p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all group">
            <BookOpen className="w-5 h-5 text-[var(--accent-primary)] mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">Publications</p>
            <p className="text-sm text-[var(--text-tertiary)] mt-1">45+ papers</p>
          </Link>
          <Link to="/people" className="p-4 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl hover:border-[var(--accent-primary)]/50 hover:bg-[var(--bg-tertiary)] transition-all group">
            <Users className="w-5 h-5 text-[var(--accent-primary)] mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">Our Team</p>
            <p className="text-sm text-[var(--text-tertiary)] mt-1">12+ researchers</p>
          </Link>
        </motion.div>

        {/* Search Suggestion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 p-6 bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl"
        >
          <p className="text-[var(--text-secondary)] mb-4">Or search for what you need:</p>
          <form action="/search" className="flex gap-2 max-w-md mx-auto">
            <label htmlFor="notfound-search" className="sr-only">Search Smart Lab</label>
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-tertiary)]" />
            <input
              id="notfound-search"
              type="search"
              placeholder="Search publications, projects, people..."
              className="w-full pl-12 pr-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-xl text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] focus:border-transparent"
            />
          </form>
        </motion.div>
      </motion.div>
    </section>
  );
}