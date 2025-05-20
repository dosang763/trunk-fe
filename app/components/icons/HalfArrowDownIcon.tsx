import React from "react";
import Icon from "../bases/Icon";

type Props = {
  className?: string;
};

export default function HalfArrowDownIcon({ className }: Props): React.ReactElement {
  return (
    <Icon className={className}>
      <path
        d="M18 15.0016L12.0016 9L6 14.9984"
        stroke="#B7BAD3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Icon>
  );
}
