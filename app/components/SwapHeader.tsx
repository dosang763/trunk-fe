import cn from "classnames";
import React, { useCallback, useContext } from "react";
import AppContext from "../contexts/AppContext";
import { walletActions } from "../features/profile/walletSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import TransferIcon from "./icons/TransferIcon";

type Props = {
  className?: string;
};

const TransferHeader = ({ className }: Props) => {
  const dispatch = useAppDispatch();
  const { transferFromGlobalCoin } = useAppSelector((state) => state.wallet);
  const { theme } = useAppSelector((state) => state.accessibility);

  const { lang } = useContext(AppContext).state;

  const handleClickTransferBtn = useCallback(() => {
    dispatch(walletActions.handleSwitchSwap());
  }, [dispatch]);

  return (
    <React.Fragment>
      <div className={cn("relative mb-[24px]", className)}>
        <div className={cn("w-full h-[70px] lg:h-[70px] flex")}>
          <div
            className={cn(
              "h-full box-border border-[2px] bg-[#FAEEE5] dark:bg-[#49443B] rounded-l-xl border-r-0 w-full",
              theme === "light" ? "border-[#F5E5D9]" : "border-[#49443B]",
              "px-4 lg:px-10 grid grid-cols-2 items-center",
            )}
          >
            <div className="text-h7 text-black/50 dark:text-[#898989] hidden lg:block">
              {lang["wallet/from"]}:
            </div>
            <div className="text-base lg:text-h6 font-semibold dark:text-white">
              {transferFromGlobalCoin ? `${lang["swap/flkz"]}` : `${lang["swap/ep"]}`}
            </div>
          </div>
          <div
            className={cn(
              "border-t-[35px] border-b-[35px] border-t-transparent border-b-transparent",
              "border-l-[35px]",
              theme === "light" ? "border-[#F5E5D9]" : "border-[#49443B]",
              "relative",
            )}
          >
            <div
              className={cn(
                "border-t-[33px] border-b-[33px] border-t-transparent border-b-transparent",
                "border-l-[33px]",
                "absolute -top-[33px] -left-[35px]",
                theme === "light" ? "border-[#FAEEE5]" : "border-[#49443B]",
              )}
            ></div>
          </div>
          <div className="w-8"></div>
          <div
            className={cn(
              "border-t-[35px] border-b-[35px] border-t-transparent border-b-transparent",
              "border-r-[35px]",
              theme === "light" ? "border-[#F5E5D9]" : "border-[#49443B]",
              "relative",
            )}
          >
            <div
              className={cn(
                "border-t-[33px] border-b-[33px] border-t-transparent border-b-transparent",
                "border-r-[33px]",
                "absolute -top-[33px] -right-[35px]",
                theme === "light" ? "border-[#FAEEE5]" : "border-[#49443B]",
              )}
            ></div>
          </div>
          <div
            className={cn(
              "h-full box-border border-[2px] bg-[#FAEEE5] dark:bg-[#49443B] rounded-r-xl border-l-0 w-full",
              theme === "light" ? "border-[#F5E5D9]" : "border-[#49443B]",
              "px-4 lg:px-10 items-center",
              "flex justify-between",
              "grid grid-cols-2",
            )}
          >
            <div className="text-h7 text-black/50 dark:text-[#898989] hidden lg:block">
              {lang["wallet/to"]}:
            </div>
            <div
              className={cn(
                "text-base lg:text-h6 font-semibold dark:text-white",
                "flex items-center gap-4",
              )}
            >
              {!transferFromGlobalCoin ? `${lang["swap/flkz"]}` : `${lang["swap/ep"]}`}
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-0 flex justify-center w-full items-center h-[100%]">
          <div
            className="w-[41px] h-[41px] lg:w-[70px] lg:h-[70px] bg-main/10 rounded-[50%] p-[3px] lg:p-[5px] cursor-pointer"
            onClick={handleClickTransferBtn}
          >
            <div className="btn-transfer w-full h-full rounded-[50%] flex items-center justify-center">
              <TransferIcon className="fill-white" />
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default TransferHeader;
