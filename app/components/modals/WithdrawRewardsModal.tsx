import BigNumber from "bignumber.js";
import classNames from "classnames";
import { Transaction } from "ethers";
import moment from "moment";
import React, {
  BaseHTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { TWithdrawNftArgsReturn, TWithdrawTokenArgsReturn } from "../../classes/Contract";
import { TClaimRewardItem } from "../../classes/MetaData";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { NETWORK_DETAILS } from "../../config/network";
import { TMG_ADDRESS, TOOMICS_ADDRESS } from "../../constants/contractAddress";
import { TypeTransaction } from "../../constants/transactions";
import { WalletSelections } from "../../constants/walletSelection";
import { ERROR_TRANSACTION } from "../../constants/web3";
import AppContext from "../../contexts/AppContext";
import { addTransaction } from "../../features/contract/contractSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { useTokenContract, useToomicsContract } from "../../hooks/useContract";
import { useDetectMobileDevice } from "../../hooks/useDetectMobileDevice";
import { useConnectWallet, useWeb3Activity } from "../../hooks/useWeb3Activity";
import userApi from "../../services/query/endpoints/user";
import walletApi from "../../services/query/endpoints/wallet";
import { getNftType, getTokenName } from "../../utils/common";
import { formatIntBalance } from "../../utils/format";
import { wagmiReadContract, wagmiWriteContract } from "../../utils/wagmiActions";
import WrongNetworkNotification from "../WrongNetworkNotification";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Tooltip from "../bases/Tooltip";
import NoItemsComponent from "../commons/NoItemsComponent";

export interface IWithdrawRewardsModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
}

export type TRateReward = {
  landMark: Date;
  rate: number;
};

export interface IClaimRewardItem extends TClaimRewardItem {
  currentWithdrawal?: {
    landMark?: Date;
    rate?: string;
  };
  isNonceExecuted?: boolean;
}

