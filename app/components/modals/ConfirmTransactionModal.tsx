import { MaxUint256 } from "@ethersproject/constants";
import BigNumber from "bignumber.js";
import { default as classNames, default as cn } from "classnames";
import { ethers, Transaction } from "ethers";
import { formatEther } from "ethers/lib/utils";
import { BaseHTMLAttributes, useCallback, useContext, useEffect, useState } from "react";
import { TWithdrawNftArgsReturn, TWithdrawTokenArgsReturn } from "../../classes/Contract";
import { TNftUndepositQuery } from "../../classes/nft";
import { NETWORK_UNIT } from "../../config/network";
import { TMG_ADDRESS, TOOMICS_ADDRESS } from "../../constants/contractAddress";
import { PROVIDER } from "../../constants/providers";
import { TypeTransaction } from "../../constants/transactions";
import { ERROR_TRANSACTION } from "../../constants/web3";
import AppContext from "../../contexts/AppContext";
import { addTransaction } from "../../features/contract/contractSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { getGasFee } from "../../functions/sightnWallet";
import { useAppDispatch } from "../../hooks/common";
import { useBlockNumber } from "../../hooks/useBlockNumber";
import {
  useBadgeContract,
  useCharacterContract,
  useEquipmentContract,
  useTokenContract,
  useTokenERC20PermitContract,
  useToomicsContract,
} from "../../hooks/useContract";
import { useTokenAllowance } from "../../hooks/useTokenAllowance";
import { useConnectWallet, useWeb3Activity } from "../../hooks/useWeb3Activity";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";
import walletApi from "../../services/query/endpoints/wallet";
import Modal from "../bases/Modal";
import LoadingIcon from "../icons/LoadingIcon";

export interface IConfirmTransactionModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    typeTransaction: string;
    id?: number;
    filtersTransferNfts?: TNftUndepositQuery;
    handleSetIsApproveForAll?: () => void;
    handleApproveToken?: () => void;
    amountToApprove?: ethers.BigNumber;
    args?: (string | number | ethers.BigNumber | undefined)[];
  };
}

