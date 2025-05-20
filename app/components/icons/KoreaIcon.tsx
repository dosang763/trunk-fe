import React from "react";
import Icon from "../bases/Icon";

export default function KoreaIcon({ className }: { className?: string }): React.ReactElement {
  return (
    <Icon className={className} viewBoxWidth={512} viewBoxHeight={512}>
      <path fill="#fff" fillRule="evenodd" d="M0 0h512v512H0Z" />
      <g fillRule="evenodd" transform="rotate(-56.3 367.2 -111.2) scale(9.375)">
        <g id="flag-icon/korea/b">
          <path id="flag-icon/korea/a" d="M-6-26H6v2H-6Zm0 3H6v2H-6Zm0 3H6v2H-6Z" />
          <use xlinkHref="#flag-icon/korea/a" width="100%" height="100%" y="44" />
        </g>
        <path stroke="#fff" d="M0 17v10" />
        <path fill="#cd2e3a" d="M0-12a12 12 0 0 1 0 24Z" />
        <path fill="#0047a0" d="M0-12a12 12 0 0 0 0 24A6 6 0 0 0 0 0Z" />
        <circle cy="-6" r="6" fill="#cd2e3a" />
      </g>
      <g fillRule="evenodd" transform="rotate(-123.7 196.5 59.5) scale(9.375)">
        <use xlinkHref="#flag-icon/korea/b" width="100%" height="100%" />
        <path stroke="#fff" d="M0-23.5v3M0 17v3.5m0 3v3" />
      </g>
    </Icon>
  );
}
