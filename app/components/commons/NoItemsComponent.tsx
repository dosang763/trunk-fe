import classNames from "classnames";
import Image from "next/image";
import React, { useContext } from "react";
import AppContext from "../../contexts/AppContext";

type Props = {
  description?: string;
  image?: string;
  classNameImage?: string;
};

const NoItemsComponent = ({ description, image, classNameImage }: Props) => {
  const { lang } = useContext(AppContext).state;
  return (
    <div className="flex flex-col flex-grow justify-center items-center h-full">
      <div className={classNames("w-fit", classNameImage)}>
        <Image
          src={image || `${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-item-marketplace.png`}
          alt=""
          height="150px"
          width="150px"
        />
      </div>
      <div className="text-h6 text-black/30 mt-2 dark:text-white/30 text-center">
        {description || `${lang["common/no-items"]}`}
      </div>
    </div>
  );
};

export default NoItemsComponent;
