import React from "react";
import Icon from "../bases/Icon";

export default function Email({ className }: { className?: string }): React.ReactElement {
  return (
    <Icon className={className} viewBoxWidth={45} viewBoxHeight={44} fill="#E3F2FD">
      <rect x="0.5" width="44" height="44" rx="10" fill="#E3F2FD" />
      <path
        d="M15.1875 16.75L21.8596 21.5403C22.2449 21.8168 22.7551 21.8168 23.1404 21.5403L29.8125 16.75M15.75 29H29.25C30.4926 29 31.5 27.9553 31.5 26.6667V17.3333C31.5 16.0447 30.4926 15 29.25 15H15.75C14.5074 15 13.5 16.0447 13.5 17.3333V26.6667C13.5 27.9553 14.5074 29 15.75 29Z"
        stroke="#2196F3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Icon>
  );
}
