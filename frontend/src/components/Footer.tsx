
import { Link } from "react-router-dom";
import main_logo from "../../src/assets/logo/lab-logo.png"

import { MapPin, Mail, Phone, Globe } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { useSettings } from "@/lib/useContent";

export function Footer() {
  const settings = useSettings();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    research: [
      { label: "Smart Microfluidic Systems", href: "/research/smart-microfluidic-systems" },
      { label: "Microactuators", href: "/research/microactuator" },
      { label: "Energy Harvesting", href: "/research/energy-harvesting" },
      { label: "Research and Innovation", href: "/research/research-innovation" },
      { label: "Training and Capacity Building", href: "/research/training-capacity-building" },
      { label: "Image Processing & Computer Vision", href: "/research/image-processing" },
      { label: "AI & Machine Learning", href: "/research/ai-ml" },
    ],
    resources: [
      { label: "Projects", href: "/projects" },
      { label: "Publications", href: "/publications" },
      { label: "People", href: "/people" },
      { label: "Facilities", href: "/facilities" },
      { label: "News & Events", href: "/news-and-events" },
    ],
    opportunities: [
      { label: "Join Our Lab", href: "/join" },
      { label: "M.Sc. Projects", href: "/join#masters" },
      { label: "Hons Student Research", href: "/join#hons" },
      { label: "Visiting Researchers", href: "/join#visiting" },
    ],
    about: [
      { label: "About Smart Lab", href: "/about" },
      { label: "Principal Investigator", href: "/about#pi" },
      { label: "Mission & Vision", href: "/about#mission" },
      { label: "History", href: "/about#history" },
      { label: "Contact Us", href: "/contact" },
    ],
  };

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/smart-lab-iu", label: "GitHub" },
    { icon: FaLinkedin, href: "https://linkedin.com/company/smart-lab-iu", label: "LinkedIn" },
    { icon: FaXTwitter, href: "https://twitter.com/smart_lab_iu", label: "X (Twitter)" },
    { icon: FaYoutube, href: "https://youtube.com/@smartlab_iu", label: "YouTube" },
  ];

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-primary)]" role="contentinfo">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">

          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2 space-y-6">
            <Link to="/" className="inline-flex items-center" aria-label="Smart Lab - Home">
                          <img
              src={main_logo}
              className="max-w-24"
              alt="Smart Lab Logo"
            />
            </Link>

            <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-xs">
              Advancing the frontiers of intelligent systems, robotics, and embedded electronics through interdisciplinary research, innovation, and education.
            </p>

            <div className="flex flex-wrap gap-3 text-sm text-[var(--text-tertiary)]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <address className="not-italic">
                  Department of EEE, Islamic University, Kushtia-7003, Bangladesh
                </address>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="hover:text-[var(--accent-primary)] transition-colors">
                  {settings.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <a href={`tel:${settings.phone}`} className="hover:text-[var(--accent-primary)] transition-colors">
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Research Column */}
          <nav aria-label="Research areas">
            <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Research</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.research.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources Column */}
          <nav aria-label="Resources">
            <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Resources</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Opportunities Column */}
          <nav aria-label="Opportunities">
            <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">Opportunities</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.opportunities.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* About Column */}
          <nav aria-label="About">
            <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] mb-4">About</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--border-primary)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-tertiary)]">
            © {currentYear} Smart Lab, Islamic University, Kushtia. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-[var(--text-tertiary)]">
            <a href="/privacy" className="hover:text-[var(--accent-primary)] transition-colors">Privacy Policy</a>
            <a href="/accessibility" className="hover:text-[var(--accent-primary)] transition-colors">Accessibility</a>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>English</span>
            </span>
          </div>
        </div>

        {/* Disclaimer */}
        <details className="mt-8 group">
          <summary className="text-xs text-[var(--text-tertiary)] cursor-pointer hover:text-[var(--text-secondary)] transition-colors flex items-center gap-1 select-none">
            <span>Disclaimer: This is a fictional prototype for demonstration purposes.</span>
            <span className="text-[var(--accent-primary)]">▸</span>
          </summary>

          <div className="mt-3 p-4 bg-[var(--bg-tertiary)] rounded-lg text-xs text-[var(--text-tertiary)] leading-relaxed">
            <p>{settings.disclaimer}</p>
          </div>
        </details>
      </div>
    </footer>
  );
}
