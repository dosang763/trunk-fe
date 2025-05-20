import Image from "next/image";
import { useRouter } from "next/router";
import React, { ReactNode, useCallback, useContext } from "react";
import { MENU_CODE, ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { Button } from "./bases/Button";
import ShoppingCart from "./icons/ShoppingCart";

type Props = {
  title: string;
  description?: string | ReactNode;
  pageType: MENU_CODE.MARKETPLACE | MENU_CODE.EVENTS | MENU_CODE.WEBTOON;
};

const NotFoundData: React.FC<Props> = ({ title, description, pageType }) => {
  const router = useRouter();
  const { lang } = useContext(AppContext).state;

  const handleToMarketPlace = useCallback(() => {
    let url = ROUTER.MARKETPLACE;
    switch (pageType) {
      case MENU_CODE.MARKETPLACE:
        url = ROUTER.MARKETPLACE;
        break;
      case MENU_CODE.EVENTS:
        url = ROUTER.EVENTS;
        break;
      case MENU_CODE.WEBTOON:
        url = ROUTER.WEBTOON;
        break;
      default:
        break;
    }

    router.push(url);
  }, [router]);

  return (
    <div className="h-full flex flex-col items-center justify-center self-center flex-1">
      <Image
        src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-data-character.png`}
        alt=""
        height="150px"
        width="150px"
      />
      <div className="text-h3 font-semibold mt-5 dark:text-white text-center">{title}</div>
      <div className="text-h7 text-black/50 text-center dark:text-white/50">{description}</div>
      <Button
        onClick={handleToMarketPlace}
        className="contained-primary w-[205px] mt-10 stroke-primary-btn"
      >
        {pageType === "marketplace" && <ShoppingCart />}
        <div className="ml-2">
          {pageType === "marketplace"
            ? lang["comp/to-marketplace"]
            : pageType === MENU_CODE.EVENTS
              ? "To Events"
              : "To Webtoon"}
        </div>
      </Button>
    </div>
  );
};

export default NotFoundData;
