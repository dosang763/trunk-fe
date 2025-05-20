import React, { useRef } from "react";
import cn from "classnames";
import { useHeightBaseOnWidth } from "../../hooks/useBgImage";

interface Props extends React.BaseHTMLAttributes<HTMLDivElement> {
  className?: string;
  bg?: string;
  percent: string | number;
  customClass?: string;
}

const ItemWithBgImageComponent = ({
  className,
  bg,
  percent,
  customClass,
  children,
}: Props): React.ReactElement => {
  const refElement = useRef(null);
  const [customHeight] = useHeightBaseOnWidth(+percent, refElement);

  return (
    <div
      ref={refElement}
      className={
        className ? className : cn("bg-cover bg-no-repeat w-full", customClass ? customClass : "")
      }
      style={{
        height: customHeight ? customHeight : "",
        backgroundImage: bg ? bg : "",
      }}
    >
      {children}
    </div>
  );
};

export default ItemWithBgImageComponent;
