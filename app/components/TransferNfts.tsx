import classNames from "classnames";
import { Transaction } from "ethers";
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { TNftDeposit } from "../classes/nft";
import {
  NFT_BADGE_ADDRESS,
  NFT_CHARACTER_ADDRESS,
  NFT_EQUIPMENT_ADDRESS,
  TOOMICS_ADDRESS,
} from "../constants/contractAddress";
import { TypeTransaction } from "../constants/transactions";
import { WalletSelections } from "../constants/walletSelection";
import { ERROR_TRANSACTION } from "../constants/web3";
import AppContext from "../contexts/AppContext";
import { addTransaction } from "../features/contract/contractSlice";
import { modalSliceActions } from "../features/modal/modal";
import { walletActions } from "../features/profile/walletSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import {
  useBadgeContract,
  useCharacterContract,
  useEquipmentContract,
  useToomicsContract,
} from "../hooks/useContract";
import { useDetectMobileDevice } from "../hooks/useDetectMobileDevice";
import { useInViewPort } from "../hooks/useInViewPort";
import { IWeb3ReactContext, useConnectWallet } from "../hooks/useWeb3Activity";
import badgeApi from "../services/query/endpoints/badge";
import characterApi from "../services/query/endpoints/character";
import equipmentApi from "../services/query/endpoints/equipment";
import nftsApi from "../services/query/endpoints/nfts";
import { removeEmptyProperties } from "../utils/common";
import { wagmiReadContract, wagmiWriteContract } from "../utils/wagmiActions";
import BadgeItem from "./BadgeItem";
import CharacterItem from "./CharacterItem";
import EquipmentItem from "./EquipmentItem";
import TransferNftsFilters from "./TransferNftsFilters";
import { Button } from "./bases/Button";
import NoItemsComponent from "./commons/NoItemsComponent";
import ArrowGrowthIcon from "./icons/ArrowGrowthIcon";
import LoadingIcon from "./icons/LoadingIcon";
import TransferIcon from "./icons/TransferIcon";

type Props = {
  contextWeb3: IWeb3ReactContext;
};

