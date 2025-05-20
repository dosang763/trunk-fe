import React from "react";
import Icon from "../bases/Icon";

export default function InfoIcon({ className }: { className?: string }): React.ReactElement {
  return (
    <Icon className={className} viewBoxWidth={5} viewBoxHeight={14}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1 6C1 5.44772 1.44772 5 2 5H2.5C3.32843 5 4 5.67157 4 6.5V12C4 12.5523 3.55228 13 3 13C2.44772 13 2 12.5523 2 12V7C1.44772 7 1 6.55228 1 6Z"
      />
      <path d="M4.25 2.25C4.25 2.94036 3.69036 3.5 3 3.5C2.30964 3.5 1.75 2.94036 1.75 2.25C1.75 1.55964 2.30964 1 3 1C3.69036 1 4.25 1.55964 4.25 2.25Z" />
    </Icon>
  );
}
