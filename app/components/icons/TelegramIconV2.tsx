import React from "react";
import Icon from "../bases/Icon";

interface Props {
  className?: string;
}

export const TelegramIconV2 = ({ className }: Props) => {
  return (
    <Icon
      className={className}
      fillRule="evenodd"
      clipRule="evenodd"
      viewBoxHeight={19}
      viewBoxWidth={23}
    >
      <path d="M8.88325 12.3791L8.54127 17.4097C9.04376 17.4097 9.26578 17.184 9.54626 16.9163L11.9605 14.6113L16.9831 18.2548C17.9075 18.7556 18.5746 18.4963 18.8048 17.4122L22.102 2.15647C22.4396 0.827611 21.5861 0.2249 20.7018 0.619076L1.34084 7.94919C0.0192757 8.46965 0.0269805 9.19359 1.09995 9.51616L6.06841 11.0388L17.5709 3.91357C18.1139 3.59026 18.6123 3.76408 18.2033 4.12053L8.88297 12.3789L8.88325 12.3791Z" />
    </Icon>
  );
};
