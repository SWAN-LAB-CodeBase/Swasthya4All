import type { NavItem } from "@/content/types";

/** In-page sections, in page order. Each href must match a section id. */
export const navigation: readonly NavItem[] = [
  { href: "#overview", label: "Overview" },
  { href: "#organisers", label: "People" },
  { href: "#about-us", label: "About" },
  { href: "#faq", label: "FAQ" },
];

export const workshopNavigation: readonly NavItem[] = [
  { href: "#attend", label: "Register" },
  { href: "#partners", label: "Partners" },
  { href: "#highlights", label: "Highlights" },
  ...navigation,
];
