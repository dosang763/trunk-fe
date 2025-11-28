import SiteBasicIcon from "@/public/logos/logo-detail-header.svg";
import LogoHeaderMobileIcon from "@/public/logos/logo-header-mobile2.svg";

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
  const { contentDetail, episodeDetail, onHandleBackList, onHandleBackHome } =
    useContent();
  const content = contentDetail?.content;
  const t = useTranslations("common");
  const [isMobile] = useWindowResizeMobile(1024);

  console.log(contentDetail, episodeDetail);

  return (
    <div
      className={classNames(
        "fixed top-0 left-0 right-0 transition-transform duration-300 flex items-center bg-family-safe h-[60px] w-full transform z-50",
        {
          "-translate-y-full": isHiddenHeader,
        }
      )}
    >
      <div
        className={classNames(
          "flex container max-w-6xl1 mx-auto px-5 items-center",
          {
            "!pl-0 !pr-5": isMobile,
          }
        )}
      >
        <Link href="/" passHref>
          <div className="relative hidden lg:block">
            <SiteBasicIcon className="text-white" />
          </div>
        </Link>
        <div className="flex flex-row items-center lg:justify-center lg:ml-[30px] gap-[12px] lg:gap-0 w-full">
          {isMobile && (
            <div
              className="bg-primary w-[60px] h-[60px] flex items-center justify-center flex-shrink-0"
              onClick={onHandleBackHome}
            >
              <LogoHeaderMobileIcon />
            </div>
          )}
          <div
            className="flex flex-col lg:flex-row items-start lg:items-center min-w-0 gap-[2px] lg:gap-0 justify-center cursor-pointer"
            onClick={onHandleBackList}
          >
            <div
              className="ml-0 lg:ml-[15px] text-white font-bold lg:font-medium"
              style={getTitleTruncationStyles(isMobile ? 1 : 2)}
            >
              {episodeDetail?.title || content?.title}
            </div>
            <div
              className={classNames(
                "h-[20%] min-h-[1em] w-px border-t-0 bg-neutral-gray8/16 mx-2.5 hidden lg:block"
              )}
            />
            <div className="text-neutral-gray8/60 font-medium  text-[12px] lg:text-[16px]">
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
