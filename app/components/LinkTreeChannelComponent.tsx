import { useCallback } from "react";
import { LINK_TREE_CATEGORY, TLinkTree } from "../classes/LinkTree";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import CoingeckoIcon from "./icons/CoingeckoIcon";
import CoinMarketCapIcon from "./icons/CoinMarketCapIcon";
import { FacebookIconV2 } from "./icons/FacebookIconV2";
import InstagramIcon from "./icons/InstagramIcon";
import { LinkedinIconV2 } from "./icons/LinkedinIconV2";
import ShareIcon from "./icons/ShareIcon";
import { SnsDiscordIcon } from "./icons/SnsDiscordIcon";
import { SnsMailIcon } from "./icons/SnsMailIcon";
import { SnsMediumIcon } from "./icons/SnsMediumIcon";
import { SnsTelegramIconV2 } from "./icons/SnsTelegramIconV2";
import { TelegramIconV3 } from "./icons/TelegramIconV3";
import WhitePaperIcon from "./icons/WhitePaperIcon";
import { YoutubeIcon } from "./icons/Youtube";
import linkTreeApi from "../services/query/endpoints/linkTree";
import { TwitterIconV2 } from "./icons/TwitterIconV2";

interface Props {
  channel: TLinkTree;
}

const LinkTreeChannelComponent = ({ channel }: Props) => {
  const { theme } = useAppSelector((state) => state.accessibility);
  const dispatch = useAppDispatch();
  const [updateLinkTreeViewCount] = linkTreeApi.useLazyUpdateLinkTreeViewCountQuery();

  const renderIconBaseOnChannel = useCallback(() => {
    switch (channel.categories2) {
      case LINK_TREE_CATEGORY.WHITEPAPER:
        return <WhitePaperIcon className="w-[33px] h-[24px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.COINGECKO:
        return <CoingeckoIcon className="w-[28px] h-[28px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.COINMARKETCAP:
        return <CoinMarketCapIcon className="w-[28px] h-[28px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.TELEGRAM_CHANNEL:
        return <TelegramIconV3 className="w-[27px] h-[23px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.TELEGRAM_CHAT:
        return <SnsTelegramIconV2 className="w-[36px] h-[23px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.MEDIUM:
        return <SnsMediumIcon className="w-[32px] h-[19px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.TWITTER:
        return <TwitterIconV2 className="w-[25px] h-[21px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.DISCORD_SERVER:
        return <SnsDiscordIcon className="w-[25px] h-[19px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.FACEBOOK:
        return <FacebookIconV2 className="w-[22px] h-[22px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.YOUTUBE:
        return <YoutubeIcon isDarkTheme={theme === "dark"} className="w-[28px] h-[19px]" />;
      case LINK_TREE_CATEGORY.LINKEDIN:
        return <LinkedinIconV2 className="w-[18px] h-[18px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.EMAIL:
        return <SnsMailIcon className="w-[28px] h-[18px] dark:fill-white" />;
      case LINK_TREE_CATEGORY.INSTAGRAM:
        return (
          <InstagramIcon
            isDarkTheme={theme === "dark"}
            className="w-[28px] h-[28px] dark:fill-white"
          />
        );
      default:
        break;
    }
  }, [channel.categories2, theme]);

  const handleClickShare = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/share-this-link",
          propsState: {
            linkUrl: channel.url,
          },
        }),
      );
    },
    [dispatch, channel.url],
  );

  const handleClickLinkTree = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      updateLinkTreeViewCount(Number(channel.id));
      window.open(channel.url, "_blank")?.focus();
    },
    [channel.url, updateLinkTreeViewCount, channel.id],
  );

  const handleRenderCategoriesName = useCallback((category: LINK_TREE_CATEGORY) => {
    if (category === LINK_TREE_CATEGORY.TWITTER) {
      return "X (Twitter)";
    }
    return category;
  }, []);

  return (
    <div
      onClick={(e) => handleClickLinkTree(e)}
      className="cursor-pointer w-full h-[50px] pl-[10px] justify-between items-center lg:pl-[5px] flex py-[4px] gap-[10px] lg:gap-[10px] lg:py-[20px] border-[#000] dark:border-[#FFFFFFE5] rounded-[10px] group border-[2px] relative dark:hover:border-[#FFFFFFE5]"
    >
      <div className="flex items-center">
        <div className="w-[100px] flex items-center justify-center">
          {renderIconBaseOnChannel()}
        </div>
        <div className="text-[16px] leading-[16px] dark:text-white">
          {handleRenderCategoriesName(channel.categories2)}
        </div>
      </div>
      <div
        className="p-[16px] border-l-[1px] border-[#00000026] dark:border-[#FFFFFF26]"
        onClick={(event) => handleClickShare(event)}
      >
        <ShareIcon className=" w-[18px] h-[18px] fill-icon dark:fill-icon-dark" />
      </div>
    </div>
  );
};

export default LinkTreeChannelComponent;
