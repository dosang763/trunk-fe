import React from "react";
import Icon from "../bases/Icon";

type Props = {
  className?: string;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
};

export const TagIcon = ({ className, viewBoxHeight = 48, viewBoxWidth = 48 }: Props) => {
  return (
    <Icon className={className} viewBoxWidth={viewBoxWidth} viewBoxHeight={viewBoxHeight}>
      <circle cx="24.0098" cy="24" r="24" fill="#27AE60" />
      <path
        d="M33.1041 26.6226L26.6511 33.0756C26.3135 33.4136 25.8553 33.6035 25.3776 33.6035C24.8998 33.6035 24.4417 33.4136 24.1041 33.0756L16.0195 25L16.0195 16H25.0195L33.1041 24.0845C33.802 24.7866 33.802 25.9205 33.1041 26.6226Z"
        fill="white"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.2695 22.5C21.9599 22.5 22.5195 21.9403 22.5195 21.25C22.5195 20.5597 21.9599 20 21.2695 20C20.5792 20 20.0195 20.5597 20.0195 21.25C20.0195 21.9403 20.5792 22.5 21.2695 22.5Z"
        fill="#27AE60"
      />
    </Icon>
  );
};
