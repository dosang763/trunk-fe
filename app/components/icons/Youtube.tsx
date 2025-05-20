import React from "react";
import Icon from "../bases/Icon";

interface Props {
  className?: string;
  isDarkTheme?: boolean;
}

export const YoutubeIcon = ({ className, isDarkTheme }: Props) => {
  return (
    <Icon viewBoxHeight={19} viewBoxWidth={28} className={className}>
      <path
        d="M26.5776 2.97294C26.2647 1.81059 25.3482 0.894118 24.1859 0.581176C22.0624 0 13.5682 0 13.5682 0C13.5682 0 5.07412 0 2.95059 0.558824C1.81059 0.871765 0.871765 1.81059 0.558824 2.97294C0 5.09647 0 9.5 0 9.5C0 9.5 0 13.9259 0.558824 16.0271C0.871765 17.1894 1.78824 18.1059 2.95059 18.4188C5.09647 19 13.5682 19 13.5682 19C13.5682 19 22.0624 19 24.1859 18.4412C25.3482 18.1282 26.2647 17.2118 26.5776 16.0494C27.1365 13.9259 27.1365 9.52235 27.1365 9.52235C27.1365 9.52235 27.1588 5.09647 26.5776 2.97294Z"
        fill={isDarkTheme ? "white" : "black"}
      />
      <path
        d="M10.8635 5.43164V13.5681L17.9271 9.49988L10.8635 5.43164Z"
        fill={isDarkTheme ? "black" : "white"}
      />
    </Icon>
  );
};
