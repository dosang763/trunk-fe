import BigNumber from "bignumber.js";
import { ethers, Transaction } from "ethers";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { NumberFormatValues } from "react-number-format";
import { ETypeUpdateRequest } from "../classes/Contract";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { DEFAULT_CHAIN_ID } from "../config/network";
import { APPLICATION_TOKEN, DEFAULT_TOKEN } from "../config/token";
import { TMG_ADDRESS, TOOMICS_ADDRESS } from "../constants/contractAddress";
import { TokenId } from "../constants/token";
import { TypeTransaction } from "../constants/transactions";
import { WalletSelections } from "../constants/walletSelection";
import { ERROR_TRANSACTION } from "../constants/web3";
import AppContext from "../contexts/AppContext";
import { addTransaction } from "../features/contract/contractSlice";
import { modalSliceActions } from "../features/modal/modal";
import { walletActions } from "../features/profile/walletSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { ApprovalState, useApproveCallback } from "../hooks/useApproveToken";
import { useBlockNumber } from "../hooks/useBlockNumber";
import { useTokenContract, useToomicsContract } from "../hooks/useContract";
import { IWeb3ReactContext, useConnectWallet } from "../hooks/useWeb3Activity";
import { getTokenName } from "../utils/common";
import { formatBalance, formatIntBalance, parseBalance } from "../utils/format";
import { Button } from "./bases/Button";
import { InputAmount } from "./bases/InputAmount";
import SelectBox from "./bases/SelectBox";
import Panel from "./commons/Panel";
import LoadingIcon from "./icons/LoadingIcon";
import { useDetectMobileDevice } from "../hooks/useDetectMobileDevice";
import { wagmiReadContract, wagmiWriteContract } from "../utils/wagmiActions";

type Props = {
  contextWeb3: IWeb3ReactContext;
};

