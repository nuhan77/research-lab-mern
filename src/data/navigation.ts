export const navItems = [
  { key: "home", type: "link" as const, label: "Home", href: "/" },
  { key: "about", type: "link" as const, label: "About", href: "/about" },
  {
    key: "research",
    type: "dropdown" as const,
    label: "Research",
    href: "/research",
    children: [
      { key: "overview", label: "Overview", href: "/research" },
      { key: "robotics", label: "Intelligent Robotics", href: "/research/intelligent-robotics" },
      { key: "embedded", label: "Embedded Systems & IoT", href: "/research/embedded-iot" },
      { key: "sensing", label: "Intelligent Sensing", href: "/research/intelligent-sensing" },
      { key: "ai", label: "AI & Machine Learning", href: "/research/ai-ml" },
      { key: "power", label: "Power & Renewable Energy", href: "/research/power-renewable" },
    ],
  },
  { key: "projects", type: "link" as const, label: "Projects", href: "/projects" },
  { key: "publications", type: "link" as const, label: "Publications", href: "/publications" },
  { key: "people", type: "link" as const, label: "People", href: "/people" },
  { key: "news", type: "link" as const, label: "News", href: "/news" },
  {
    key: "more",
    type: "dropdown" as const,
    label: "More",
    href: "#",
    children: [
      { key: "facilities", label: "Facilities", href: "/facilities" },
      { key: "join", label: "Join Our Lab", href: "/join" },
    ],
  },
  { key: "contact", type: "link" as const, label: "Contact", href: "/contact" },
] as const;

export type NavItem = typeof navItems[0];