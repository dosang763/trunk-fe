/* eslint-disable @typescript-eslint/no-explicit-any */

export interface NavLink {
  pathname: string;
  label: string;
  icon?: any;
  children?: any;
  exact?: boolean;
  relative?: boolean;
  roles?: number[];
  defaultIsOpen?: boolean;
  showBadge?: boolean;
}

export interface ILinkItem {
  title: string;
  pathname?: string;
  href?: string;
  icon?: React.ReactNode;
}

export interface ILink {
  title: string;
  pathname?: string;
  children?: ILinkItem[];
  type: "list" | "social";
}

export interface IFooterLink {
  title: string;
  href: string;
}

export const HEADER_NAV_LINKS: NavLink[] = [
  {
    pathname: "/daily",
    label: "Daily",
    exact: true,
  },
  {
    pathname: "/new",
    label: "New",
  },
  {
    pathname: "/popular",
    label: "Popular",
  },
  {
    pathname: "/completed",
    label: "Completed",
  },
];

export const FOOTER_LINKS: IFooterLink[] = [
  {
    title: "Help",
    href: "#",
  },
  {
    title: "Terms",
    href: "#",
  },
  {
    title: "Privacy",
    href: "#",
  },
  {
    title: "Cookie Policy",
    href: "#",
  },
  {
    title: "Cookie Settings",
    href: "#",
  },
];

// export const HEADER_NAV_LINKS_INFO = {
//   ECO_JARDIN: {
//     pathname: "/eco-jardin",
//     label: "Eco Jardin",
//     title: "eco_jardin",
//     exact: true,
//   },
//   SPA: { pathname: "/spa", label: "Spa", title: "spa" },
//   HAIR: { pathname: "/hair", label: "Hair", title: "hair" },
//   MAKE_UP: { pathname: "/make-up", label: "Makeup", title: "makeup" },
//   RESERVATION: {
//     pathname: "/reservation",
//     label: "Reservation",
//     title: "reservation",
//   },
//   EDUCATION: { pathname: "/education", label: "Education", title: "education" },
//   BUSINESS: { pathname: "/business", label: "Business", title: "business" },
// };
