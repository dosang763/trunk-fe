import SiteBasicIcon from "@/public/logos/logo-smiletoon-gray.svg";
import ChevronLeft24Icon from "@/public/icons/chevron-left24.svg";

import useContent from "@/hooks/useContent";
import classNames from "classnames";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { getTitleTruncationStyles } from "@/utils/titleTruncation";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

interface EpisodeDetailHeaderProps {
  isHiddenHeader: boolean;
}
const EpisodeDetailHeader = ({ isHiddenHeader }: EpisodeDetailHeaderProps) => {
  const { contentDetail, episodeDetail, onHandleBackList } = useContent();
  const content = contentDetail?.content;
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(768);

  return (
    <div
      className={classNames(
        "fixed top-0 left-0 right-0 transition-transform duration-300 flex items-center bg-[rgba(47,47,47,1)] h-[69px] w-full transform z-50",
        {
          "-translate-y-full": isHiddenHeader,
        }
      )}
    >
      <div className="flex container max-w-6xl1 mx-auto px-5 items-center">
        <Link href="/" passHref>
          <div className="relative hidden lg:block">
            <SiteBasicIcon className="text-white" />
          </div>
        </Link>
        <div className="flex flex-row items-center lg:ml-[30px] gap-5 lg:gap-0">
          <ChevronLeft24Icon
            className="text-white cursor-pointer shrink-0"
            onClick={onHandleBackList}
          />
          <div className="flex flex-col lg:flex-row items-start lg:items-center min-w-0">
            <div
              className="ml-0 lg:ml-[15px] text-white font-medium lg:font-normal cursor-pointer"
              style={getTitleTruncationStyles(isMobile ? 1 : 2)}
              onClick={onHandleBackList}
            >
              {content?.title}
            </div>
            <div
              className={classNames(
                "h-[20%] min-h-[1em] w-px border-t-0 bg-neutral-gray8/16 mx-2.5 hidden lg:block"
              )}
            />
            <div className="text-neutral-gray8/60 font-bold lg:font-normal">
              {t("episode.episode")}{" "}
              {episodeDetail?.episodeString || episodeDetail?.episodeNumber}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EpisodeDetailHeader;
