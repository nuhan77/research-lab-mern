export type NavChild = {
  key: string;
  label: string;
  href: string;
};

export type NavItem =
  | {
      key: string;
      type: "link";
      label: string;
      href: string;
      children?: undefined;
    }
  | {
      key: string;
      type: "dropdown";
      label: string;
      href: string;
      children: NavChild[];
    };

export const navItems: NavItem[] = [
  { key: "home", type: "link", label: "Home", href: "/" },
  { key: "about", type: "link", label: "About", href: "/about" },
  { key: "research", type: "link", label: "Research", href: "/research" },
  { key: "projects", type: "link", label: "Projects", href: "/projects" },
  { key: "publications", type: "link", label: "Publications", href: "/publications" },
  { key: "people", type: "link", label: "People", href: "/people" },
  { key: "newsEvent", type: "link", label: "News & Events", href: "/news-and-events" },
  { key: "contact", type: "link", label: "Contact", href: "/contact" },
];
