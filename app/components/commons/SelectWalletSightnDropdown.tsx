import cn from "classnames";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { TListWalletAddressOption } from "../../classes/SightnWallet";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { SUPPORTED_CHAIN, networkOptions } from "../../config/network";
import { WalletSelections } from "../../constants/walletSelection";
import { accountSliceActions } from "../../features/account/account";
import { contractActions } from "../../features/contract/contractSlice";
import { walletActions } from "../../features/profile/walletSlice";
import { IEncrypt, decrypt, encrypt } from "../../functions/sightnWallet";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import useCopyClipboard from "../../hooks/useCopyToClipboard";
import { shortenAddress } from "../../utils/format";
import Tooltip from "../bases/Tooltip";
import CopyIcon from "../icons/CopyIcon";
import DarkDownOneIcon from "../icons/DarkDownOneIcon";
import DownOneIcon from "../icons/DownOneIcon";
import OptionSelectedTick from "../icons/OptionSelected";
import MetamaskIcon from "../icons/Wallet/MetamaskIcon";

type Props = {
  chainId?: number;
  account?: string | null;
  className?: string;
  bg?: string;
};

const SelectWalletSightnDropdown = ({ chainId, account, className }: Props) => {
  const [listAddressOption, setListAddressOption] = useState<TListWalletAddressOption>([]);
  const [selected, setSelected] = useState(
    listAddressOption.find((option) => option.value === account) || {
      label: "",
      value: "",
    },
  );

  const { theme } = useAppSelector((state) => state.accessibility);

  const [expanded, setExpanded] = useState<boolean>(false);
  const htmlRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();

  const walletStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

  const handleExpandedDropdown = useCallback(() => {
    if (walletStorage === WalletSelections.METAMASK) return;
    setExpanded((pre) => !pre);
  }, [walletStorage]);

  const getDataLocal = useCallback(() => {
    const listAccount = localStorage.getItem(LOCAL_STORAGE_KEYS.listAccountStorage);
    if (listAccount) {
      const listAccountConvert = JSON.parse(listAccount);
      const listArrAccount = listAccountConvert.map((ele: IEncrypt) => {
        const decodeEle = decrypt(ele);
        return {
          label: shortenAddress({ str: decodeEle.address, start: 10 }),
          value: decodeEle.address,
          keyAccount: decodeEle.privateKey,
        };
      });
      setListAddressOption(listArrAccount);
      setSelected(listArrAccount.find((ele: any) => ele.value === account));
    }
  }, [account]);

  useEffect(() => {
    getDataLocal();
  }, [getDataLocal]);

  const handleChangeAccount = useCallback(
    (address: string | number, option: any) => {
      setExpanded(false);
      setSelected(option);
      const walletInfo = listAddressOption.find((ele) => ele.value === address);
      if (walletInfo && walletInfo?.keyAccount) {
        if (localStorage.getItem(LOCAL_STORAGE_KEYS.wallet) !== WalletSelections.SIGHTNWALLET) {
          dispatch(contractActions.handleActivate(true));
          localStorage.setItem(LOCAL_STORAGE_KEYS.isConnected, "true");
          localStorage.setItem(LOCAL_STORAGE_KEYS.wallet, WalletSelections.SIGHTNWALLET);
        }
        dispatch(accountSliceActions.changeAccount(walletInfo.keyAccount));
        const encryptedPrivateKey = encrypt(walletInfo.keyAccount);
        localStorage.setItem(
          LOCAL_STORAGE_KEYS.currentAccount,
          JSON.stringify(encryptedPrivateKey),
        );
      }
    },
    [listAddressOption, dispatch],
  );

  const [isCopy, staticCopy] = useCopyClipboard();

  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (htmlRef.current && !htmlRef.current?.contains(event.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);

  useEffect(() => {
    if (!chainId) return;
    if (SUPPORTED_CHAIN.includes(chainId)) {
      dispatch(walletActions.handleSelectChainId(chainId));
    }
  }, [chainId, dispatch]);

  return (
    <div
      className={cn(
        "flex flex-row items-center rounded-[10px] relative gap-[5px] w-full",
        "bg-transparent dark:text-white",
        className,
      )}
      ref={htmlRef}
    >
      <div
        onClick={handleExpandedDropdown}
        className={cn(
          "relative text-h9 font-semibold flex items-center grow border-[1px] gap-[10px] w-[218px] border-[#0000001A] dark:border-[#FFFFFF1A] rounded-[10px] bg-white dark:bg-[#232323]",
          { " cursor-pointer": walletStorage === WalletSelections.SIGHTNWALLET },
        )}
      >
        <div className="flex items-center px-[10px] py-[9px] gap-[10px] font-[400] border-r-[1px] border-r-[#0000001A]">
          <div className="w-[26px] h-[26px]">{networkOptions[0].icon}</div>
          {/* {networkOptions[0].name} */}
        </div>
        <div className="w-[26px] h-[26px] flex items-center">
          {walletStorage &&
            (walletStorage === WalletSelections.SIGHTNWALLET ? (
              <Image
                src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/flickrzWallet-icon.png`}
                width={26}
                height={21}
                alt="TOO3 Wallet"
              />
            ) : (
              <div className="w-[21px] h-[21px] flex items-center">
                <MetamaskIcon />
              </div>
            ))}
        </div>
        {shortenAddress({ str: account || "" })}
        {walletStorage === WalletSelections.SIGHTNWALLET && listAddressOption.length > 0 && (
          <div
            className={cn(
              "absolute top-1/2 right-[12px] -translate-y-1/2",
              "transition-transform duration-300",
              {
                "rotate-180 ": expanded,
              },
            )}
          >
            {theme === "dark" ? <DarkDownOneIcon /> : <DownOneIcon />}
          </div>
        )}
      </div>
      <div className="bg-[#0000000D] dark:border-[#FFFFFF1A] dark:border-[1px] dark:bg-[#232323] w-[44px] h-[44px] flex justify-center items-center rounded-[10px]">
        <Tooltip
          message={isCopy ? "Copied!" : "Copy to clipboard"}
          className="whitespace-nowrap"
          positionY="right"
        >
          <div className="w-5 h-5 cursor-pointer" onClick={() => staticCopy(account || "")}>
            <CopyIcon fillColor="#EE312F" />
          </div>
        </Tooltip>
      </div>
      {walletStorage && expanded && listAddressOption.length > 0 && (
        <div
          className={cn(
            "absolute z-10 left-0 right-0 top-full py-[8px] mt-2",
            "bg-white dark:bg-[#2F2F2F] rounded-md drop-shadow-[0px_5px_20px_rgba(0,0,0,0.1)]",
            "overflow-hidden transition-all duration-300 ease-in",
          )}
        >
          {listAddressOption.map((option, index) => (
            <div
              onClick={() => {
                handleChangeAccount(option.value, option);
              }}
              key={`site ${index}`}
              className={cn(
                "px-4 py-3 text-base",
                "hover:bg-secondary-4 hover:text-secondary-3",
                "hover:dark:bg-black/20 dark:text-white hover:dark:text-secondary-3",
                "flex flex-row items-center",
                option.value === selected?.value && "text-[#00A0F2] justify-between",
              )}
            >
              <div className="flex gap-[10px]">
                <div className="w-[26px] h-[26px] flex items-center">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/flickrzWallet-icon.png`}
                    width={26}
                    height={21}
                    alt="TOO3 Wallet"
                  />
                </div>
                <div className={cn("flex gap-[5px] items-center")}>{option.label}</div>
              </div>
              {option.value === selected?.value && <OptionSelectedTick />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectWalletSightnDropdown;
