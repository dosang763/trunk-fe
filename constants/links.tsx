/* eslint-disable @typescript-eslint/no-explicit-any */

import { TModal } from "@/classes/modals";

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
  type: "modal" | "link";
  typeModal?: TModal;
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
    href: "/help?tab=question-answer",
    type: "link",
  },
  {
    title: "Terms",
    href: "/help?tab=terms",
    type: "link",
  },
  {
    title: "Privacy",
    href: "/help?tab=privacy",
    type: "link",
  },
  // {
  //   title: "Cookie Policy",
  //   href: "/help?tab=cookie",
  //   type: "link",
  // },
  // {
  //   title: "Cookie Settings",
  //   href: "#",
  //   type: "modal",
  //   typeModal: "popup/cookie-settings",
  // },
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
