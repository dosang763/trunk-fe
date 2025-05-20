import React from "react";
import Icon from "../bases/Icon";

interface Props {
  className?: string;
}

export const SnsMailIcon = ({ className }: Props) => {
  return (
    <Icon
      viewBoxHeight={17}
      viewBoxWidth={24}
      className={className}
      fillRule="evenodd"
      clipRule="evenodd"
    >
      <g clipPath="url(#clip0_1230_23066)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2.74463 0.5C1.64006 0.5 0.744629 1.39543 0.744629 2.5L11.7446 8.5L22.7446 2.5C22.7446 1.39543 21.8492 0.5 20.7446 0.5H2.74463ZM11.7446 9.5L0.744629 3.5V14.5C0.744629 15.6046 1.64006 16.5 2.74463 16.5H20.7446C21.8492 16.5 22.7446 15.6046 22.7446 14.5V3.5L11.7446 9.5Z"
        />
      </g>
      <defs>
        <clipPath id="clip0_1230_23066">
          <rect width="23" height="17" fill="white" transform="translate(0.367676)" />
        </clipPath>
      </defs>
    </Icon>
  );
};
