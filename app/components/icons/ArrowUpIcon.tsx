import React from "react";
import Icon from "../bases/Icon";

function ArrowUpIcon({
  className,
  stroke = undefined,
  strokeWidth = undefined,
}: {
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <Icon className={className} viewBoxHeight={9} viewBoxWidth={16}>
      <path
        stroke={stroke}
        strokeWidth={strokeWidth}
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.99992 0C8.26511 5.66374e-05 8.51943 0.105451 8.70692 0.293L15.7069 7.293C15.8891 7.4816 15.9899 7.7342 15.9876 7.9964C15.9853 8.2586 15.8801 8.50941 15.6947 8.69482C15.5093 8.88023 15.2585 8.9854 14.9963 8.98767C14.7341 8.98995 14.4815 8.88916 14.2929 8.707L7.99992 2.414L1.70692 8.707C1.51832 8.88916 1.26571 8.98995 1.00352 8.98767C0.741321 8.9854 0.490509 8.88023 0.305101 8.69482C0.119692 8.50941 0.0145233 8.2586 0.0122448 7.9964C0.00996641 7.7342 0.110761 7.4816 0.292919 7.293L7.29292 0.293C7.48041 0.105451 7.73472 5.66374e-05 7.99992 0Z"
      />
    </Icon>
  );
}

export default ArrowUpIcon;
