import { MaxUint256 } from "@ethersproject/constants";
import { TransactionReceipt, TransactionResponse } from "@ethersproject/providers";
import { BigNumber } from "ethers";
import { useCallback, useMemo, useState } from "react";
import { ERROR_TRANSACTION } from "../constants/web3";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "./common";
import { useTokenContract, useTokenERC20PermitContract } from "./useContract";
import { useTokenAllowance } from "./useTokenAllowance";
import { IWeb3ReactContext, useConnectWallet } from "./useWeb3Activity";
import { useDetectMobileDevice } from "./useDetectMobileDevice";
import { wagmiWriteContract } from "../utils/wagmiActions";
import { PROVIDER } from "../constants/providers";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { WalletSelections } from "../constants/walletSelection";

export enum ApprovalState {
  UNKNOWN = "UNKNOWN",
  NOT_APPROVED = "NOT_APPROVED",
  PENDING = "PENDING",
  APPROVED = "APPROVED",
}

// returns a variable indicating the state of the approval and a function which approves if necessary or early returns
export function useApproveCallback(
  context: IWeb3ReactContext,
  tokenAddress?: string,
  amountToApprove?: BigNumber,
  spender?: string,
  dependency?: unknown,
): [ApprovalState, () => Promise<void>, boolean] {
  const { chainId, account, privateKey } = useConnectWallet();
  const isMobile = useDetectMobileDevice();

  const dispatch = useAppDispatch();
  const [isApproving, setApproving] = useState<boolean>(false);

  const currentAllowance = useTokenAllowance(
    context,
    privateKey,
    tokenAddress,
    account ?? undefined,
    spender,
    dependency,
  );

  const { selectedChain } = useAppSelector((state) => state.wallet);

  const walletStorage = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

  // check the current approval status
  const approvalState: ApprovalState = useMemo(() => {
    if (!amountToApprove || !spender) return ApprovalState.UNKNOWN;
    // we might not have enough data to know whether or not we need to approve
    if (!currentAllowance) return ApprovalState.UNKNOWN;

    if (isApproving) return ApprovalState.PENDING;
    // amountToApprove will be defined if currentAllowance is
    return BigNumber.from(currentAllowance).lt(amountToApprove)
      ? ApprovalState.NOT_APPROVED
      : ApprovalState.APPROVED;
  }, [amountToApprove, currentAllowance, isApproving, spender]);

  const tokenContract = useTokenContract(context, selectedChain, privateKey, tokenAddress);
  const tokenERC20PermitContract = useTokenERC20PermitContract(
    context,
    selectedChain,
    privateKey,
    tokenAddress,
  );

  const approve = useCallback(async (): Promise<void> => {
    if (approvalState !== ApprovalState.NOT_APPROVED) {
      console.error("approve was called unnecessarily");
      return;
    }
    if (!tokenAddress) {
      console.error("no token");
      return;
    }

    if (!tokenContract) {
      console.error("tokenContract is null");
      return;
    }

    if (!amountToApprove) {
      console.error("missing amount to approve");
      return;
    }

    if (!spender) {
      console.error("no spender");
      return;
    }

    let useExact = false;

    if (BigNumber.from(currentAllowance).isZero()) {
      setApproving(true);
      const provider = PROVIDER[chainId];
      if (!isMobile || walletStorage === WalletSelections.SIGHTNWALLET) {
        const estimatedGas = await tokenContract.estimateGas
          .approve(spender, MaxUint256)
          .catch(() => {
            // general fallback for tokens who restrict approval amounts
            useExact = true;
            return tokenContract.estimateGas.approve(spender, amountToApprove);
          });

        return tokenContract
          .approve(spender, useExact ? amountToApprove : MaxUint256, {
            gasLimit: estimatedGas,
            gasPrice: provider.getGasPrice(),
          })
          .then((response: TransactionResponse) => {
            return response.wait();
          })
          .then((tx: TransactionReceipt) => {
            if (tx?.status === 1) {
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "success",
                  title: "Approved successfully",
                }),
              );
            }
            setApproving(false);
          })
          .catch(({ code }: { code: number | string }) => {
            setApproving(false);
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
      } else {
        wagmiWriteContract({
          typeContract: "tmg",
          functionName: "approve",
          chainId: chainId,
          args: [spender, useExact ? amountToApprove : MaxUint256],
        })
          .then((result) => {
            if (result?.status && result?.status === "success" && result?.transactionHash) {
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "success",
                  title: "Approved successfully",
                }),
              );
              setApproving(false);
            } else {
              setApproving(false);
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "danger",
                  title: "Signature rejected",
                }),
              );
            }
          })
          .catch((error) => {
            setApproving(false);
            dispatch(
              toastMessageActions.addToastMessage({
                type: "danger",
                title: "Signature rejected",
              }),
            );
          });
      }
    } else {
      setApproving(true);
      if (!isMobile || walletStorage === WalletSelections.SIGHTNWALLET) {
        const gasFee = await tokenERC20PermitContract?.estimateGas
          .increaseAllowance(spender, MaxUint256)
          .catch((err) => {
            // general fallback for tokens who restrict approval amounts
            useExact = true;
            return tokenERC20PermitContract.estimateGas.increaseAllowance(spender, amountToApprove);
          });

        return tokenERC20PermitContract
          ?.increaseAllowance(spender, useExact ? amountToApprove : MaxUint256, {
            gasLimit: gasFee,
          })
          .then((response: TransactionResponse) => {
            return response.wait();
          })
          .then((tx: TransactionReceipt) => {
            if (tx?.status === 1) {
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "success",
                  title: "Approve Successfully",
                }),
              );
            }
            setApproving(false);
          })
          .catch(({ code }: { code: number | string }) => {
            setApproving(false);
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
      } else {
        wagmiWriteContract({
          typeContract: "tokenERC20Permit",
          functionName: "increaseAllowance",
          chainId: chainId,
          args: [spender, useExact ? amountToApprove : MaxUint256],
        })
          .then((result) => {
            if (result?.status && result?.status === "success" && result?.transactionHash) {
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "success",
                  title: "Approve Successfully",
                }),
              );
              setApproving(false);
            } else {
              setApproving(false);
              dispatch(
                toastMessageActions.addToastMessage({
                  type: "danger",
                  title: "Signature rejected",
                }),
              );
            }
          })
          .catch((error) => {
            setApproving(false);
            dispatch(
              toastMessageActions.addToastMessage({
                type: "danger",
                title: "Signature rejected",
              }),
            );
          });
      }
    }
  }, [
    approvalState,
    tokenAddress,
    tokenContract,
    amountToApprove,
    spender,
    currentAllowance,
    dispatch,
    tokenERC20PermitContract,
    chainId,
    isMobile,
    walletStorage,
  ]);

  return [approvalState, approve, isApproving];
}