const TransferTokens = ({ contextWeb3 }: Props) => {
  const isMobile = useDetectMobileDevice();
  const { account, chainId, isSupportedNetwork, privateKey } = useConnectWallet();
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

  const dispatch = useAppDispatch();
  const { transferFromCryptoWallet, requestStatus, networkClaim, selectedChain } = useAppSelector(
    (state) => state.wallet,
  );
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const { transactions } = useAppSelector((state) => state.contract);

  const [errorMsg, setErrMsg] = useState<string>("");

  const [asset, setAsset] = useState<string>(DEFAULT_TOKEN);
  const [balanceOf, setBalanceOf] = useState<string>("0");
  const [amount, setAmount] = useState<string>("");

  const [isClickAll, setIsClickAll] = useState<boolean>(false);

  const [isPending, setIsPending] = useState<boolean>(false);

  const tokenOptions = [APPLICATION_TOKEN[TokenId.SGT]];

  const latestBlock = useBlockNumber(chainId);
  const tokenContract = useTokenContract(contextWeb3, chainId, privateKey, TMG_ADDRESS[chainId]);

  const toomicsContract = useToomicsContract(contextWeb3, selectedChain, privateKey);

  const { lang } = useContext(AppContext).state;

  const isTransactionPending = useMemo(() => {
    if (!transactions[chainId]) return false;
    return !!Object.values(transactions[chainId]).find((tx) => tx.action === "transfer-token");
  }, [chainId, transactions]);

  const [approval, handleApprove] = useApproveCallback(
    contextWeb3,
    TMG_ADDRESS[chainId],
    transferFromCryptoWallet ? parseBalance(amount) : ethers.BigNumber.from("0"),
    TOOMICS_ADDRESS[chainId],
    latestBlock,
  );

  const handleSelectAsset = useCallback((value: string | number) => {
    setAsset(String(value));
  }, []);

  const handleOnValueChangeAmount = useCallback(({ value }: NumberFormatValues) => {
    setAmount(value);
  }, []);

  const handleOnChangeAmount = useCallback(() => {
    setIsClickAll(false);
  }, []);

  const handleSetMaxAmount = useCallback(() => {
    setIsClickAll(true);
    setAmount(balanceOf);
  }, [balanceOf]);

  const handleApproveToken = useCallback(() => {
    if (approval === ApprovalState.PENDING) return;
    handleApprove();
  }, [approval, handleApprove]);

  const handleMetamaskTransfer = useCallback(
    async (args: (string | number | ethers.BigNumber | undefined)[]) => {
      if (isMobile) {
        const result = await wagmiWriteContract({
          typeContract: "toomics",
          functionName: "depositToken",
          chainId: chainId,
          args: [...args],
        });

        if (result?.status && result?.status === "success" && result?.transactionHash) {
          dispatch(modalSliceActions.shiftFromQueue());
          dispatch(
            addTransaction({
              action: "transfer-token",
              chainId,
              hash: result.transactionHash,
            }),
          );
        } else {
          dispatch(
            toastMessageActions.addToastMessage({
              type: "danger",
              title: "Signature rejected",
            }),
          );
        }
      } else {
        await toomicsContract?.estimateGas
          .depositToken(...args)
          .then((gasLimit) => {
            return toomicsContract?.depositToken(...args, { gasLimit });
          })
          .then((tx: Transaction) => {
            if (tx?.hash) {
              dispatch(
                addTransaction({
                  action: "transfer-token",
                  chainId,
                  hash: tx.hash,
                }),
              );
            }
          })
          .catch(({ code }) => {
            if (
              code === ERROR_TRANSACTION.reject.codeNumber ||
              code === ERROR_TRANSACTION.reject.codeString
            ) {
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "danger",
                  title: "Signature rejected",
                }),
              );
            }
          });
      }
    },
    [toomicsContract, dispatch, chainId, isMobile],
  );

  const handleClickApproveToken = useCallback(async () => {
    switch (walletSelected) {
      case WalletSelections.METAMASK: {
        handleApproveToken();
        break;
      }
      case WalletSelections.SIGHTNWALLET: {
        const amountToApprove = transferFromCryptoWallet
          ? parseBalance(amount)
          : ethers.BigNumber.from("0");
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/confirm-transaction",
            propsState: {
              typeTransaction: TypeTransaction.APPROVE_DEPOSIT_TOKEN,
              handleApproveToken,
              amountToApprove,
            },
          }),
        );
        break;
      }
      default: {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "danger",
            title: "Invalid wallet !!!",
          }),
        );
        break;
      }
    }
  }, [walletSelected, handleApproveToken, dispatch, amount, transferFromCryptoWallet]);

  const handleClickTransferTokenBtn = useCallback(async () => {
    if (!amount || new BigNumber(amount).isZero()) return;
    if (isPending) return;
    if (!userProfile?.id) return;
    setIsPending(true);
    const args = [
      userProfile?.id,
      TMG_ADDRESS[chainId],
      isClickAll ? parseBalance(balanceOf) : parseBalance(amount),
    ];

    switch (walletSelected) {
      case WalletSelections.METAMASK: {
        await handleMetamaskTransfer(args);
        setIsPending(false);
        break;
      }
      case WalletSelections.SIGHTNWALLET: {
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/confirm-transaction",
            propsState: {
              typeTransaction: TypeTransaction.DEPOSIT_TOKEN,
              args,
            },
          }),
        );
        setIsPending(false);
        break;
      }
      default: {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "danger",
            title: "Invalid wallet !!!",
          }),
        );
        break;
      }
    }
  }, [
    amount,
    balanceOf,
    chainId,
    dispatch,
    isClickAll,
    isPending,
    userProfile?.id,
    handleMetamaskTransfer,
    walletSelected,
  ]);

  const handleSubmitClaimBtn = useCallback(() => {
    if (!amount || new BigNumber(amount).isZero()) return;
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm-your-claim-token",
        propsState: {
          asset: asset as ETypeUpdateRequest,
          amount,
          networkClaim,
        },
      }),
    );
  }, [amount, asset, dispatch, networkClaim]);

  const renderButtonDeposit = useCallback(() => {
    if (isTransactionPending) {
      return (
        <Button
          className="contained-primary !text-base h-10 w-full  lg:px-5 lg:w-auto lg:min-w-[150px]"
          size="sm"
        >
          <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
            <LoadingIcon className="fill-icon animate-spin" />
          </div>
          {lang["button/processing"]}
        </Button>
      );
    }

    switch (approval) {
      case ApprovalState.PENDING:
        return (
          <Button
            className="contained-primary !text-base h-10 w-full lg:px-5 lg:w-auto lg:min-w-[150px]"
            size="sm"
          >
            <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
              <LoadingIcon className="fill-icon animate-spin" />
            </div>
            {lang["button/approving"]}
          </Button>
        );
      case ApprovalState.APPROVED:
      case ApprovalState.UNKNOWN:
        return (
          <Button
            className="contained-primary !text-base h-10 w-full lg:px-5 lg:w-auto lg:min-w-[150px]"
            size="sm"
            onClick={handleClickTransferTokenBtn}
            disabled={
              !amount || !!errorMsg || !isSupportedNetwork || new BigNumber(amount).isZero()
            }
          >
            {lang["button/transfer"]}
          </Button>
        );
      default:
        return (
          <Button
            className="contained-primary !text-base h-10 w-full lg:px-5 lg:w-auto lg:min-w-[150px]"
            size="sm"
            onClick={handleClickApproveToken}
            disabled={!isSupportedNetwork}
          >
            {lang["button/approve"]}
          </Button>
        );
    }
  }, [
    amount,
    approval,
    errorMsg,
    handleClickTransferTokenBtn,
    isSupportedNetwork,
    isTransactionPending,
    lang,
    handleClickApproveToken,
  ]);

  useEffect(() => {
    (async () => {
      if (transferFromCryptoWallet) {
        if (!account) return;
        let balance;
        if (isMobile && walletSelected === WalletSelections.METAMASK) {
          balance = await wagmiReadContract({
            typeContract: "tmg",
            functionName: "balanceOf",
            chainId: chainId,
            args: [account],
          });
        } else {
          balance = await tokenContract?.balanceOf(account);
        }
        setBalanceOf(formatBalance(balance));
      } else {
        if (!userProfile) return setBalanceOf("0");
        if (asset === "0") {
          setBalanceOf(userProfile.RTAvailable);
        } else {
          setBalanceOf(userProfile.GTAvailable);
        }
      }
    })();
  }, [
    account,
    asset,
    tokenContract,
    transferFromCryptoWallet,
    userProfile,
    latestBlock,
    chainId,
    walletSelected,
  ]);

  useEffect(() => {
    if (new BigNumber(amount).gt(balanceOf) && approval === ApprovalState.APPROVED) {
      setErrMsg("Insufficient balance");
    } else {
      setErrMsg("");
    }
  }, [balanceOf, amount, approval]);

  useEffect(() => {
    if (!isTransactionPending || requestStatus) {
      return setAmount("");
    }
  }, [dispatch, isTransactionPending, requestStatus]);

  useEffect(() => {
    return () => {
      dispatch(walletActions.handleSetNetworkClaim(DEFAULT_CHAIN_ID));
    };
  }, [dispatch]);

  return (
    <Panel className="!rounded-[0] lg:!rounded-2xl h-full w-full rounded-t-[10px] rounded-b-[0] p-6 lg:p-11">
      <div className="mx-auto w-max">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center">
          <div className="text-base mb-2 lg:mb-0 text-black/70 dark:text-[#898989] w-32">
            {lang["wallet/asset"]}
          </div>
          <SelectBox
            options={tokenOptions}
            defaultValue={asset}
            onChange={handleSelectAsset}
            customClassName="!w-[265.5px] !text-base"
          />
        </div>
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center mt-7">
          <div className="text-base mb-2 lg:mb-0 text-black/70 dark:text-[#898989] w-32">
            {lang["wallet/available"]}
          </div>
          <div className="text-base dark:text-white">{`${formatIntBalance(
            balanceOf,
          )} ${getTokenName(asset)}`}</div>
        </div>
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center mt-7">
          <div className="text-base mb-2 lg:mb-0 text-black/70 dark:text-[#898989] w-32">
            {lang["wallet/amount"]}
          </div>
          <InputAmount
            classNameContainer="!w-[265.5px]"
            className="text-base"
            decimalScale={4}
            placeholder="0.0"
            value={new BigNumber(amount).toFixed()}
            onValueChange={handleOnValueChangeAmount}
            onChange={handleOnChangeAmount}
            thousandSeparator=","
            isAllowed={({ value }) => {
              return value.length <= 20;
            }}
            thousandsGroupStyle="thousand"
            endAdornment={
              <Button className="contained-third h-[30px] !text-h10" onClick={handleSetMaxAmount}>
                {lang["button/all"]}
              </Button>
            }
          />
        </div>
        <div className="mt-1 text-main text-h9 lg:ml-32 h-[18px] text-left lg:text-center">
          {errorMsg}
        </div>
        {transferFromCryptoWallet ? (
          <div className="mt-5 flex justify-end">{renderButtonDeposit()}</div>
        ) : (
          <div className="mt-5 flex justify-end">
            <Button
              className="contained-primary !text-base h-10 !px-5 w-full lg:w-auto"
              size="sm"
              onClick={handleSubmitClaimBtn}
              disabled={!amount || !!errorMsg || new BigNumber(amount).isZero()}
            >
              {lang["button/submit-claim-request"]}
            </Button>
          </div>
        )}
      </div>
    </Panel>
  );
};

export default TransferTokens;
