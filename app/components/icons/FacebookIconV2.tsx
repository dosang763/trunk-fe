import React from "react";
import Icon from "../bases/Icon";

interface Props {
  className?: string;
}

export const FacebookIconV2 = ({ className }: Props) => {
  return (
    <Icon className={className}>
      <path d="M13.0822 21V10.9655H16.2138L16.6289 7.18587H13.0822L13.0875 5.29411C13.0875 4.30831 13.1844 3.7801 14.6489 3.7801H16.6067V0H13.4746C9.71243 0 8.38825 1.83355 8.38825 4.91699V7.18629H5.17432V10.966H8.38825V21H13.0822Z" />
    </Icon>
  );
};