const TransferNfts = ({ contextWeb3 }: Props) => {
  const isMobile = useDetectMobileDevice();
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const {
    filtersTransferNfts,
    transferFromCryptoWallet,
    nftsList,
    nftsListSelected,
    selectedChain,
  } = useAppSelector((state) => state.wallet);
  const { timeStampAction, characterMaxLevel } = useAppSelector((state) => state.nft);
  const { transactions } = useAppSelector((state) => state.contract);
  const dispatch = useAppDispatch();
  const { account, chainId, isSupportedNetwork, privateKey } = useConnectWallet();

  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);

  const [getListWalletNft, { isFetching }] = nftsApi.useLazyGetListMyNftQuery();
  const [getCharacterList, { isFetching: isFetchingCharacter }] =
    characterApi.useLazyGetCharacterWithdrawQuery();
  const [getEquipmentList, { isFetching: isFetchingEquipment }] =
    equipmentApi.useLazyGetEquipmentWithdrawQuery();
  const [getBadgeList, { isFetching: isFetchingBadge }] = badgeApi.useLazyGetListWithdrawQuery();

  const listRef = useRef<HTMLDivElement>(null);
  const [isApproveForAll, setIsApproveForAll] = useState<boolean | unknown>();
  const [isApproving, setIsApproving] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(false);

  const toomicsContract = useToomicsContract(contextWeb3, selectedChain, privateKey);
  const characterContract = useCharacterContract(contextWeb3, selectedChain, privateKey);
  const equipmentContract = useEquipmentContract(contextWeb3, selectedChain, privateKey);
  const badgeContract = useBadgeContract(contextWeb3, selectedChain, privateKey);

  const { lang } = useContext(AppContext).state;

  const handleClickSelectItem = useCallback(
    (item: TNftDeposit) => {
      if (nftsListSelected.length === 5 && !item.isChecked) return;
      dispatch(walletActions.handleSelectItemToTransfer(item));
    },
    [dispatch, nftsListSelected],
  );

  const isTransactionPending = useMemo(() => {
    if (!transactions[chainId]) return false;
    return !!Object.values(transactions[chainId]).find((tx) => tx.action === "transfer-nft");
  }, [chainId, transactions]);

  const getNFTContractAddress = useCallback(() => {
    switch (filtersTransferNfts.nftType) {
      case "characters":
        return NFT_CHARACTER_ADDRESS[chainId];
      case "equipment":
        return NFT_EQUIPMENT_ADDRESS[chainId];
      case "badge":
        return NFT_BADGE_ADDRESS[chainId];

      default:
        return NFT_CHARACTER_ADDRESS[chainId];
    }
  }, [chainId, filtersTransferNfts.nftType]);

  const handleMetamaskTransfer = useCallback(
    async (args: (string | number | number[] | undefined)[]) => {
      if (!toomicsContract) {
        dispatch(
          toastMessageActions.addToastMessage({
            title: "toomicsContract is null",
            type: "danger",
          }),
        );
        return;
      }

      if (!isMobile) {
        await toomicsContract.estimateGas
          .depositNFT(...args)
          .then((gasLimit) => {
            return toomicsContract.depositNFT(...args, { gasLimit });
          })
          .then((tx: Transaction) => {
            if (tx.hash) {
              dispatch(modalSliceActions.shiftFromQueue());
              dispatch(
                addTransaction({
                  action: "transfer-nft",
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
      } else {
        const res = await wagmiWriteContract({
          typeContract: "toomics",
          functionName: "depositNFT",
          chainId,
          args: [...args],
        });
        if (res?.status && res?.status === "success" && res?.transactionHash) {
          dispatch(modalSliceActions.shiftFromQueue());
          dispatch(
            addTransaction({
              action: "transfer-nft",
              chainId,
              hash: res.transactionHash,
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
      }
    },
    [chainId, toomicsContract, dispatch, isMobile],
  );

  const handleClickTransferNft = useCallback(async () => {
    if (transferFromCryptoWallet) {
      if (isPending) return;
      if (!toomicsContract) return;
      if (!userProfile?.id) return;
      setIsPending(true);
      const args = [
        userProfile.id,
        getNFTContractAddress(),
        nftsListSelected.map((item) => item.tokenId),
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
                typeTransaction: TypeTransaction.DEPOSIT_NFT,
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
    } else {
      return dispatch(modalSliceActions.addToQueue({ type: "popup/confirm-withdraw-nft" }));
    }
  }, [
    dispatch,
    getNFTContractAddress,
    isPending,
    nftsListSelected,
    transferFromCryptoWallet,
    userProfile?.id,
    handleMetamaskTransfer,
    walletSelected,
    toomicsContract,
  ]);

  const handleSetIsApproveForAll = useCallback(() => {
    setIsApproveForAll(true);
  }, []);

  const handleMetamaskApprove = useCallback(async () => {
    if (!filtersTransferNfts.nftType) return;
    let tx;
    if (!isMobile) {
      if (filtersTransferNfts.nftType === "characters") {
        if (!characterContract) return;
        const gasLimit = await characterContract.estimateGas.setApprovalForAll(
          TOOMICS_ADDRESS[chainId],
          true,
        );
        tx = await characterContract.setApprovalForAll(TOOMICS_ADDRESS[chainId], true, {
          gasLimit,
        });
      }
      if (filtersTransferNfts.nftType === "equipment") {
        if (!equipmentContract) return;
        const gasLimit = await equipmentContract.estimateGas.setApprovalForAll(
          TOOMICS_ADDRESS[chainId],
          true,
        );
        tx = await equipmentContract.setApprovalForAll(TOOMICS_ADDRESS[chainId], true, {
          gasLimit,
        });
      }
      if (filtersTransferNfts.nftType === "badge") {
        if (!badgeContract) return;
        const gasLimit = await badgeContract.estimateGas.setApprovalForAll(
          TOOMICS_ADDRESS[chainId],
          true,
        );
        tx = await badgeContract.setApprovalForAll(TOOMICS_ADDRESS[chainId], true, {
          gasLimit,
        });
      }

      const result = await tx.wait();
      if (result?.status === 1) {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "success",
            title: "Approved successfully",
          }),
        );
        setIsApproveForAll(true);
        setIsApproving(false);
      }
    } else {
      const res = await wagmiWriteContract({
        typeContract: filtersTransferNfts.nftType,
        functionName: "setApprovalForAll",
        chainId,
        args: [TOOMICS_ADDRESS[chainId], true],
      });
      if (res?.status && res?.status === "success") {
        dispatch(
          toastMessageActions.addToastMessage({
            type: "success",
            title: "Approved successfully",
          }),
        );
        setIsApproveForAll(true);
        setIsApproving(false);
      }
    }
  }, [
    badgeContract,
    chainId,
    characterContract,
    dispatch,
    equipmentContract,
    filtersTransferNfts.nftType,
    isMobile,
  ]);

  //Deposit
  const handleApproveForAll = useCallback(async () => {
    if (isApproving) return;
    setIsApproving(true);
    try {
      switch (walletSelected) {
        case WalletSelections.METAMASK: {
          await handleMetamaskApprove();
          break;
        }
        case WalletSelections.SIGHTNWALLET: {
          dispatch(modalSliceActions.shiftFromQueue());
          dispatch(
            modalSliceActions.addToQueue({
              type: "popup/confirm-transaction",
              propsState: {
                typeTransaction: TypeTransaction.APPROVE_DEPOSIT_NFT,
                filtersTransferNfts,
                handleSetIsApproveForAll,
              },
            }),
          );
          setIsApproving(false);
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
    } catch (e) {
      setIsApproving(false);
      dispatch(
        toastMessageActions.addToastMessage({
          type: "danger",
          title: "Signature rejected",
        }),
      );
    }
  }, [
    dispatch,
    isApproving,
    handleMetamaskApprove,
    filtersTransferNfts,
    handleSetIsApproveForAll,
    walletSelected,
  ]);

  const renderNftItem = useCallback(
    (item: TNftDeposit) => {
      switch (filtersTransferNfts.nftType) {
        case "characters":
          return (
            <CharacterItem
              title={transferFromCryptoWallet ? String(item.tokenId) : String(item.id)}
              image={item?.nft ? item?.nft.thumbnailUrl : item.thumbnailUrl}
              level={item.level}
              earningAmount={
                transferFromCryptoWallet
                  ? (item.level || 0) < characterMaxLevel
                    ? item.rtEarning
                    : item.gtEarning
                  : item.averageEarning
              }
              earningToken={
                transferFromCryptoWallet
                  ? (item.level || 0) < characterMaxLevel
                    ? "0"
                    : "1"
                  : item.tokenTypeEarning
              }
              className="lg:mt-10 max-w-[335px] sm:max-w-[265px]"
              isCheck={item.isChecked}
              handleChecked={() => handleClickSelectItem(item)}
              groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
              rarity={item.rarity}
            />
          );

        case "equipment":
          return (
            <EquipmentItem
              image={item?.nft ? item?.nft.thumbnailUrl : item.thumbnailUrl}
              title={transferFromCryptoWallet ? String(item.tokenId) : String(item.id)}
              bonusAmount={item.bonus}
              level={item.level}
              bonusAttribute={item.itemType?.toString()}
              className="lg:mt-10 max-w-[335px] sm:max-w-[265px]"
              isCheck={item.isChecked}
              handleChecked={() => handleClickSelectItem(item)}
              groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
            />
          );

        case "badge":
          return (
            <BadgeItem
              image={item?.nft ? item?.nft.thumbnailUrl : item.thumbnailUrl}
              title={item.title}
              idItem={transferFromCryptoWallet ? String(item.tokenId) : String(item.id)}
              className="lg:mt-10 max-w-[335px] sm:max-w-[265px]"
              benefitAmount={item.benefitAmount}
              benefitType={item.benefitType}
              isCheck={item.isChecked}
              handleChecked={() => handleClickSelectItem(item)}
              groupClassName={{ imageClassName: "!h-[297px] sm:!h-[246px]" }}
            />
          );
        default:
          break;
      }
    },
    [
      characterMaxLevel,
      filtersTransferNfts.nftType,
      handleClickSelectItem,
      transferFromCryptoWallet,
    ],
  );

  const renderDomain = useCallback(() => {
    return (
      <React.Fragment>
        <div className="lg:py-8 mb-8 lg:mb-0 lg:pt-0 lg:pb-[20px]">
          <div
            className={classNames(
              "px-6 lg:px-0 py-4 lg:py-0 grid grid-cols-[repeat(auto-fill,minmax(263px,5fr))] -mx-5 gap-4 lg:gap-y-4",
              "lg:max-h-[calc(100vh-180px-16rem)] overflow-y-auto scrollbar-thin",
            )}
            ref={listRef}
          >
            {nftsList.map((item, index) => (
              <div key={index} className="flex justify-center" id={`nft-${index}`}>
                {renderNftItem(item)}
              </div>
            ))}
          </div>
        </div>
        <div
          className={classNames(
            "fixed bottom-0 bg-[#f8f8f8] dark:bg-[#0f0f0f] w-full px-6 left-0 py-4",
            "lg:bg-inherit lg:flex justify-center lg:justify-end lg:relative lg:p-0",
          )}
        >
          {transferFromCryptoWallet ? (
            isTransactionPending ? (
              <Button className="contained-primary w-full lg:w-[200px] rounded-xl h-10 fill-primary-btn">
                <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                  <LoadingIcon className="fill-icon animate-spin" />
                </div>
                {lang["button/processing"]}
              </Button>
            ) : isApproveForAll ? (
              <Button
                className="contained-primary w-full lg:w-[200px] rounded-xl h-10 fill-primary-btn"
                disabled={!nftsListSelected.length || !isSupportedNetwork}
                onClick={handleClickTransferNft}
              >
                <TransferIcon className="mr-3" />
                {lang["button/transfer"]}
              </Button>
            ) : (
              <Button
                className="contained-primary w-full lg:w-[200px] rounded-xl h-10 fill-primary-btn"
                disabled={!isSupportedNetwork}
                onClick={handleApproveForAll}
              >
                {isApproving && (
                  <div className="w-icon-sm h-icon-sm grow-0 shrink-0 mr-2">
                    <LoadingIcon className="fill-icon animate-spin" />
                  </div>
                )}
                {isApproving ? "Approving" : "Approve"}
              </Button>
            )
          ) : (
            <Button
              className="contained-primary w-full lg:w-[200px] rounded-xl h-10 fill-primary-btn"
              disabled={!nftsListSelected.length || !filtersTransferNfts.chainId}
              onClick={handleClickTransferNft}
            >
              <ArrowGrowthIcon className="mr-3" />
              {lang["button/submit-claim-request"]}
            </Button>
          )}
        </div>
      </React.Fragment>
    );
  }, [
    filtersTransferNfts.chainId,
    handleApproveForAll,
    handleClickTransferNft,
    isApproveForAll,
    isApproving,
    isSupportedNetwork,
    isTransactionPending,
    lang,
    nftsList,
    nftsListSelected.length,
    renderNftItem,
    transferFromCryptoWallet,
  ]);

  const handleCallBackInViewPort = useCallback(() => {
    if (!filtersTransferNfts.page) return;
    if (!filtersTransferNfts.totalPage) return;
    if (!(filtersTransferNfts.page < filtersTransferNfts.totalPage)) return;
    if (isFetching || isFetchingCharacter || isFetchingEquipment || isFetchingBadge) return;
    dispatch(walletActions.setTransferNftFilters({ page: filtersTransferNfts.page + 1 }));
  }, [
    dispatch,
    filtersTransferNfts.page,
    isFetching,
    isFetchingBadge,
    isFetchingCharacter,
    isFetchingEquipment,
    filtersTransferNfts.totalPage,
  ]);

  useInViewPort(document.getElementById(`nft-${nftsList.length - 1}`), handleCallBackInViewPort);

  useEffect(() => {
    if (account) {
      dispatch(walletActions.clearTransferNftState());
    }
  }, [account, dispatch]);

  useEffect(() => {
    if (transferFromCryptoWallet) {
      if (!account || !isSupportedNetwork) return;
      const params = {
        owner: account,
        chainId,
        tokenId: filtersTransferNfts.tokenId,
        nftType: filtersTransferNfts.nftType,
        page: filtersTransferNfts.page,
        limit: filtersTransferNfts.limit,
        searchEqual: filtersTransferNfts.tokenId ? true : "",
      };
      getListWalletNft(removeEmptyProperties(params));
    }
  }, [
    account,
    getListWalletNft,
    isSupportedNetwork,
    transferFromCryptoWallet,
    timeStampAction,
    chainId,
    filtersTransferNfts.tokenId,
    filtersTransferNfts.nftType,
    filtersTransferNfts.page,
    filtersTransferNfts.limit,
  ]);

  useEffect(() => {
    if (transferFromCryptoWallet) return;
    const { limit, page, keyword, nftType, chainId } = {
      page: filtersTransferNfts.page,
      limit: filtersTransferNfts.limit,
      keyword: filtersTransferNfts.tokenId,
      nftType: filtersTransferNfts.nftType,
      chainId: filtersTransferNfts.chainId,
    };
    switch (nftType) {
      case "characters":
        getCharacterList(
          removeEmptyProperties({
            page,
            limit,
            keyword,
            chainId,
          }),
        );
        break;
      case "equipment":
        getEquipmentList(
          removeEmptyProperties({
            page,
            limit,
            keyword,
            chainId,
          }),
        );
        break;
      case "badge":
        getBadgeList(
          removeEmptyProperties({
            page,
            limit,
            chainId,
          }),
        );
        break;
      default:
        break;
    }
  }, [
    filtersTransferNfts.chainId,
    filtersTransferNfts.limit,
    filtersTransferNfts.nftType,
    filtersTransferNfts.page,
    filtersTransferNfts.tokenId,
    getBadgeList,
    getCharacterList,
    getEquipmentList,
    transferFromCryptoWallet,
    timeStampAction,
    account,
  ]);

  useEffect(() => {
    const selectedList = nftsList.filter((item) => item.isChecked);
    dispatch(walletActions.handleUpdateListSelected(selectedList));
  }, [nftsList, dispatch]);

  useEffect(() => {
    (async () => {
      try {
        if (!transferFromCryptoWallet || !account) return;
        if (!isMobile || walletSelected === WalletSelections.SIGHTNWALLET) {
          let isApproval = false;
          if (filtersTransferNfts.nftType === "characters") {
            if (!characterContract) return;
            if (characterContract.address !== NFT_CHARACTER_ADDRESS[chainId]) return;
            isApproval = await characterContract.isApprovedForAll(
              account,
              TOOMICS_ADDRESS[chainId],
            );
          }
          if (filtersTransferNfts.nftType === "equipment") {
            if (!equipmentContract) return;
            if (equipmentContract.address !== NFT_EQUIPMENT_ADDRESS[chainId]) return;
            isApproval = await equipmentContract.isApprovedForAll(
              account,
              TOOMICS_ADDRESS[chainId],
            );
          }
          if (filtersTransferNfts.nftType === "badge") {
            if (!badgeContract) return;
            if (badgeContract.address !== NFT_BADGE_ADDRESS[chainId]) return;
            isApproval = await badgeContract.isApprovedForAll(account, TOOMICS_ADDRESS[chainId]);
          }
          setIsApproveForAll(isApproval);
        } else {
          if (!filtersTransferNfts.nftType) return;
          const isApproval = await wagmiReadContract({
            typeContract: filtersTransferNfts.nftType,
            functionName: "isApprovedForAll",
            chainId,
            args: [account, TOOMICS_ADDRESS[chainId]],
          });
          setIsApproveForAll(isApproval);
        }
      } catch (error) {
        return;
      }
    })();
  }, [
    account,
    badgeContract,
    chainId,
    characterContract,
    equipmentContract,
    filtersTransferNfts.nftType,
    transferFromCryptoWallet,
    walletSelected,
  ]);

  useEffect(() => {
    dispatch(walletActions.clearTransferNftState());
  }, [dispatch]);

  return (
    <div className="lg:grow lg:h-full flex flex-col items-stretch w-full lg:w-auto">
      <div className="lg:mb-0">
        <TransferNftsFilters contextWeb3={contextWeb3} />
      </div>
      {nftsList.length > 0 && !nftsList.every((nft) => !nft.imageUrl) && renderDomain()}
      {((!isFetching &&
        !isFetchingBadge &&
        !isFetchingCharacter &&
        !isFetchingEquipment &&
        !nftsList.length) ||
        nftsList.every((nft) => !nft.imageUrl)) && (
        <div className="mt-8 lg:mt-0 grow-o lg:grow">
          <NoItemsComponent
            description={
              filtersTransferNfts.tokenId
                ? `${lang["profile/no-items-found"]}`
                : `${lang["profile/no-nfts-available"]}`
            }
          />
        </div>
      )}
      {(isFetching || isFetchingBadge || isFetchingCharacter || isFetchingEquipment) &&
        !nftsList.length && (
          <div className="mt-8 lg:mt-0 flex flex-col flex-grow justify-center items-center h-full">
            <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
          </div>
        )}
    </div>
  );
};

export default TransferNfts;
