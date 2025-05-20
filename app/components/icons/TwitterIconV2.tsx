import React from "react";
import Icon from "../bases/Icon";

interface Props {
  className?: string;
}

export const TwitterIconV2 = ({ className }: Props) => {
  return (
    <Icon className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M9.02942 10.9911L0 0H7.15194L12.7257 6.79324L18.6804 0.0305865H22.6193L14.6302 9.11439L24.1031 20.6598H16.9725L10.9372 13.3133L4.49398 20.6394H0.533727L9.02942 10.9911ZM18.0118 18.6233L4.38533 2.03645H6.1118L19.7212 18.6233H18.0118Z"
      />
    </Icon>
  );
};
