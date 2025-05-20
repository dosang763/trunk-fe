import React from "react";
import Icon from "../../bases/Icon";

type Props = {
  className?: string;
};

export const BNBIcon = ({ className }: Props) => {
  return (
    <Icon className={className}>
      <path
        d="M16.624 13.91L19.341 16.6259L11.988 23.9789L4.63601 16.627L7.353 13.91L11.989 18.5699L16.624 13.91ZM21.261 9.274L24 11.99L21.285 14.706L18.5681 11.99L21.261 9.274ZM11.989 9.274L14.7049 11.966L11.988 14.683L9.272 11.99L11.988 9.275L11.989 9.274ZM2.716 9.274L5.41 11.99L2.718 14.682L0 11.99L2.716 9.274ZM11.99 0L19.3421 7.33L16.6249 10.045L11.989 5.40901L7.354 10.069L4.637 7.35301L11.989 0.00099999L11.99 0Z"
        fill="#ECAF53"
      />
    </Icon>
  );
};