const ConfirmTransaction = ({ container, propsState }: IConfirmTransactionModalProps) => {
  const {
    id,
    typeTransaction,
    filtersTransferNfts,
    handleSetIsApproveForAll,
    handleApproveToken,
    amountToApprove,
    args,
  } = propsState;

  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;
  const context = useWeb3Activity();
  const { account: accountWallet, library, privateKey, chainId } = useConnectWallet();
  const [handleWithdrawToken] = walletApi.useWithdrawTokenMutation();
  const [handleWithdrawNft] = walletApi.useWithdrawNftMutation();
  const [isSmall] = useWindowResizeMobile(410);

  const toomicsContract = useToomicsContract(context, chainId, privateKey);
  const tokenContract = useTokenContract(context, chainId, privateKey, TMG_ADDRESS[chainId]);
  const tokenERC20PermitContract = useTokenERC20PermitContract(
    context,
    chainId,
    privateKey,
    TMG_ADDRESS[chainId]
  );
  const characterContract = useCharacterContract(context, chainId, privateKey);
  const equipmentContract = useEquipmentContract(context, chainId, privateKey);
  const badgeContract = useBadgeContract(context, chainId, privateKey);

  const [estimatedGas, setEstimatedGas] = useState<number | null | undefined>();
  const [isConfirming, setIsConfirming] = useState<boolean>(false);
  const [notice, setNotice] = useState<string>("");

  const latestBlock = useBlockNumber(chainId);

  const currentAllowance = useTokenAllowance(
    context,
    privateKey,
    TMG_ADDRESS[chainId],
    accountWallet ?? undefined,
    TOOMICS_ADDRESS[chainId],
    latestBlock
  );

  const getBalanceOfToomics = useCallback(
    async (chainId: number) => {
      if (!tokenContract) return;
      const balanceOf = await tokenContract.balanceOf(TOOMICS_ADDRESS[chainId]);
      return balanceOf;
    },
    [tokenContract]
  );

  const handleConfirmClaimToken = useCallback(
    async (id: number | undefined) => {
      const provider = PROVIDER[chainId];
      try {
        if (!estimatedGas) {
          dispatch(
            toastMessageActions.addToastMessage({
              type: "warning",
              title: "Please wait to estimate gas",
            })
          );
          return;
        }
        if (isConfirming || !id || !accountWallet || !chainId) return;
        if (notice) {
          dispatch(
            toastMessageActions.addToastMessage({
              type: "warning",
              title: `You don't have enough gas for ${typeTransaction}`,
            })
          );
          return;
        }
        setIsConfirming(true);
        const response = await handleWithdrawToken({
          withdrawRequestId: id,
          userWalletAddress: accountWallet,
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
                description: "Toon amount in the contract is not enough for this.",
              })
            );
          }

          if (!toomicsContract) return;
          const args = [[signature], nonce, userId, withdrawRequestId, tokenAddress, amount];
          toomicsContract.estimateGas
            .withdrawToken(...args)
            .then((gasLimit) => {
              return toomicsContract.withdrawToken(...args, {
                gasLimit,
                gasPrice: provider.getGasPrice(),
              });
            })
            .then((tx: Transaction) => {
              setIsConfirming(false);
              if (tx?.hash) {
                dispatch(modalSliceActions.shiftFromQueue());
                dispatch(
                  addTransaction({
                    action: "withdraw",
                    chainId,
                    hash: tx.hash,
                  })
                );
              }
            })
            .catch(({ code }) => {
              setIsConfirming(false);
              if (
                code === ERROR_TRANSACTION.reject.codeNumber ||
                code === ERROR_TRANSACTION.reject.codeString
              ) {
                dispatch(
                  toastMessageActions.addToastMessage({
                    type: "danger",
                    title: "Signature rejected",
                  })
                );
              }
            });
        }
      } catch (e) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: "Transaction error, make sure that your balance is enough money",
          })
        );
      }
      dispatch(modalSliceActions.shiftFromQueue());
    },
    [
      accountWallet,
      chainId,
      estimatedGas,
      isConfirming,
      notice,
      dispatch,
      getBalanceOfToomics,
      handleWithdrawToken,
      toomicsContract,
      typeTransaction,
    ]
  );

  const handleConfirmClaimNFT = useCallback(
    async (id: number | undefined) => {
      const provider = PROVIDER[chainId];
      try {
        if (!estimatedGas) {
          dispatch(
            toastMessageActions.addToastMessage({
              type: "warning",
              title: "Please wait to estimate gas",
            })
          );
          return;
        }
        if (isConfirming || !id || !accountWallet || !chainId) return;
        if (notice) {
          dispatch(
            toastMessageActions.addToastMessage({
              type: "warning",
              title: `You don't have enough gas for ${typeTransaction}`,
            })
          );
          return;
        }
        setIsConfirming(true);
        const response = await handleWithdrawNft({
          withdrawRequestId: id,
          userWalletAddress: accountWallet,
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
          toomicsContract.estimateGas
            .withdrawNFT(...args)
            .then((gasLimit) => {
              return toomicsContract.withdrawNFT(...args, {
                gasLimit,
                gasPrice: provider.getGasPrice(),
              });
            })
            .then((tx: Transaction) => {
              setIsConfirming(false);
              if (tx?.hash) {
                dispatch(modalSliceActions.shiftFromQueue());
                dispatch(
                  addTransaction({
                    action: "withdraw",
                    chainId,
                    hash: tx.hash,
                  })
                );
              }
            })
            .catch(({ code }) => {
              setIsConfirming(false);
              if (
                code === ERROR_TRANSACTION.reject.codeNumber ||
                code === ERROR_TRANSACTION.reject.codeString
              ) {
                dispatch(
                  toastMessageActions.addToastMessage({
                    type: "danger",
                    title: "Signature rejected",
                  })
                );
              } else {
                dispatch(
                  toastMessageActions.addToastMessage({
                    type: "danger",
                    title: code,
                  })
                );
              }
            });
        }
      } catch (e) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: "Transaction error, make sure that your balance is enough money",
          })
        );
      }
      dispatch(modalSliceActions.shiftFromQueue());
    },
    [
      accountWallet,
      chainId,
      estimatedGas,
      isConfirming,
      notice,
      dispatch,
      handleWithdrawNft,
      toomicsContract,
      typeTransaction,
    ]
  );

  const handleConfirmApproveNFT = useCallback(async () => {
    try {
      let tx;
      const provider = PROVIDER[chainId];
      if (!estimatedGas) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: "Please wait to estimate gas",
          })
        );
        return;
      }
      if (isConfirming || !filtersTransferNfts) return;
      if (notice) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: `You don't have enough gas for ${typeTransaction}`,
          })
        );
        return;
      }
      setIsConfirming(true);
      if (filtersTransferNfts.nftType === "characters") {
        if (!characterContract) return;
        const gasLimit = await characterContract.estimateGas.setApprovalForAll(
          TOOMICS_ADDRESS[chainId],
          true
        );
        tx = await characterContract.setApprovalForAll(TOOMICS_ADDRESS[chainId], true, {
          gasLimit,
          gasPrice: provider.getGasPrice(),
        });
      }
      if (filtersTransferNfts.nftType === "equipment") {
        if (!equipmentContract) return;
        const gasLimit = await equipmentContract.estimateGas.setApprovalForAll(
          TOOMICS_ADDRESS[chainId],
          true
        );
        tx = await equipmentContract.setApprovalForAll(TOOMICS_ADDRESS[chainId], true, {
          gasLimit,
          gasPrice: provider.getGasPrice(),
        });
      }
      if (filtersTransferNfts.nftType === "badge") {
        if (!badgeContract) return;
        const gasLimit = await badgeContract.estimateGas.setApprovalForAll(
          TOOMICS_ADDRESS[chainId],
          true
        );
        tx = await badgeContract.setApprovalForAll(TOOMICS_ADDRESS[chainId], true, {
          gasLimit,
          gasPrice: provider.getGasPrice(),
        });
      }

      const result = await tx.wait();
      setIsConfirming(false);
      if (result?.status === 1) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "success",
            title: "Approved successfully",
          })
        );
        handleSetIsApproveForAll && handleSetIsApproveForAll();
      }
    } catch (e) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "warning",
          title: "Transaction error, make sure that your balance is enough money",
        })
      );
    }
    dispatch(modalSliceActions.shiftFromQueue());
  }, [
    badgeContract,
    chainId,
    estimatedGas,
    isConfirming,
    notice,
    characterContract,
    dispatch,
    equipmentContract,
    filtersTransferNfts,
    handleSetIsApproveForAll,
    typeTransaction,
  ]);

  const handleConfirmApproveToken = useCallback(() => {
    try {
      if (!estimatedGas) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: "Please wait to estimate gas",
          })
        );
        return;
      }
      if (isConfirming) return;
      if (notice) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: `You don't have enough gas for ${typeTransaction}`,
          })
        );
        return;
      }
      setIsConfirming(true);
      handleApproveToken && handleApproveToken();
      setIsConfirming(false);
    } catch (e) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "warning",
          title: "Transaction error, make sure that your balance is enough money",
        })
      );
    }
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch, estimatedGas, isConfirming, notice, handleApproveToken, typeTransaction]);

  const handleConfirmDepositToken = useCallback(async () => {
    try {
      const provider = PROVIDER[chainId];
      if (!estimatedGas) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: "Please wait to estimate gas",
          })
        );
        return;
      }
      if (isConfirming || !toomicsContract || !args) return;
      if (notice) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: `You don't have enough gas for ${typeTransaction}`,
          })
        );
        return;
      }
      setIsConfirming(true);

      await toomicsContract?.estimateGas
        .depositToken(...args)
        .then((gasLimit) => {
          return toomicsContract?.depositToken(...args, {
            gasLimit,
            gasPrice: provider.getGasPrice(),
          });
        })
        .then((tx: Transaction) => {
          setIsConfirming(false);
          if (tx?.hash) {
            dispatch(
              addTransaction({
                action: "transfer-token",
                chainId,
                hash: tx.hash,
              })
            );
          }
        })
        .catch(({ code }) => {
          setIsConfirming(false);
          if (
            code === ERROR_TRANSACTION.reject.codeNumber ||
            code === ERROR_TRANSACTION.reject.codeString
          ) {
            dispatch(
              toastMessageActions.addToastMessage({
                type: "danger",
                title: "Signature rejected",
              })
            );
          }
        });
    } catch (e) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "warning",
          title: "Transaction error, make sure that your balance is enough money",
        })
      );
    }
    dispatch(modalSliceActions.shiftFromQueue());
  }, [
    estimatedGas,
    isConfirming,
    toomicsContract,
    args,
    notice,
    dispatch,
    chainId,
    typeTransaction,
  ]);

  const handleConfirmDepositNFT = useCallback(async () => {
    try {
      const provider = PROVIDER[chainId];
      if (!estimatedGas) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: "Please wait to estimate gas",
          })
        );
        return;
      }
      if (isConfirming || !toomicsContract || !args) return;
      if (notice) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "warning",
            title: `You don't have enough gas for ${typeTransaction}`,
          })
        );
        return;
      }
      setIsConfirming(true);

      await toomicsContract.estimateGas
        .depositNFT(...args)
        .then((gasLimit) => {
          return toomicsContract.depositNFT(...args, {
            gasLimit,
            gasPrice: provider.getGasPrice(),
          });
        })
        .then((tx: Transaction) => {
          setIsConfirming(false);
          if (tx.hash) {
            dispatch(modalSliceActions.shiftFromQueue());
            dispatch(
              addTransaction({
                action: "transfer-nft",
                chainId,
                hash: tx.hash,
              })
            );
          }
        })
        .catch(({ code }) => {
          setIsConfirming(false);
          if (
            code === ERROR_TRANSACTION.reject.codeNumber ||
            code === ERROR_TRANSACTION.reject.codeString
          ) {
            dispatch(
              toastMessageActions.addToastMessage({
                type: "danger",
                title: "Signature rejected",
              })
            );
          }
        });
    } catch (e) {
      dispatch(
        toastMessageActions.addToastMessage({
          type: "warning",
          title: "Transaction error, make sure that your balance is enough money",
        })
      );
    }
    dispatch(modalSliceActions.shiftFromQueue());
  }, [
    toomicsContract,
    args,
    notice,
    dispatch,
    chainId,
    estimatedGas,
    isConfirming,
    typeTransaction,
  ]);

  const handleClickCancel = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      toastMessageActions.addToastMessage({
        type: "danger",
        title: "Signature rejected",
      })
    );
  }, [dispatch]);

  const handleClickConfirm = useCallback(async () => {
    switch (typeTransaction) {
      case TypeTransaction.WITHDRAW_TOKEN: {
        await handleConfirmClaimToken(id);
        break;
      }
      case TypeTransaction.WITHDRAW_NFT: {
        await handleConfirmClaimNFT(id);
        break;
      }
      case TypeTransaction.APPROVE_DEPOSIT_NFT: {
        await handleConfirmApproveNFT();
        break;
      }
      case TypeTransaction.APPROVE_DEPOSIT_TOKEN: {
        handleConfirmApproveToken();
        break;
      }
      case TypeTransaction.DEPOSIT_TOKEN: {
        await handleConfirmDepositToken();
        break;
      }
      case TypeTransaction.DEPOSIT_NFT: {
        await handleConfirmDepositNFT();
        break;
      }
      default: {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "danger",
            title: "Invalid transaction !!!",
          })
        );
        break;
      }
    }
    // dispatch(modalSliceActions.shiftFromQueue());
  }, [
    id,
    dispatch,
    handleConfirmClaimToken,
    handleConfirmClaimNFT,
    handleConfirmApproveNFT,
    handleConfirmApproveToken,
    handleConfirmDepositToken,
    handleConfirmDepositNFT,
    typeTransaction,
  ]);

  const estimateGasFee = useCallback(async () => {
    try {
      switch (typeTransaction) {
        case TypeTransaction.WITHDRAW_TOKEN: {
          if (!id || !accountWallet || !chainId) return;
          const response = await handleWithdrawToken({
            withdrawRequestId: id,
            userWalletAddress: accountWallet,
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
                })
              );
            }

            if (!toomicsContract) return;
            const args = [[signature], nonce, userId, withdrawRequestId, tokenAddress, amount];
            await toomicsContract.estimateGas.withdrawToken(...args).then(async (gasLimit) => {
              const gasFee = await getGasFee(chainId, gasLimit);
              setEstimatedGas(gasFee);
            });
          }
          break;
        }
        case TypeTransaction.WITHDRAW_NFT: {
          if (!id || !accountWallet || !chainId) return;
          const response = await handleWithdrawNft({
            withdrawRequestId: id,
            userWalletAddress: accountWallet,
          });

          if ((response as { data: TWithdrawNftArgsReturn })?.data) {
            const { localIds, nonce, signature, nftAddress, tokenIds, userId, withdrawRequestId } =
              (response as { data: TWithdrawNftArgsReturn }).data.data;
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
            await toomicsContract.estimateGas.withdrawNFT(...args).then(async (gasLimit) => {
              const gasFee = await getGasFee(chainId, gasLimit);
              setEstimatedGas(gasFee);
            });
          }
          break;
        }
        case TypeTransaction.APPROVE_DEPOSIT_TOKEN: {
          if (!tokenContract) {
            console.error("tokenContract is null");
            return;
          }

          if (!tokenERC20PermitContract) {
            console.error("tokenERC20PermitContract is null");
            return;
          }

          let useExact = false;

          if (currentAllowance?.isZero()) {
            const gasLimit = await tokenContract.estimateGas
              .approve(TOOMICS_ADDRESS[chainId], MaxUint256)
              .catch(() => {
                // general fallback for tokens who restrict approval amounts
                useExact = true;
                return tokenContract.estimateGas.approve(TOOMICS_ADDRESS[chainId], amountToApprove);
              });
            const gasFee = await getGasFee(chainId, gasLimit);
            setEstimatedGas(gasFee);
          } else {
            const gasLimit = await tokenERC20PermitContract.estimateGas
              .increaseAllowance(TOOMICS_ADDRESS[chainId], MaxUint256)
              .catch((err) => {
                // general fallback for tokens who restrict approval amounts
                useExact = true;
                return tokenERC20PermitContract.estimateGas.increaseAllowance(
                  TOOMICS_ADDRESS[chainId],
                  amountToApprove
                );
              });
            const gasFee = await getGasFee(chainId, gasLimit);
            setEstimatedGas(gasFee);
          }
          break;
        }
        case TypeTransaction.APPROVE_DEPOSIT_NFT: {
          if (!filtersTransferNfts || !characterContract || !equipmentContract || !badgeContract)
            return;
          switch (filtersTransferNfts.nftType) {
            case "characters": {
              const gasLimit = await characterContract.estimateGas.setApprovalForAll(
                TOOMICS_ADDRESS[chainId],
                true
              );
              const gasFee = await getGasFee(chainId, gasLimit);
              setEstimatedGas(gasFee);
              break;
            }

            case "equipment": {
              const gasLimit = await equipmentContract.estimateGas.setApprovalForAll(
                TOOMICS_ADDRESS[chainId],
                true
              );
              const gasFee = await getGasFee(chainId, gasLimit);
              setEstimatedGas(gasFee);
              break;
            }

            case "badge": {
              const gasLimit = await badgeContract.estimateGas.setApprovalForAll(
                TOOMICS_ADDRESS[chainId],
                true
              );
              const gasFee = await getGasFee(chainId, gasLimit);
              setEstimatedGas(gasFee);
              break;
            }

            default: {
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "danger",
                  title: "Invalid NFT type !!!",
                })
              );
              break;
            }
          }
          break;
        }
        case TypeTransaction.DEPOSIT_TOKEN: {
          if (!toomicsContract) {
            console.error("toomicsContract is null");
            return;
          }

          if (!args) {
            console.error("args is null");
            return;
          }

          await toomicsContract.estimateGas.depositToken(...args).then(async (gasLimit) => {
            const gasFee = await getGasFee(chainId, gasLimit);
            setEstimatedGas(gasFee);
          });
          break;
        }
        case TypeTransaction.DEPOSIT_NFT: {
          if (!toomicsContract) {
            console.error("toomicsContract is null");
            return;
          }

          if (!args) {
            console.error("args is null");
            return;
          }

          await toomicsContract.estimateGas.depositNFT(...args).then(async (gasLimit) => {
            const gasFee = await getGasFee(chainId, gasLimit);
            setEstimatedGas(gasFee);
          });
          break;
        }
        default: {
          dispatch(
            toastMessageActions.addToastMessage({
              type: "danger",
              title: "Invalid type transaction !!!",
            })
          );
          break;
        }
      }
    } catch (err) {
      console.error(err);
      dispatch(
        toastMessageActions.addToastMessage({
          type: "danger",
          title: "Can not estimate gas fee !!!",
        })
      );
    }
  }, [
    id,
    accountWallet,
    tokenContract,
    tokenERC20PermitContract,
    typeTransaction,
    toomicsContract,
    currentAllowance,
    dispatch,
    handleWithdrawToken,
    handleWithdrawNft,
    getBalanceOfToomics,
    amountToApprove,
    args,
    badgeContract,
    characterContract,
    equipmentContract,
    chainId,
    filtersTransferNfts,
  ]);

  const checkEnoughGas = useCallback(async () => {
    if (!estimatedGas) {
      setNotice("Please wait to estimate gas");
      return;
    }
    const rawBalance = await library.getBalance(accountWallet);
    const balance = formatEther(rawBalance);
    if (Number(balance) < estimatedGas) setNotice("You do not have enough gas fee");
    else setNotice("");
  }, [library, accountWallet, estimatedGas]);

  useEffect(() => {
    estimateGasFee();
  }, []);

  useEffect(() => {
    checkEnoughGas();
  }, [estimatedGas]);

  return (
    <Modal
      container={container}
      className={classNames("w-[570px] px-9 sm:px-16 !py-14", { "!px-3": isSmall })}
      onCloseHandler={() => {
        handleClickCancel();
      }}
    >
      <div className="w-full">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {typeTransaction === TypeTransaction.WITHDRAW_TOKEN && lang["modal/withdraw-token"]}
          {typeTransaction === TypeTransaction.WITHDRAW_NFT && lang["modal/withdraw-nft"]}
          {typeTransaction === TypeTransaction.DEPOSIT_TOKEN && lang["modal/deposit-token"]}
          {typeTransaction === TypeTransaction.DEPOSIT_NFT && lang["modal/deposit-nft"]}
          {typeTransaction === TypeTransaction.APPROVE_DEPOSIT_TOKEN &&
            lang["modal/approve-deposit-token"]}
          {typeTransaction === TypeTransaction.APPROVE_DEPOSIT_NFT &&
            lang["modal/approve-deposit-nft"]}
        </div>
        <div className="mt-9 w-full">
          <div
            className={cn(
              "mb-9 flex flex-col xs:flex-row xs:items-center p-4 mt-3",
              "dark:border-none font-semibold",
              "text-lg dark:text-white text-center"
            )}
          >
            <div className="xs:w-3/5 flex flex-row items-center mr-1">{lang["msg/gas-fee"]}</div>
            <div className="xs:w-2/5 flex flex-row items-center xs:justify-end ml-1">
              {estimatedGas ? (
                <div className="truncate">{estimatedGas}&nbsp;</div>
              ) : (
                <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                  <LoadingIcon className="fill-icon animate-spin" />
                </div>
              )}
              {NETWORK_UNIT[chainId]}
            </div>
          </div>
          <div
            className={cn(
              "flex flex-row items-center p-4 mt-3 justify-center h-10",
              "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
              "rounded-xl text-base cursor-pointer dark:text-white"
            )}
            onClick={() => handleClickCancel()}
          >
            {lang["button/cancel"]}
          </div>
          <div
            className={cn(
              "flex flex-row items-center p-4 justify-center bg-[#D72E33] h-10 mt-6",
              "border-[2px] border-black/10 dark:border-none",
              "rounded-xl text-base cursor-pointer text-white"
            )}
            onClick={() => handleClickConfirm()}
          >
            {isConfirming && (
              <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                <LoadingIcon className="fill-icon animate-spin" />
              </div>
            )}
            {isConfirming ? lang["button/confirming"] : lang["button/confirm"]}
          </div>
          {notice && (
            <div className="text-[14px] text-[#D72E33] leading-[18px] mt-[12px] text-right">
              {notice}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
export default ConfirmTransaction;
