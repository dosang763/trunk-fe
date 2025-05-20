import BigNumber from "bignumber.js";
import { ethers } from "ethers";
import { formatEther } from "ethers/lib/utils";
import { ReactElement, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { NumberFormatValues } from "react-number-format";
import { NETWORK_DETAILS, SUPPORTED_NETWORKS } from "../../config/network";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { getGasFee } from "../../functions/sightnWallet";
import { useAppDispatch } from "../../hooks/common";
import { useTMGInternalContract } from "../../hooks/useContract";
import useDebounce from "../../hooks/useDebounce";
import { useConnectWallet } from "../../hooks/useWeb3Activity";
import { Button } from "../bases/Button";
import { Input } from "../bases/Input";
import { InputAmount } from "../bases/InputAmount";
import Modal from "../bases/Modal";
import SelectBox from "../bases/SelectBox";
import { SGTIcon } from "../icons/SGTIcon";

const BLANK_ACCOUNT_WALLET = "0x0000000000000000000000000000000000000000";
export const VALUE_SGT = "-1";
export interface IAssetOption {
  label: string;
  value: string;
  icon: ReactElement;
}

export interface ISendTokenModalProps {
  container: HTMLElement;
  propsState: {
    networkToken: string;
    balanceOfNetwork: string;
    chainId: string;
    balanceSGT: string;
  };
}

interface IOptionAsset {
  label: string;
  value: string;
  icon: ReactElement;
  isERC20?: boolean;
}

function SendTokenModal({ container, propsState }: ISendTokenModalProps) {
  const listOption: IOptionAsset[] = useMemo(() => {
    return [
      {
        label: "FLKZ",
        value: VALUE_SGT,
        icon: <SGTIcon />,
        isERC20: true,
      },
    ];
  }, []);
  const { balanceOfNetwork, networkToken, chainId, balanceSGT } = propsState;
  const { account: accountWallet, library, privateKey } = useConnectWallet();
  const contractTMG = useTMGInternalContract(+chainId, privateKey);

  const dispatch = useAppDispatch();

  const [asset, setAsset] = useState(listOption[0].value);
  const [errorAddressMsg, setErrAddressMsg] = useState<string>("");
  const [errorAmountMsg, setErrAmountMsg] = useState<string>("");
  const [notice, setNotice] = useState<string>("");
  const [amount, setAmount] = useState<number>(0);
  const [amountDisplay, setAmountDisplay] = useState<number | string>("");
  const [gasPrice, setGas] = useState<number>(0);
  const [currentToken, setCurrentToken] = useState<string>(listOption[0].label);
  const [toAddress, setToAddress] = useState<string>("");
  const [listAssetOption, setListAssetOption] = useState(listOption);
  const [isLoading, setIsLoading] = useState(false);

  const { lang } = useContext(AppContext).state;

  const toTyped = useDebounce(toAddress, 200);
  const amountTyped = useDebounce(amount, 200);

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const convertValue = useCallback((value: string) => {
    return +value.replaceAll(",", "");
  }, []);

  const validateAddress = useCallback((value: string) => {
    return ethers.utils.isAddress(value);
  }, []);

  const validateAmount = useCallback(
    (value: number, assetChange?: string) => {
      return (
        value <=
        ((assetChange ? assetChange : asset) === VALUE_SGT ? +balanceSGT : +balanceOfNetwork)
      );
    },
    [asset, balanceOfNetwork, balanceSGT],
  );

  const validateInput = useCallback(
    (asset: string) => {
      const validateAccount = validateAddress(toAddress);
      const validateValue = validateAmount(convertValue(amount.toString()), asset);
      setErrAddressMsg(validateAccount ? "" : "Invalid Address");
      setErrAmountMsg(validateValue ? "" : "Insufficient Balance");
    },
    [convertValue, amount, toAddress, validateAddress, validateAmount],
  );

  const handleOnClickNextBtn = useCallback(() => {
    const propsState = {
      address: toAddress,
      gas: gasPrice,
      amount,
      amountToken: currentToken,
      networkToken,
      valueAssetToken: asset,
    };
    dispatch(
      modalSliceActions.switchTo({
        type: "popup/confirm-send-token",
        propsState,
      }),
    );
  }, [dispatch, toAddress, gasPrice, currentToken, amount, networkToken, asset]);

  const handleChangeAsset = useCallback(
    (value: string | number) => {
      setErrAmountMsg("");
      setNotice("");
      setAmount(0);
      setGas(0);
      setAsset(value.toString());
      const option = listAssetOption.find((ele) => ele.value === value);
      if (option) {
        setCurrentToken(option.label);
        validateInput(value.toString());
      }
    },
    [listAssetOption, validateInput],
  );

  const handleSetAmount = useCallback(
    ({ value }: NumberFormatValues) => {
      setAmountDisplay(value);
      setErrAmountMsg("");
      setNotice("");
      const valueConvert = convertValue(value);
      setAmount(valueConvert);
      const validate = validateAmount(valueConvert);
      setErrAmountMsg(validate ? "" : "Insufficient Balance");
    },
    [convertValue, validateAmount],
  );

  const handleSetGasPrice = useCallback(
    ({ value }: NumberFormatValues) => {
      setGas(convertValue(value));
    },
    [convertValue],
  );

  const handleChangeAddress = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setErrAddressMsg("");
      const { value } = event.target;
      setToAddress(value);
      const validate = validateAddress(value);
      setErrAddressMsg(validate ? "" : "Invalid Address");
    },
    [validateAddress],
  );

  const handleCalculateEstimateGas = useCallback(async () => {
    if (isLoading) return;
    const to = accountWallet ? accountWallet : BLANK_ACCOUNT_WALLET,
      value = ethers.utils.parseEther((amount ? amount : 0).toString());
    let estimateGas;
    setGas(0);
    setIsLoading(true);
    try {
      if (asset !== VALUE_SGT) {
        const tx = {
          from: accountWallet,
          to,
          value,
        };
        estimateGas = await library.estimateGas(tx);
      } else {
        estimateGas = await contractTMG?.estimateGas.transfer(
          accountWallet ? accountWallet : BLANK_ACCOUNT_WALLET,
          value ? value : 0,
        );
      }
    } catch (error) {
      setIsLoading(false);
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
    if (estimateGas) {
      const gasFee = await getGasFee(+chainId, estimateGas);
      setIsLoading(false);
      setGas(gasFee);
    }
    //Handle calculate estimate gas with native coin
  }, [accountWallet, chainId, library, amount, asset, contractTMG, dispatch, isLoading]);

  const checkEnoughGas = useCallback(async () => {
    if (!gasPrice) {
      setNotice("Please wait to estimate gas");
      return;
    }
    const rawBalance = await library.getBalance(accountWallet);
    const balance = formatEther(rawBalance);
    if (
      (currentToken === "ETH" && Number(balance) < gasPrice + Number(amount)) ||
      (currentToken === "FLKZ" && Number(balance) < gasPrice)
    )
      setNotice("You do not have enough gas fee");
    else setNotice("");
  }, [library, accountWallet, gasPrice, amount, currentToken]);

  useEffect(() => {
    const newListAsset = [...listOption];
    const currentChainIdProps = SUPPORTED_NETWORKS[+chainId];

    newListAsset.push({
      label: currentChainIdProps.nativeCurrency.symbol,
      value: chainId.toString(),
      icon: NETWORK_DETAILS[+chainId].icon,
    });
    setListAssetOption(newListAsset);
  }, [chainId, listOption]);

  useEffect(() => {
    if (!errorAddressMsg && !errorAmountMsg) {
      handleCalculateEstimateGas();
    }
  }, [chainId, toTyped, amountTyped, asset]);

  useEffect(() => {
    checkEnoughGas();
  }, [checkEnoughGas]);

  return (
    <Modal
      container={container}
      className="mx-[15px] lg:mx-[24px] px-[25px] lg:px-[70px] py-[45px] lg:py-[50px]"
    >
      <div className="w-full">
        <div className="text-h4 font-semibold dark:text-white text-center">
          {lang["send-token/title"]}
        </div>
        <div className="mt-9 mb-4 text-base w-full flex flex-col gap-[15px]">
          <div>
            <div className="flex justify-between items-center lg:gap-[20px]">
              <label className="dark:text-[#FFFFFFB2] w-[66px]">{lang["wallet/to"]}</label>
              <Input
                value={toAddress}
                onChange={handleChangeAddress}
                className="w-[70%] lg:min-w-[290px]"
              />
            </div>
            <div className="flex flex-col gap-[5px] mb-[5px] h-[18px]">
              <div className="text-main text-h9 text-right">
                {errorAddressMsg ? errorAddressMsg : ""}
              </div>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center lg:gap-[20px]">
              <label className="dark:text-[#FFFFFFB2] w-[66px]">{lang["wallet/asset"]}</label>
              <SelectBox
                options={listAssetOption}
                defaultValue={asset}
                customClassName="w-[70%] lg:min-w-[290px] min-w-[130px] border-[2px] border-[#0000001A] dark:bg-[#393939] dark:border-[#393939]"
                showSelected={true}
                darkThemeDownIcon={true}
                onChange={handleChangeAsset}
              />
            </div>
            <div className="text-[14px] leading-[22px] text-right mt-[5px] text-[#00000080] dark:text-[#ffffff80]">
              {lang["wallet/balance"]}: {asset === VALUE_SGT ? balanceSGT : balanceOfNetwork}{" "}
              {currentToken}
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center lg:gap-[20px]">
              <label className="dark:text-[#FFFFFFB2] w-[66px]">{lang["wallet/amount"]}</label>
              <InputAmount
                classNameContainer="lg:min-w-[290px] !w-[70%]"
                className="text-base"
                decimalScale={4}
                placeholder="0.0"
                value={new BigNumber(amountDisplay).toFixed()}
                onValueChange={handleSetAmount}
                thousandSeparator=","
                isAllowed={({ value }) => {
                  return value.length <= 20;
                }}
                thousandsGroupStyle="thousand"
                endAdornment={<div>{currentToken}</div>}
              />
            </div>
            <div className="flex flex-col gap-[5px] mb-[5px] h-[18px]">
              <div className="text-main text-h9 text-right">
                {errorAmountMsg ? errorAmountMsg : ""}
              </div>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center lg:gap-[20px]">
              <label className="dark:text-[#FFFFFFB2] w-[66px]">{lang["send-token/gas"]}</label>
              <InputAmount
                readOnly
                classNameContainer="lg:w-[290px] w-[70%]"
                className="text-base"
                decimalScale={8}
                placeholder="0.0"
                value={new BigNumber(gasPrice).toFixed()}
                onValueChange={handleSetGasPrice}
                thousandSeparator=","
                isAllowed={({ value }) => {
                  return value.length <= 20;
                }}
                thousandsGroupStyle="thousand"
                endAdornment={
                  <div className="flex gap-[10px]">
                    {isLoading && (
                      <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                        <div className="w-[20px] h-[20px] animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
                      </div>
                    )}

                    <div>{networkToken}</div>
                  </div>
                }
              />
            </div>
            <div className="flex flex-col gap-[5px] mb-[5px] h-[18px]">
              <div className="text-main text-h9 text-right">{notice ? notice : ""}</div>
            </div>
          </div>
        </div>
        <div>
          <Button
            onClick={handleClosePopup}
            className="outlined-gray dark:text-[#898989] dark:border-[#4E5156] w-full text-[#555555] !leading-[22px] font-[600] px-[13px] py-[8px] mb-[10px]"
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            disabled={
              !!errorAddressMsg ||
              !toAddress ||
              !amount ||
              !gasPrice ||
              !!errorAmountMsg ||
              !!notice
            }
            onClick={handleOnClickNextBtn}
            className="contained-primary w-full rounded-[10px] !leading-[22px]"
          >
            {lang["send-token/next"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export default SendTokenModal;
