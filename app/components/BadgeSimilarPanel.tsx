import cn from "classnames";
import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect } from "react";
import AppContext from "../contexts/AppContext";
import { useAppSelector } from "../hooks/common";
import nftsApi from "../services/query/endpoints/nfts";
import { getTokenName } from "../utils/common";
import { formatIntBalance } from "../utils/format";
import Panel from "./commons/Panel";

interface Props {
  className?: string;
}

const BadgeSimilarPanel = ({ className }: Props) => {
  const { badgeDetail, similarBadges } = useAppSelector((state) => state.badge);
  const { badge } = badgeDetail;
  const [getSimilarBadge] = nftsApi.useLazyGetSimilarBadgeQuery();
  const { lang } = useContext(AppContext).state;

  useEffect(() => {
    if (!badge?.id) return;
    getSimilarBadge(badge.id as number);
  }, [getSimilarBadge, badge]);

  return (
    <Panel className={cn("pt-5 px-[20px] sm:px-6 pb-9 !rounded-none md:!rounded-md", className)}>
      <div className="text-h6 font-semibold mb-2 dark:text-white">{lang["comp/similar-items"]}</div>
      {similarBadges.length > 0 && (
        <div
          className={cn(
            "mt-5 pb-2 flex flex-wrap justify-center sm:justify-start items-center gap-1 sm:gap-0",
            "lg:grid lg:grid-cols-4 lg:justify-start",
          )}
        >
          {similarBadges.slice(0, 4).map((item, index) => (
            <div key={index} className="max-w-[158px] w-[50%] sm:w-[25%] min-w-[124px]">
              <Link href={`/marketplace/badge/${item.nft.id}`}>
                <div
                  className={cn(
                    "relative text-h9 w-[158px] sm:w-sub-card-w h-sub-card-h rounded-xl min-w-[120px] min-h-[162px]",
                    "flex flex-col items-center justify-between grow-0 shrink-0",
                    "cursor-pointer pb-4 bg-white dark:bg-[#0F0F0F] border border-black/10 dark:border-white/15",
                  )}
                >
                  <div
                    className="w-full h-full bg-[#FFCACA] bg-cover bg-center rounded-t-xl flex justify-center items-center"
                    style={{ backgroundImage: `url(${item.nft?.imageUrl})` }}
                  ></div>
                  <div className="pt-2 mt-1 text-black/70 dark:text-white/70 flex flex-row justify-center w-full">
                    <div className="whitespace-nowrap overflow-hidden text-ellipsis max-w-[50%]">
                      {formatIntBalance(item.nft.price)}
                    </div>
                    <div className="ml-1">{getTokenName(item.nft.token)}</div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      )}
      {similarBadges.length === 0 && (
        <div className="flex flex-col flex-grow justify-center items-center mt-5">
          <Image
            src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/no-item-marketplace.png`}
            alt=""
            height="70px"
            width="70px"
          />
          <div className="text-base text-black/30 dark:text-white/30 mt-2">
            {lang["common/no-items"]}
          </div>
        </div>
      )}
    </Panel>
  );
};

export default BadgeSimilarPanel;
