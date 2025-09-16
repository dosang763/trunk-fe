import Search36Icon from "@/public/icons/search36.svg";

import classNames from "classnames";
import TopBingedSeries from "./TopBingedSeries";
import { useTranslations } from "next-intl";

interface SearchEmptyProps {
  className?: string;
}
const SearchEmpty = ({ className }: SearchEmptyProps) => {
  const t = useTranslations("common");
  return (
    <>
      <div
        className={classNames(
          "bg-tertiary/8 flex justify-center items-center rounded-lg dark:bg-tertiary/18",
          className
        )}
      >
        <div className="py-[50px] text-center">
          <Search36Icon className="mx-auto mb-5! text-black dark:text-white" />
          <div className="text-huge font-bold text-primary2 dark:text-white">
            {t("search.search-note")}
          </div>
          <div className="whitespace-pre-line text-sm leading-5 font-medium mt-[5px] text-secondary/60 dark:text-white/70">
            {t("search.search-note-2")}
          </div>
        </div>
      </div>
      <TopBingedSeries className="my-[30px] justify-center text-[24px] leading-[28px]" />
    </>
  );
};

export default SearchEmpty;
