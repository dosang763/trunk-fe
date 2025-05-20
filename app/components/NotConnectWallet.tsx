import cn from "classnames";
import Image from "next/image";
import React, { useCallback, useContext } from "react";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch } from "../hooks/common";
import { Button } from "./bases/Button";
import WalletIcon from "./icons/WalletIcon";

interface Props {
  className?: string;
}

const NotConnectWallet = ({ className }: Props) => {
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const handleClickConnectWalletBtn = useCallback(() => {
    // dispatch(
    //     modalSliceActions.addToQueue({
    //         type: "popup/connect-wallet",
    //         propsState: { isRequireCreateAccount: false },
    //     })
    // );
    dispatch(modalSliceActions.addToQueue({ type: "popup/select-wallet" }));
  }, [dispatch]);

  return (
    <div
      className={cn(
        "px-[20px] lg:px-0 h-full flex flex-col items-center justify-center",
        className,
      )}
    >
      <picture className="mt-8 lg:mt-0">
        <Image
          src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/wallet-warning.png`}
          alt=""
          height="150px"
          width="150px"
        />
      </picture>
      <div className="text-h7 text-black/50 text-center dark:text-white/50 mt-5">
        {lang["wallet/you-have-not-connected"]}
      </div>
      <Button
        className="contained-primary mt-10 stroke-primary-btn w-full lg:w-auto"
        onClick={handleClickConnectWalletBtn}
      >
        <WalletIcon className="w-[22px] h-[22px]" />
        <div className="ml-2">{lang["button/connect-wallet"]}</div>
      </Button>
    </div>
  );
};

export default NotConnectWallet;
