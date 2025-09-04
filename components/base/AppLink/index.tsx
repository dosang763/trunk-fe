"use client";

import { Link } from "@/i18n/routing";
import { useIsActiveLink } from "../../../hooks/useIsActiveLink";
import classNames from "classnames";
import React from "react";

interface AppLinkProps {
  children?: string | React.ReactNode;
  to: string;
  query?: string;
  className?: string;
  activeClassName?: string;
  exact?: boolean;
  onClick?: () => void;
}

function AppLink({
  to,
  query,
  children,
  activeClassName = "",
  className,
  exact,
  ...props
}: AppLinkProps) {
  const isActive = useIsActiveLink({ to, exact });
  console.log(isActive, "isActive");

  const linkClasses = classNames("transition-colors duration-200", className, {
    [activeClassName]: isActive,
    active: isActive,
  });

  return (
    <Link
      className={linkClasses}
      href={query ? to + "?" + (query || "") : to}
      {...props}
    >
      {children}
    </Link>
  );
}

export default AppLink;
