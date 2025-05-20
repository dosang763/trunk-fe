import React from "react";
import Icon from "../bases/Icon";

type Props = {
  className?: string;
};

export default function HexagonIcon({ className }: Props): React.ReactElement {
  return (
    <Icon className={className} viewBoxWidth={25} viewBoxHeight={23}>
      <path d="M24.474 9.5338C25.1753 10.7528 25.1753 12.2471 24.474 13.4662L20.1878 20.8852C19.4865 22.1043 18.1888 22.8514 16.7797 22.8514H8.21372C6.81118 22.8514 5.5135 22.1043 4.80568 20.8852L0.525954 13.4662C-0.175318 12.2471 -0.175318 10.7528 0.525954 9.5338L4.81223 2.11474C5.5135 0.895709 6.81118 0.14856 8.22028 0.14856H16.7863C18.1888 0.14856 19.4865 0.895709 20.1943 2.11474L24.4806 9.5338H24.474Z" />
    </Icon>
  );
}
