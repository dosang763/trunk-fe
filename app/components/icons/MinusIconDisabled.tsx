import React from "react";
import Icon from "../bases/Icon";

export default function MinusIconDisabled({
  className,
}: {
  className?: string;
}): React.ReactElement {
  return (
    <Icon className={className}>
      <path
        d="M15.833 9.1665H4.16634C3.94533 9.1665 3.73337 9.2543 3.57709 9.41058C3.42081 9.56686 3.33301 9.77882 3.33301 9.99984C3.33301 10.2209 3.42081 10.4328 3.57709 10.5891C3.73337 10.7454 3.94533 10.8332 4.16634 10.8332H15.833C16.054 10.8332 16.266 10.7454 16.4223 10.5891C16.5785 10.4328 16.6663 10.2209 16.6663 9.99984C16.6663 9.77882 16.5785 9.56686 16.4223 9.41058C16.266 9.2543 16.054 9.1665 15.833 9.1665Z"
        fill="black"
        fillOpacity="0.1"
      />
    </Icon>
  );
}
