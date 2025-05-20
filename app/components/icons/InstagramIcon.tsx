import React from "react";
import Icon from "../bases/Icon";

export default function InstagramIcon({
  className,
  isDarkTheme,
}: {
  className?: string;
  isDarkTheme?: boolean;
}): React.ReactElement {
  return (
    <Icon className={className} viewBoxWidth={28} viewBoxHeight={28}>
      <rect width="28" height="28" rx="5" fill={isDarkTheme ? "white" : "black"} />
      <path
        d="M19.3 7.69971C18.7 7.69971 18.1 8.19971 18.1 8.89971C18.1 9.59971 18.6 10.0997 19.3 10.0997C20 10.0997 20.5 9.59971 20.5 8.89971C20.4 8.19971 19.9 7.69971 19.3 7.69971Z"
        fill={isDarkTheme ? "black" : "white"}
      />
      <path
        d="M14 9.2002C11.3 9.2002 9.09998 11.4002 9.09998 14.1002C9.09998 16.8002 11.3 19.0002 14 19.0002C16.7 19.0002 18.9 16.8002 18.9 14.1002C19 11.4002 16.8 9.2002 14 9.2002ZM14 17.3002C12.3 17.3002 10.8 15.9002 10.8 14.1002C10.8 12.4002 12.2 10.9002 14 10.9002C15.7 10.9002 17.2 12.3002 17.2 14.1002C17.2 15.9002 15.8 17.3002 14 17.3002Z"
        fill={isDarkTheme ? "black" : "white"}
      />
      <path
        d="M18 4H10C6.7 4 4 6.7 4 10V18C4 21.3 6.7 24 10 24H18C21.3 24 24 21.3 24 18V10C24 6.7 21.3 4 18 4ZM22.1 18C22.1 20.3 20.2 22.1 18 22.1H10C7.7 22.1 5.9 20.2 5.9 18V10C5.9 7.7 7.8 5.9 10 5.9H18C20.3 5.9 22.1 7.8 22.1 10V18Z"
        fill={isDarkTheme ? "black" : "white"}
      />
    </Icon>
  );
}
