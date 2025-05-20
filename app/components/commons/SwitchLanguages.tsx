import classNames from "classnames";
import { useRouter } from "next/router";
import React, { useCallback, useState } from "react";
import { useMouseClick } from "../../hooks/common";

interface Props extends React.BaseHTMLAttributes<HTMLDivElement> {
  bOnMainMenu?: boolean;
}

export const SwitchLanguages = ({ className, bOnMainMenu }: Props) => {
  const router = useRouter();
  const { pathname, asPath, query } = router;
  const [isExpand, setIsExpand] = useState(false);

  useMouseClick(() => {
    setIsExpand(false);
  });

  const handleOnBalanceClicked = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      setIsExpand(!isExpand);
    },
    [isExpand],
  );

  const handleOnExpandedPanelClicked = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
  }, []);

  const handleSwitchKorean = useCallback(() => {
    router.push({ pathname, query }, asPath, { locale: "ko" });
  }, [router]);

  const handleSwitchEnglish = useCallback(() => {
    router.push({ pathname, query }, asPath, { locale: "en" });
  }, [router]);

  const renderSwitchLanguages = useCallback(() => {
    return (
      <div
        onClick={handleOnBalanceClicked}
        className={classNames(className, "relative select-none")}
      >
        <div
          className={classNames(
            "font-semibold text-base",
            "flex cursor-pointer items-center",
            "px-4 h-10 rounded-xl border-[#474747] border-solid border-[2px]",
            "max-w-[250px] lg:w-auto",
            bOnMainMenu ? "text-black dark:text-white" : "text-white",
          )}
        >
          {router.locale === "en" ? "EN" : "EN"}
        </div>
        {/* {isExpand && (
                    <div
                        className={classNames(
                            "absolute -right-2 lg:right-0 dark:bg-[#272829] py-3 px-2 lg:px-3 gap-2",
                            bOnMainMenu ? "bottom-12" : "top-header",
                            "flex flex-col items-center justify-center h-fit",
                            "bg-white rounded-xl shadow-lg border dark:border-transparent"
                        )}
                        onClick={handleOnExpandedPanelClicked}
                    >
                        <div
                            className="text-red-600 cursor-pointer hover:text-yellow-400"
                            onClick={handleSwitchKorean}
                        >
                            Korean
                        </div>
                        <div
                            className="text-red-600 cursor-pointer hover:text-yellow-400"
                            onClick={handleSwitchEnglish}
                        >
                            English
                        </div>
                    </div>
                )} */}
      </div>
    );
  }, [
    bOnMainMenu,
    className,
    handleOnBalanceClicked,
    handleOnExpandedPanelClicked,
    handleSwitchEnglish,
    handleSwitchKorean,
    isExpand,
    router.locale,
  ]);

  const renderContent = useCallback((): React.ReactElement => {
    return renderSwitchLanguages();
  }, [renderSwitchLanguages]);

  return renderContent();
};