export default function WithdrawRewardsModal({
  container,
  onCloseHandler,
}: IWithdrawRewardsModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const context = useWeb3Activity();
  const { account, chainId, isConnected, isSupportedNetwork, privateKey } = useConnectWallet();
  const isMobile = useDetectMobileDevice();

  const { transactions } = useAppSelector((state) => state.contract);
  const { selectedChain } = useAppSelector((state) => state.wallet);

  const [listClaim, setListClaim] = useState<IClaimRewardItem[]>([]);
  const [isCheckingNonce, setIsCheckingNonce] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);

  const [handleWithdrawToken] = walletApi.useWithdrawTokenMutation();
  const [handleWithdrawNft] = walletApi.useWithdrawNftMutation();
  const [getListWithdrawRewards, { isFetching, data }] =
    walletApi.useLazyGetListWithdrawRequestQuery();
  const [cancelWithdraw] = walletApi.useCancelWithdrawMutation();
  const [getUserprofile] = userApi.useLazyGetProfileQuery();

  const dataResponseFiltered = useMemo(() => {
    if (!data?.data) return [];
    return data.data.filter((item) => item.chainId === chainId);
  }, [data?.data, chainId]);

  const toomicsContract = useToomicsContract(context, selectedChain, privateKey);
  const toonTokenContract = useTokenContract(
    context,
    selectedChain,
    privateKey,
    TMG_ADDRESS[chainId],
  );

  const walletStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

  const { lang } = useContext(AppContext).state;

  const isTransactionPending = useMemo(() => {
    if (!transactions[chainId]) return false;
    return !!Object.values(transactions[chainId]).find((tx) => tx.action === "withdraw");
  }, [chainId, transactions]);

  const getBalanceOfToomics = useCallback(
    async (chainId: number) => {
      if (!toonTokenContract) return;
      if (isMobile && walletStorage === WalletSelections.METAMASK) {
        return await wagmiReadContract({
          typeContract: "tmg",
          functionName: "balanceOf",
          chainId: chainId,
          args: [TOOMICS_ADDRESS[chainId]],
        });
      } else {
        return await toonTokenContract.balanceOf(TOOMICS_ADDRESS[chainId]);
      }
    },
    [toonTokenContract, isMobile, walletStorage],
  );

  const handleConfirmClaimToken = useCallback(
    async (id: number) => {
      if (!account || !chainId) return;
      const response = await handleWithdrawToken({
        withdrawRequestId: id,
        userWalletAddress: account,
        chainId,
      });
      if ((response as { data: TWithdrawTokenArgsReturn })?.data) {
        const { amount, nonce, signature, tokenAddress, userId, withdrawRequestId } = (
          response as { data: TWithdrawTokenArgsReturn }
        ).data.data;

        const balanceOfToomics = await getBalanceOfToomics(chainId);

        if (new BigNumber(amount).gt(balanceOfToomics)) {
          return dispatch(
            toastMessageActions.addToastMessage({
              type: "danger",
              title: "Withdraw unavailable.",
              description: "SGT amount in the contract is not enough for this.",
            }),
          );
        }

        if (!toomicsContract) return;
        const args = [[signature], nonce, userId, withdrawRequestId, tokenAddress, amount];
        if (isMobile && walletStorage === WalletSelections.METAMASK) {
          const result = await wagmiWriteContract({
            typeContract: "toomics",
            functionName: "withdrawToken",
            chainId: chainId,
            args: [...args],
          });

          if (result?.status && result?.status === "success" && result?.transactionHash) {
            setIsPending(false);
            dispatch(modalSliceActions.shiftFromQueue());
            dispatch(
              addTransaction({
                action: "withdraw",
                chainId,
                hash: result.transactionHash,
              }),
            );
          } else {
            setIsPending(false);
            dispatch(
              toastMessageActions.addToastMessage({
                type: "danger",
                title: "Signature rejected",
              }),
            );
          }
        } else {
          toomicsContract.estimateGas
            .withdrawToken(...args)
            .then((gasLimit) => {
              return toomicsContract.withdrawToken(...args, { gasLimit });
            })
            .then((tx: Transaction) => {
              setIsPending(false);
              if (tx?.hash) {
                dispatch(modalSliceActions.shiftFromQueue());
                dispatch(
                  addTransaction({
                    action: "withdraw",
                    chainId,
                    hash: tx.hash,
                  }),
                );
              }
            })
            .catch(({ code }) => {
              setIsPending(false);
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
      }
    },
    [
      account,
      chainId,
      dispatch,
      getBalanceOfToomics,
      handleWithdrawToken,
      toomicsContract,
      isMobile,
      walletStorage,
    ],
  );

  const handleConfirmClaimNFT = useCallback(
    async (id: number) => {
      if (!account) return;
      const response = await handleWithdrawNft({
        withdrawRequestId: id,
        userWalletAddress: account,
      });

      if ((response as { data: TWithdrawNftArgsReturn })?.data) {
        const { localIds, nonce, signature, nftAddress, tokenIds, userId, withdrawRequestId } = (
          response as { data: TWithdrawNftArgsReturn }
        ).data.data;
        if (!toomicsContract) return;
        const args = [
          [signature],
          nonce,
          userId,
          withdrawRequestId,
          localIds,
          nftAddress,
          tokenIds,
        ];
        if (isMobile && walletStorage === WalletSelections.METAMASK) {
          const result = await wagmiWriteContract({
            typeContract: "toomics",
            functionName: "withdrawNFT",
            chainId: chainId,
            args: [...args],
          });

          if (result?.status && result?.status === "success" && result?.transactionHash) {
            setIsPending(false);
            dispatch(modalSliceActions.shiftFromQueue());
            dispatch(
              addTransaction({
                action: "withdraw",
                chainId,
                hash: result.transactionHash,
              }),
            );
          } else {
            setIsPending(false);
            dispatch(
              toastMessageActions.addToastMessage({
                type: "danger",
                title: "Signature rejected",
              }),
            );
          }
        } else {
          toomicsContract.estimateGas
            .withdrawNFT(...args)
            .then((gasLimit) => {
              return toomicsContract.withdrawNFT(...args, { gasLimit });
            })
            .then((tx: Transaction) => {
              setIsPending(false);
              if (tx?.hash) {
                dispatch(modalSliceActions.shiftFromQueue());
                dispatch(
                  addTransaction({
                    action: "withdraw",
                    chainId,
                    hash: tx.hash,
                  }),
                );
              }
            })
            .catch(({ code }) => {
              setIsPending(false);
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
      }
    },
    [account, chainId, dispatch, handleWithdrawNft, toomicsContract, isMobile, walletStorage],
  );

  const handleOpenPopupConfirm = useCallback(
    (id: number, isToken: boolean) => {
      if (isToken) {
        dispatch(modalSliceActions.shiftFromQueue());
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/confirm-transaction",
            propsState: {
              id,
              typeTransaction: TypeTransaction.WITHDRAW_TOKEN,
            },
          }),
        );
      } else {
        dispatch(modalSliceActions.shiftFromQueue());
        dispatch(
          modalSliceActions.addToQueue({
            type: "popup/confirm-transaction",
            propsState: {
              id,
              typeTransaction: TypeTransaction.WITHDRAW_NFT,
            },
          }),
        );
      }
    },
    [dispatch],
  );

  const handleOnclickWithdrawButton = useCallback(
    async (id: number, isToken: boolean) => {
      if (isPending) return;
      setIsPending(true);
      const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

      switch (walletSelected) {
        case WalletSelections.METAMASK: {
          if (isToken) {
            await handleConfirmClaimToken(id);
          } else {
            await handleConfirmClaimNFT(id);
          }
          break;
        }

        case WalletSelections.SIGHTNWALLET: {
          handleOpenPopupConfirm(id, isToken);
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
    },
    [dispatch, handleConfirmClaimNFT, handleConfirmClaimToken, handleOpenPopupConfirm, isPending],
  );

  const handleCancelWithdrawButton = useCallback(
    async (id: number) => {
      if (isPending) return;
      setIsPending(true);
      await cancelWithdraw(id);
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Cancel Withdraw Successfully",
          type: "success",
        }),
      );
      setIsPending(false);
      await getListWithdrawRewards(undefined);
      await getUserprofile(undefined);
    },
    [dispatch, cancelWithdraw, getListWithdrawRewards, getUserprofile, isPending],
  );

  const getRateReward = (arr: TRateReward[]) => {
    const now = Date.now();
    const rateReceive = [...arr].find((item) => now < new Date(item.landMark).getTime());

    return (
      rateReceive || {
        landMark: arr?.[3]?.landMark,
        rate: 100,
      }
    );
  };

  const renderDetailRecord = useCallback(
    (item: IClaimRewardItem) => {
      if (item.nfts) {
        return (
          <>
            <div className="block lg:grid grid-cols-2 lg:space-x-5 mt-3">
              <div className="text-black/70 dark:text-[#898989] w-[190px]">
                {lang["modal/record-withdraw-token"]}
              </div>
              <div className="font-semibold dark:text-white">
                <Tooltip
                  message={item.nfts.map((i) => `#${i.id}`).join("; ")}
                  className="w-full whitespace-nowrap"
                  classNameChildren="max-w-full"
                >
                  <div className="max-w-full whitespace-nowrap overflow-hidden text-ellipsis">
                    {item.nfts.map((i) => `#${i.id}`).join("; ")}
                  </div>
                </Tooltip>
              </div>
            </div>
          </>
        );
      }

      return (
        <>
          <div className="block lg:grid grid-cols-2 lg:space-x-5 mt-3">
            <div className="text-black/70 dark:text-[#898989]">
              {lang["modal/current-withdrawal"]}
            </div>
            <div className="font-semibold dark:text-white">{`${formatIntBalance(
              item.currentWithdrawal?.rate,
            )} ${getTokenName(item.tokenType)}`}</div>
          </div>
          <div className="block lg:grid grid-cols-2 lg:space-x-5 mt-3">
            <div className="text-black/70 dark:text-[#898989] w-[190px]">
              {`${lang["modal/time-to-receive"]} ${item.secondRate}%`}
            </div>
            <div className="font-semibold dark:text-white">
              {moment(item.firstLandMark).format("YYYY-MM-DD HH:mm")}
            </div>
          </div>
          <div className="block lg:grid grid-cols-2 lg:space-x-5 mt-3">
            <div className="text-black/70 dark:text-[#898989] w-[190px]">
              {`${lang["modal/time-to-receive"]} ${item.thirdRate}%`}
            </div>
            <div className="font-semibold dark:text-white">
              {moment(item.secondLandMark).format("YYYY-MM-DD HH:mm")}
            </div>
          </div>
          <div className="block lg:grid grid-cols-2 lg:space-x-5 mt-3">
            <div className="text-black/70 dark:text-[#898989] w-[190px]">
              {lang["modal/time-to-receive-in-full"]}
            </div>
            <div className="font-semibold dark:text-white">
              {moment(item.thirdLandMark).format("YYYY-MM-DD HH:mm")}
            </div>
          </div>
        </>
      );
    },
    [lang],
  );

  const renderRecordWithdraw = useCallback(
    (item: IClaimRewardItem) => {
      return (
        <div className="lg:flex items-center justify-between mt-5 lg:pr-3">
          <div>
            <div className="block lg:grid grid-cols-2 lg:space-x-5">
              <div className="text-black/70 dark:text-[#898989]">{lang["modal/reward"]}</div>
              <div className="font-semibold dark:text-white">
                {item.amount
                  ? `${formatIntBalance(item.amount)} ${getTokenName(item.tokenType)}`
                  : `${item.nfts && getNftType(item.nfts[0].type)}`}
              </div>
            </div>
            <div className="block lg:grid grid-cols-2 lg:space-x-5 mt-3">
              <div className="text-black/70 dark:text-[#898989]">{lang["modal/network"]}</div>
              <div className="font-semibold dark:text-white flex items-center justify-start">
                {item.chainId ? (
                  <>
                    <div className="w-6 h-6 mr-2">{NETWORK_DETAILS[item.chainId].icon}</div>
                    {NETWORK_DETAILS[item.chainId].name}
                  </>
                ) : (
                  ""
                )}
              </div>
            </div>
            {renderDetailRecord(item)}
          </div>
          <div className="flex flex-row lg:flex-col justify-between w-full lg:w-fit lg:gap-3">
            <Button
              className="outlined-gray dark:outlined-white mt-4 lg:mt-0 w-[48%] lg:w-full"
              onClick={() => handleCancelWithdrawButton(item.id)}
            >
              {lang["button/cancel"]}
            </Button>
            <Button
              className="contained-primary mt-4 lg:mt-0 w-[48%] lg:w-full"
              onClick={() => handleOnclickWithdrawButton(item.id, !!item.amount)}
              disabled={
                Boolean(isConnected && !isSupportedNetwork && account) || item.isNonceExecuted
              }
            >
              {lang["button/withdraw"]}
            </Button>
          </div>
        </div>
      );
    },
    [
      account,
      handleOnclickWithdrawButton,
      isConnected,
      isSupportedNetwork,
      lang,
      renderDetailRecord,
      handleCancelWithdrawButton,
    ],
  );

  const renderLoading = useCallback(() => {
    if (!isFetching && !isCheckingNonce && !isTransactionPending) return;
    return (
      <div className="flex flex-col flex-grow justify-center items-center min-h-[150px]">
        <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
        {isTransactionPending && (
          <div className="mt-8 dark:text-white text-center">{lang["modal/please-wait"]}</div>
        )}
      </div>
    );
  }, [isCheckingNonce, isFetching, isTransactionPending, lang]);

  const renderNoItem = useCallback(() => {
    if (isTransactionPending || isFetching || isCheckingNonce) return;
    if (!listClaim.length) {
      return <NoItemsComponent classNameImage="w-28 h-28" />;
    }
  }, [isCheckingNonce, isFetching, isTransactionPending, listClaim.length]);

  const renderBodyModal = useCallback(() => {
    if (isTransactionPending || isFetching || isCheckingNonce) return;
    if (listClaim.length) {
      return (
        <React.Fragment>
          {listClaim.map((item, index) => {
            return (
              <div key={index} className={classNames({ "mt-6": index !== 0 })}>
                <hr className="dark:border-white/10" />
                {renderRecordWithdraw(item)}
              </div>
            );
          })}
        </React.Fragment>
      );
    }
  }, [isCheckingNonce, isFetching, isTransactionPending, listClaim, renderRecordWithdraw]);

  useEffect(() => {
    try {
      setIsCheckingNonce(true);
      if (dataResponseFiltered) {
        const data = dataResponseFiltered.map(async (item) => {
          const rateRange =
            item.tokenType !== "2"
              ? getRateReward([
                  {
                    landMark: item.firstLandMark,
                    rate: item.firstRate,
                  },
                  {
                    landMark: item.secondLandMark,
                    rate: item.secondRate,
                  },
                  {
                    landMark: item.thirdLandMark,
                    rate: item.thirdRate,
                  },
                ])
              : undefined;

          const currentWithdrawal = {
            landMark: rateRange?.landMark,
            rate: new BigNumber(item.amount)
              .times(rateRange?.rate || "0")
              .div(100)
              .toFixed(),
          };

          return {
            ...item,
            currentWithdrawal,
            isNonceExecuted: toomicsContract
              ? !isMobile || walletStorage === WalletSelections.SIGHTNWALLET
                ? await toomicsContract.isNonceExecuted(item.id)
                : await wagmiReadContract({
                    typeContract: "toomics",
                    functionName: "isNonceExecuted",
                    chainId: chainId,
                    args: [item.id],
                  })
              : true,
          };
        });

        Promise.all([...data]).then((data) => {
          setIsCheckingNonce(false);
          setListClaim(data);
        });
      }
    } catch (error) {
      setIsCheckingNonce(false);
    }
  }, [dataResponseFiltered, chainId, walletStorage]);

  useEffect(() => {
    if (!isTransactionPending) {
      getListWithdrawRewards(undefined);
    }
  }, [getListWithdrawRewards, isTransactionPending]);

  return (
    <Modal
      onCloseHandler={onCloseHandler}
      container={container}
      className="w-[600px] max-w-[600px] !p-8 lg:!p-[50px]"
    >
      <div className="w-full">
        <div className="text-center text-h4 font-semibold dark:text-white">
          {lang["modal/withdraw-rewards"]}
        </div>
        {isConnected && !isSupportedNetwork && account && (
          <WrongNetworkNotification contextWeb3={context} className="mt-7" />
        )}
        <div className="mt-6 text-base w-full max-h-[60vh] overflow-y-auto scrollbar-thin">
          {renderBodyModal()}
          {renderNoItem()}
          {renderLoading()}
        </div>
      </div>
    </Modal>
  );
}
