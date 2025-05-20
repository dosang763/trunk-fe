import cn from "classnames";
import React, { useCallback, useContext, useMemo } from "react";
import { DEFAULT_CHAIN_ID, networkOptions } from "../../config/network";
import AppContext from "../../contexts/AppContext";
import { walletActions } from "../../features/profile/walletSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import TransferIcon from "../icons/TransferIcon";

type Props = {
  className?: string;
};

const TransferHeader = ({ className }: Props) => {
  const dispatch = useAppDispatch();
  const { transferFromCryptoWallet, networkClaim, tabSelected, filtersTransferNfts } =
    useAppSelector((state) => state.wallet);
  const { theme } = useAppSelector((state) => state.accessibility);

  const { lang } = useContext(AppContext).state;

  const handleClickTransferBtn = useCallback(() => {
    dispatch(walletActions.handleSwitchTransfer());
    dispatch(
      walletActions.setTransferNftFilters({
        page: 1,
        tokenId: "",
        chainId: DEFAULT_CHAIN_ID,
        total: 0,
      }),
    );
    dispatch(walletActions.clearTransferNftState());
  }, [dispatch]);

  const networkOptionsArr = useMemo(() => {
    if (tabSelected === "transferTokens") return networkOptions;
    return [
      ...networkOptions,
      {
        label: "View all",
        value: "",
      },
    ];
  }, [tabSelected]);

  const handleSelectNetworkClaim = useCallback(
    (value: string | number) => {
      if (tabSelected === "transferTokens") {
        dispatch(walletActions.handleSetNetworkClaim(value));
      } else {
        dispatch(walletActions.setTransferNftState({ total: 0, nftsList: [] }));
        dispatch(
          walletActions.setTransferNftFilters({
            chainId: Number(value) || "",
            page: 1,
            tokenId: "",
          }),
        );
      }
    },
    [dispatch, tabSelected],
  );

  return (
    <React.Fragment>
      <div className={cn("relative block", className)}>
        <div className={cn("w-full h-[70px] flex justify-between")}>
          <div className={cn("w-[49%] flex")}>
            <div
              className={cn(
                "h-full box-border border-[2px] bg-[#FAEEE5] dark:bg-[#49443B] rounded-l-xl border-r-0 w-full",
                theme === "light" ? "border-[#F5E5D9]" : "border-[#49443B]",
                "px-4 lg:px-10 flex gap-[50px] items-center",
              )}
            >
              <div className="text-h7 text-black/50 dark:text-[#898989] hidden lg:block">
                {lang["wallet/from"]}:
              </div>
              <div className="text-[14px] leading-[18px] lg:text-h6 font-semibold dark:text-white whitespace-nowrap lg:whitespace-normal">
                {transferFromCryptoWallet
                  ? `${lang["wallet/crypto-wallet"]}`
                  : `${lang["wallet/spending-wallet"]}`}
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
          </div>
          <div className={cn("w-[49%] flex")}>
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
                "flex gap-[50px]",
                // {
                //     "grid grid-cols-2 lg:px-10": transferFromCryptoWallet,
                //     "flex justify-between": !transferFromCryptoWallet,
                // }
              )}
            >
              <div className="text-h7 text-black/50 dark:text-[#898989] hidden lg:block">
                {lang["wallet/to"]}:
              </div>
              <div
                className={cn(
                  "text-[14px] leading-[18px] lg:text-h6 font-semibold dark:text-white",
                  "flex lg:flex-col lg:!items-start xl:!flex-row xl:!items-center xl:gap-4 whitespace-nowrap lg:whitespace-normal",
                )}
              >
                {!transferFromCryptoWallet
                  ? `${lang["wallet/crypto-wallet"]}`
                  : `${lang["wallet/spending-wallet"]}`}
                {/* {!transferFromCryptoWallet && (
                                    <SelectBox
                                        options={networkOptionsArr}
                                        defaultValue={
                                            tabSelected === "transferTokens"
                                                ? networkClaim
                                                : filtersTransferNfts.chainId
                                        }
                                        onChange={handleSelectNetworkClaim}
                                        customClassName="!w-[170px] !text-base z-10 !font-normal !px-2 !py-1"
                                        iconClassName="dark:fill-gray-3 dark:stroke-gray-3"
                                    />
                                )} */}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-[20px] lg:top-0 left-0 flex justify-center w-full">
          <div
            className="w-[70px] h-[70px] bg-main/10 rounded-[50%] p-[5px] cursor-pointer"
            onClick={handleClickTransferBtn}
          >
            <div className="btn-transfer w-full h-full rounded-[50%] flex items-center justify-center">
              <TransferIcon className="fill-white" />
            </div>
          </div>
        </div>
      </div>
      {/* <div className="block lg:hidden mb-4">
                <div
                    className={cn(
                        "h-[70px] box-border border-[2px] bg-[#FAEEE5] dark:bg-[#49443B] rounded-xl w-full",
                        theme === "light" ? "border-[#F5E5D9]" : "border-[#49443B]",
                        "px-4 lg:px-10 flex items-center justify-center"
                    )}
                >
                    <div className="text-base lg:text-h6 font-semibold dark:text-white">
                        {transferFromCryptoWallet
                            ? `${lang["wallet/crypto-wallet"]}`
                            : `${lang["wallet/spending-wallet"]}`}
                    </div>
                </div>
                <div className="flex justify-center w-full">
                    <div
                        className="w-[70px] h-[70px] bg-main/10 rounded-[50%] p-[5px] cursor-pointer"
                        onClick={handleClickTransferBtn}
                    >
                        <div className="btn-transfer w-full h-full rounded-[50%] flex items-center justify-center">
                            <TransferIcon className="fill-white" />
                        </div>
                    </div>
                </div>
                <div
                    className={cn(
                        "h-[70px] box-border border-[2px] bg-[#FAEEE5] dark:bg-[#49443B] rounded-xl w-full",
                        theme === "light" ? "border-[#F5E5D9]" : "border-[#49443B]",
                        "px-4 lg:px-10 items-center flex",
                        transferFromCryptoWallet ? "justify-center" : "justify-between"
                    )}
                >
                    <div
                        className={cn(
                            "text-base lg:text-h6 font-semibold dark:text-white",
                            "flex flex-col xs:flex-row items-center whitespace-nowrap w-full",
                            transferFromCryptoWallet ? "justify-center" : "justify-between"
                        )}
                    >
                        {!transferFromCryptoWallet
                            ? `${lang["wallet/crypto-wallet"]}`
                            : `${lang["wallet/spending-wallet"]}`}
                        {!transferFromCryptoWallet && (
                            <SelectBox
                                options={networkOptionsArr}
                                defaultValue={
                                    tabSelected === "transferTokens"
                                        ? networkClaim
                                        : filtersTransferNfts.chainId
                                }
                                onChange={handleSelectNetworkClaim}
                                customClassName="!w-fit !max-w-full !text-base z-1 !font-normal !px-2 !py-1"
                                iconClassName="dark:fill-gray-3 dark:stroke-gray-3"
                            />
                        )}
                    </div>
                </div>
            </div> */}
    </React.Fragment>
  );
};

export default TransferHeader;
