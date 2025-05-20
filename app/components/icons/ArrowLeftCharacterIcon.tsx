import React from "react";
import Icon from "../bases/Icon";

type Props = {
  className?: string;
};

export default function ArrowLeftCharacterIcon({ className }: Props): React.ReactElement {
  return (
    <Icon className={className} viewBoxWidth={9} viewBoxHeight={17}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.70679 1.15074C8.89426 1.33827 8.99957 1.59258 8.99957 1.85774C8.99957 2.12291 8.89426 2.37721 8.70679 2.56474L2.41379 8.85774L8.70679 15.1507C8.88894 15.3393 8.98974 15.5919 8.98746 15.8541C8.98518 16.1163 8.88001 16.3672 8.6946 16.5526C8.5092 16.738 8.25838 16.8431 7.99619 16.8454C7.73399 16.8477 7.48139 16.7469 7.29279 16.5647L0.292787 9.56474C0.105316 9.37721 0 9.12291 0 8.85774C0 8.59258 0.105316 8.33827 0.292787 8.15074L7.29279 1.15074C7.48031 0.963271 7.73462 0.857956 7.99979 0.857956C8.26495 0.857956 8.51926 0.963271 8.70679 1.15074Z"
      />
    </Icon>
  );
}
