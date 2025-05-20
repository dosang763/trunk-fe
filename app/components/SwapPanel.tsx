import BigNumber from "bignumber.js";
import classNames from "classnames";
import { useCallback, useContext, useEffect, useState } from "react";
import { ETypeUpdateRequest } from "../classes/Contract";
import { DEFAULT_CHAIN_ID } from "../config/network";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { walletActions } from "../features/profile/walletSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { IWeb3ReactContext } from "../hooks/useWeb3Activity";
import swapApi from "../services/query/endpoints/swap";
import userApi from "../services/query/endpoints/user";
import { formatIntBalance } from "../utils/format";
import { Button } from "./bases/Button";
import { InputAmount } from "./bases/InputAmount";
import Panel from "./commons/Panel";
import { SGTIcon } from "./icons/SGTIcon";
import { SRTIcon } from "./icons/SRTIcon";
import SwapArrowDown from "./icons/SwapArrowDown";

type Props = {
  contextWeb3: IWeb3ReactContext;
};

const SwapPanel = ({ contextWeb3 }: Props) => {
  const { account } = contextWeb3;
  // const [configRate, configRateResult] = swapApi.useLazyConfigRateQuery();
  const [configPool, configPoolResult] = swapApi.useLazyConfigPoolQuery();
  const [getProfile] = userApi.useLazyGetProfileQuery();
  const [validateSwap, { isSuccess, isError, error }] = swapApi.useValidateSwapMutation();
  // const [pool, poolResult] = swapApi.useLazyPoolQuery();
  const dispatch = useAppDispatch();
  const { transferFromGlobalCoin, requestStatus, networkClaim, errorMsgSwap } = useAppSelector(
    (state) => state.wallet,
  );
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  const [errorMsg, setErrMsg] = useState<string>("");

  const [balanceOf, setBalanceOf] = useState<string>("0");
  const [amount, setAmount] = useState<string>("");
  const [srtValue, setSrtValue] = useState<string>("");
  const [exchangeRate, setExchangeRate] = useState<number>(0);
  const [swapRate, setSwapRate] = useState<number>(0);
  // const [currentPool, setCurrentPool] = useState<number>(0);
  // const [initialPool, setInitialPool] = useState<number>(0);

  const { lang } = useContext(AppContext).state;

  const { theme } = useAppSelector((state) => state.accessibility);

  const validateInput = useCallback(() => {
    let errorMsg = "";
    if (
      transferFromGlobalCoin
        ? new BigNumber(+amount).gt(balanceOf)
        : userProfile && new BigNumber(+srtValue).gt(userProfile.RTAvailable)
    ) {
      errorMsg = "Insufficient Balance";
    } else if ((transferFromGlobalCoin ? srtValue : amount).length > 20) {
      errorMsg = `The ${transferFromGlobalCoin ? "SRT" : "SGT"} length is over the maximum length`;
    } else {
      errorMsg = "";
    }
    return errorMsg;
  }, [amount, balanceOf, srtValue, transferFromGlobalCoin, userProfile]);

  const calculateData = useCallback(
    (isInputReverted: boolean, formula: number, value: string | number) => {
      return new BigNumber(!isInputReverted ? +value * formula : +value / formula).toString();
    },
    [],
  );

  const calculateFromSrt = useCallback(
    (value: number, isInputReverted: boolean) => {
      // const formula = (1 - swapRate) * exchangeRate * (currentPool / initialPool);
      const formula = (1 - swapRate) * exchangeRate;
      return calculateData(isInputReverted, formula, value);
    },
    [exchangeRate, swapRate, calculateData],
  );

  const calculateFromSgt = useCallback(
    (value: number, isInputReverted: boolean) => {
      // const formula = (1 - swapRate) * (initialPool / currentPool) * (1 / exchangeRate);
      const formula = (1 - swapRate) * (1 / exchangeRate);
      return calculateData(isInputReverted, formula, value);
    },
    [swapRate, exchangeRate, calculateData],
  );

  const calculateToken = useCallback(
    (fromSrt = false, value: number, isInputReverted = false) => {
      return fromSrt
        ? calculateFromSrt(value, isInputReverted)
        : calculateFromSgt(value, isInputReverted);
    },
    [calculateFromSrt, calculateFromSgt],
  );

  const convertValue = useCallback((value: string) => {
    return +value.replaceAll(",", "");
  }, []);

  const handleChangeValue = useCallback(
    (tokenId: string, value = "", isInputReverted = false) => {
      const valueConvert = convertValue(value);

      const calculate = calculateToken(
        tokenId === ETypeUpdateRequest.TOKEN_RT,
        valueConvert,
        isInputReverted,
      );
      if (tokenId === ETypeUpdateRequest.TOKEN_RT) {
        setSrtValue(!isInputReverted ? valueConvert.toString() : calculate);
        setAmount(!isInputReverted ? calculate : valueConvert.toString());
      } else {
        setAmount(!isInputReverted ? valueConvert.toString() : calculate);
        setSrtValue(!isInputReverted ? calculate : valueConvert.toString());
      }
    },
    [calculateToken, convertValue],
  );

  const setDataConfigPool = useCallback(() => {
    if (configPoolResult.data) {
      const { data } = configPoolResult.data;
      if (data) {
        const { exchangeRate, swapRate } = data;
        setExchangeRate(+exchangeRate / 100);
        setSwapRate(+swapRate / 100);
      }
    }
  }, [configPoolResult]);

  // const setDataConfigRate = useCallback(() => {
  //     if (configRateResult.data) {
  //         const { data } = configRateResult.data;
  //         const config = data[0];
  //         if (config) {
  //             const { exchangeRate, swapRate } = config;
  //             setExchangeRate(+exchangeRate / 100);
  //             setSwapRate(+swapRate / 100);
  //         }
  //     }
  // }, [configRateResult]);

  // const setDataPool = useCallback(() => {
  //     if (poolResult.data) {
  //         const { data } = poolResult.data;
  //         const { currentValue, initialValue } = data;
  //         setCurrentPool(+convertBigNumber(currentValue));
  //         setInitialPool(+convertBigNumber(initialValue));
  //     }
  // }, [poolResult]);

  // const convertBigNumber = (number: string) => {
  //     return new BigNumber(number).toFixed();
  // };

  const handleSwap = useCallback(() => {
    // if (!amount || !srtValue) return;
    if (!transferFromGlobalCoin) {
      validateSwap({
        amount,
      });
    } else {
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/confirm-swap",
          propsState: {
            transferFromGlobalCoin,
            amount,
            srtValue,
            asset: transferFromGlobalCoin
              ? ETypeUpdateRequest.TOKEN_GT
              : ETypeUpdateRequest.TOKEN_RT,
            networkClaim,
          },
        }),
      );
    }
  }, [dispatch, amount, validateSwap, transferFromGlobalCoin, networkClaim, srtValue]);

  const handleSwitchToken = useCallback(() => {
    // if (srtValue || amount) {
    //     const tokenId = transferFromGlobalCoin
    //         ? ETypeUpdateRequest.TOKEN_GT
    //         : ETypeUpdateRequest.TOKEN_RT;
    //     handleChangeValue(tokenId, transferFromGlobalCoin ? amount : srtValue);
    // }
    // getProfile(undefined);
    // configRate(undefined);
    // pool(undefined);
    setAmount("");
    setSrtValue("");
    return;
  }, []);

  useEffect(() => {
    if (configPoolResult.data && configPoolResult.data.success) {
      setDataConfigPool();
    }

    // if (configRateResult.data && configRateResult.data.success) {
    //     setDataConfigRate();
    // }

    // if (poolResult.data && poolResult.data.success) {
    //     setDataPool();
    // }
  }, [configPoolResult]);

  useEffect(() => {
    // configRate(undefined);
    // pool(undefined);
    configPool(undefined);
  }, [configPool]);

  useEffect(() => {
    (async () => {
      if (!userProfile) return setBalanceOf("0");
      setBalanceOf(userProfile.GTAvailable);
    })();
  }, [account, userProfile]);

  useEffect(() => {
    setErrMsg(validateInput());
  }, [balanceOf, amount, srtValue, userProfile, transferFromGlobalCoin]);

  useEffect(() => {
    if (requestStatus) {
      getProfile(undefined);
      configPool(undefined);
      // configRate(undefined);
      // pool(undefined);
      setAmount("");
      setSrtValue("");
      return;
    }
  }, [requestStatus, getProfile, configPool]);

  useEffect(() => {
    return () => {
      dispatch(walletActions.handleSetNetworkClaim(DEFAULT_CHAIN_ID));
    };
  }, [dispatch]);

  useEffect(() => {
    handleSwitchToken();
  }, [transferFromGlobalCoin]);

  useEffect(() => {
    handleChangeValue(
      (+transferFromGlobalCoin).toString(),
      transferFromGlobalCoin ? amount : srtValue,
    );
  }, [exchangeRate, swapRate]);

  useEffect(() => {
    if (!transferFromGlobalCoin) {
      const interval = setInterval(
        async () => {
          // await configRate(undefined);
          await configPool(undefined);
          setErrMsg("");
        },
        +(process.env.NEXT_PUBLIC_INTERVAL_MS || 60000),
      );

      return () => {
        clearInterval(interval);
      };
    }
  }, [transferFromGlobalCoin, configPool]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/confirm-swap",
          propsState: {
            transferFromGlobalCoin,
            amount,
            srtValue,
            asset: transferFromGlobalCoin
              ? ETypeUpdateRequest.TOKEN_GT
              : ETypeUpdateRequest.TOKEN_RT,
            networkClaim,
          },
        }),
      );
    }
  }, [isSuccess, dispatch]);

  useEffect(() => {
    if (isError && error) {
      if ("status" in error) {
        const errMsgRaw = "error" in error ? error.error : JSON.stringify(error.data);
        const title = JSON.parse(errMsgRaw).message[0];
        setErrMsg(title);
      }
    }
  }, [isError, dispatch]);

  useEffect(() => {
    if (errorMsgSwap) {
      setErrMsg(errorMsgSwap);
    }
  }, [errorMsgSwap]);

  return (
    <Panel className="!rounded-none lg:!rounded-2xl h-full w-full rounded-t-[10px] rounded-b-[10px] p-6 lg:p-11">
      <div className="mx-auto w-[100%] lg:w-max lg:max-w-[376px]">
        <div className="flex justify-between mb-[4px] items-center">
          <div
            className={`${theme === "light" ? "text-[#000000]" : "text-[#ffffff80]"} opacity-[0.7]`}
          >
            {transferFromGlobalCoin ? `${lang["swap/flkz"]}` : `${lang["swap/ep"]}`}
          </div>
          <div className="flex gap-[8px] text-[14px] items-center">
            <div
              className={`${
                theme === "light" ? "text-[#000000]" : "text-[#ffffff80]"
              } opacity-[0.7]`}
            >
              {lang["wallet/balance"]}:
            </div>{" "}
            <div className={`${theme === "light" ? "text-[#00000080]" : "text-[#ffffff4d]"}`}>
              {formatIntBalance(transferFromGlobalCoin ? balanceOf : userProfile?.RTAvailable, 6)}
              {/* {transferFromGlobalCoin
                                ? balanceOf
                                : formatIntBalance(userProfile?.RTAvailable, 4)} */}
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center">
          <div className="relative justify-self-end self-center w-[100%]">
            <InputAmount
              classNameContainer="!w-[100%]"
              className="text-base ml-[30px]"
              decimalScale={4}
              placeholder="0.0"
              value={new BigNumber(transferFromGlobalCoin ? amount : srtValue).toFixed()}
              onKeyUp={(event) =>
                handleChangeValue(
                  transferFromGlobalCoin ? "1" : "0",
                  (event.target as HTMLInputElement).value,
                )
              }
              thousandSeparator=","
              isAllowed={({ value }) => {
                return value.length <= 16;
              }}
              thousandsGroupStyle="thousand"
              endAdornment={
                <Button
                  className="contained-third h-[30px] rounded-[6px] !text-h10"
                  onClick={() =>
                    handleChangeValue(
                      transferFromGlobalCoin ? "1" : "0",
                      transferFromGlobalCoin
                        ? balanceOf
                        : userProfile
                          ? userProfile.RTAvailable
                          : "",
                    )
                  }
                >
                  {lang["button/all"]}
                </Button>
              }
            />
            <div
              className={classNames(
                "btn rounded-none border-0 flex justify-center items-center absolute left-0 top-0",
                "h-full ml-[14px] cursor-default",
              )}
            >
              <div className="w-[24px] h-[24px]">
                {transferFromGlobalCoin ? (
                  <SGTIcon className="dark:fill-gray-3/[.83] fill-black/20" />
                ) : (
                  <SRTIcon className="dark:fill-gray-3/[.83] fill-black/20" />
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row items-center lg:justify-center my-[8px]">
          {/* <div className="text-base mb-2 lg:mb-0 text-black/70 dark:text-[#898989] w-32">
                        {lang["wallet/available"]}
                    </div>
                    <div className="text-base dark:text-white">{`${formatIntBalance(
                        balanceOf
                    )} ${getTokenName(asset)}`}</div> */}

          <SwapArrowDown fillColor={theme === "dark" ? "#ffffff1a" : "white"} />
        </div>
        <div className="flex justify-between mb-[4px] items-center">
          <div
            className={`${theme === "light" ? "text-[#000000]" : "text-[#ffffff80]"} opacity-[0.7]`}
          >
            {!transferFromGlobalCoin ? `${lang["swap/flkz"]}` : `${lang["swap/ep"]}`}
          </div>
          <div className="flex gap-[8px] text-[14px] items-center">
            <div
              className={`${
                theme === "light" ? "text-[#000000]" : "text-[#ffffff80]"
              } opacity-[0.7]`}
            >
              {lang["wallet/balance"]}:
            </div>{" "}
            <div className={`${theme === "light" ? "text-[#00000080]" : "text-[#ffffff4d]"}`}>
              {formatIntBalance(!transferFromGlobalCoin ? balanceOf : userProfile?.RTAvailable, 6)}
              {/* {!transferFromGlobalCoin
                                ? formatIntBalance(balanceOf, 6)
                                : formatIntBalance(userProfile?.RTAvailable, 6)} */}
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center">
          <div className="relative justify-self-end self-center w-[100%]">
            <InputAmount
              classNameContainer="!w-[100%]"
              className="text-base ml-[30px]"
              decimalScale={3}
              placeholder="0.0"
              value={new BigNumber(transferFromGlobalCoin ? srtValue : amount).toFixed()}
              onKeyUp={(event) =>
                handleChangeValue(
                  transferFromGlobalCoin ? "1" : "0",
                  (event.target as HTMLInputElement).value,
                  true,
                )
              }
              thousandSeparator=","
              isAllowed={({ value }) => {
                return value.length <= 20;
              }}
              thousandsGroupStyle="thousand"
              endAdornment={
                // <Button
                //     className="contained-third h-[30px] rounded-[6px] !text-h10"
                //     onClick={() =>
                //         handleChangeValue(
                //             transferFromGlobalCoin ? "1" : "0",
                //             transferFromGlobalCoin
                //                 ? userProfile
                //                     ? userProfile.RTAvailable
                //                     : ""
                //                 : balanceOf,
                //             true
                //         )
                //     }
                // >
                //     {lang["button/all"]}
                // </Button>
                <></>
              }
            />
            <div
              className={classNames(
                "btn rounded-none border-0 flex justify-center items-center absolute left-0 top-0",
                "h-full ml-[14px] cursor-default",
              )}
            >
              <div className="w-[24px] h-[24px]">
                {!transferFromGlobalCoin ? (
                  <SGTIcon className="dark:fill-gray-3/[.83] fill-black/20" />
                ) : (
                  <SRTIcon className="dark:fill-gray-3/[.83] fill-black/20" />
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="my-[20px] text-main text-h9 lg:ml-32 h-[20px] text-right">{errorMsg}</div>
        <Button
          className="contained-primary !text-base h-10 !px-5 w-[100%]"
          size="sm"
          disabled={errorMsg.length > 0 || !amount || !srtValue || +amount <= 0 || +srtValue <= 0}
          onClick={handleSwap}
        >
          {lang["button/swap"]}
        </Button>
        <div className={`${theme === "light" ? "text-[#000000]" : "text-[#ffffffcc]"} mt-[35px]`}>
          <div className="mb-[8px] font-bold text-[14px]">{lang["swap/reminder"]}</div>
          <ul className="list-disc ml-[24px] text-[14px] leading-[22px]">
            <li className="marker:text-[8px]">{lang["swap/description-1"]}</li>
            <li className="marker:text-[8px]">{lang["swap/description-2"]}</li>
          </ul>
        </div>
      </div>
    </Panel>
  );
};

export default SwapPanel;
