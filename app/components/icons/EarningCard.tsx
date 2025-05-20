import React from "react";
import Icon from "../bases/Icon";

type Props = {
  className?: string;
};

const EarningCard = ({ className }: Props) => {
  return (
    <Icon viewBoxWidth={380} viewBoxHeight={168} className={className}>
      <rect opacity="0.3" x="20" y="8" width="340" height="160" rx="15" fill="#30282B" />
      <rect width="380" height="160" rx="15" fill="#30282B" />
      <path
        opacity="0.05"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M380 25.17V145C380 153.284 373.284 160 365 160H212.317C225.382 83.3503 292.127 25 372.5 25C375.014 25 377.514 25.0571 380 25.17Z"
        fill="#F8F8F8"
      />
      <path
        opacity="0.05"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M244.827 160C244.28 154.574 244 149.07 244 143.5C244 81.3381 278.904 27.3284 330.182 0H365C373.284 0 380 6.71573 380 15V145C380 153.284 373.284 160 365 160H244.827Z"
        fill="#F8F8F8"
      />
    </Icon>
  );
};

export default EarningCard;
