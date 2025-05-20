import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import moment from "moment";
import { TNftDeposit, TNftUndepositQuery } from "../../classes/nft";
import { EToken_Type, THistoryArgs, THistoryRecordData } from "../../classes/User";
import { DEFAULT_CHAIN_ID } from "../../config/network";
import badgeApi from "../../services/query/endpoints/badge";
import characterApi from "../../services/query/endpoints/character";
import equipmentApi from "../../services/query/endpoints/equipment";
import nftsApi from "../../services/query/endpoints/nfts";
import walletApi from "../../services/query/endpoints/wallet";

export type TWalletTabSelected =
  | "balance"
  | "transferNfts"
  | "transferTokens"
  | "swap"
  | "manageSightnWallet"
  | "history";

export type TWalletState = {
  selectedChain: number;
  tabSelected: TWalletTabSelected;
  transferFromCryptoWallet: boolean;
  nftsListSelected: TNftDeposit[];
  nftsList: TNftDeposit[];
  filtersTransferNfts: TNftUndepositQuery;
  historyFilters: THistoryArgs;
  historyList: THistoryRecordData[];
  requestStatus: boolean;

  networkClaim: number | string;
  transferFromGlobalCoin: boolean;
  transactionStatus: boolean;
  errorMsgSwap?: string;
};

const initialState: TWalletState = {
  selectedChain: DEFAULT_CHAIN_ID,
  tabSelected: "balance",
  transferFromCryptoWallet: false,
  nftsListSelected: [],
  nftsList: [],
  filtersTransferNfts: {
    total: 0,
    totalPage: 0,
    limit: 20,
    page: 1,
    chainId: DEFAULT_CHAIN_ID,
    nftType: "characters",
    tokenId: "",
  },
  historyFilters: {
    page: 1,
    limit: 10,
    total: 0,
    from: moment().format("YYYY-MM-DD"),
    to: moment().format("YYYY-MM-DD"),
  },
  historyList: [],
  requestStatus: false,

  networkClaim: DEFAULT_CHAIN_ID,
  transferFromGlobalCoin: false,
  transactionStatus: false,
  errorMsgSwap: "",
};

const _handleSelectTab: CaseReducer<TWalletState, PayloadAction<TWalletTabSelected>> = (
  state,
  action,
) => {
  state.tabSelected = action.payload;
};

const _setTransferNftFilters: CaseReducer<TWalletState, PayloadAction<TNftUndepositQuery>> = (
  state,
  action,
) => {
  state.filtersTransferNfts = {
    ...state.filtersTransferNfts,
    ...action.payload,
  };
};

const _setTransferNftState: CaseReducer<
  TWalletState,
  PayloadAction<{ total?: number; nftsList?: TNftDeposit[] }>
> = (state, action) => {
  state.filtersTransferNfts.total = action.payload.total || state.filtersTransferNfts.total;
  state.nftsList = action.payload.nftsList || state.nftsList;
};

const _setErrorMsgSwap: CaseReducer<TWalletState, PayloadAction<string>> = (state, action) => {
  state.errorMsgSwap = action.payload;
};

const _handleSwitchTransfer: CaseReducer<TWalletState, PayloadAction<boolean | undefined>> = (
  state,
  action,
) => {
  state.transferFromCryptoWallet =
    action.payload === undefined ? !state.transferFromCryptoWallet : action.payload;
};

const _handleSwitchSwap: CaseReducer<TWalletState, PayloadAction<boolean | undefined>> = (
  state,
) => {
  state.transferFromGlobalCoin = !state.transferFromGlobalCoin;
};

const _handleHistoryChangePageFilter: CaseReducer<TWalletState, PayloadAction<THistoryArgs>> = (
  state,
  action,
) => {
  state.historyFilters = {
    ...state.historyFilters,
    ...action.payload,
  };
};

const _handleSelectItemToTransfer: CaseReducer<TWalletState, PayloadAction<TNftDeposit>> = (
  state,
  action,
) => {
  state.nftsList = state.nftsList.map((item) => {
    if (state.transferFromCryptoWallet) {
      return {
        ...item,
        isChecked: item.tokenId === action.payload.tokenId ? !item.isChecked : item.isChecked,
      };
    }
    return {
      ...item,
      isChecked: item.id === action.payload.id ? !item.isChecked : item.isChecked,
    };
  });
};

const _handleUpdateListSelected: CaseReducer<TWalletState, PayloadAction<TNftDeposit[]>> = (
  state,
  action,
) => {
  state.nftsListSelected = action.payload;
};

const _clearTransferNftState: CaseReducer<TWalletState, PayloadAction> = (state) => {
  state.nftsList = [];
  state.nftsListSelected = [];
  state.filtersTransferNfts.total = 0;
};

const _handleSelectChainId: CaseReducer<TWalletState, PayloadAction<number>> = (state, action) => {
  state.selectedChain = action.payload;
};

const _handleSetRequestStatus: CaseReducer<TWalletState, PayloadAction<boolean>> = (
  state,
  action,
) => {
  state.requestStatus = action.payload;
};

const _handleSetTransactionStatus: CaseReducer<TWalletState, PayloadAction<boolean>> = (
  state,
  action,
) => {
  state.transactionStatus = action.payload;
};

const _handleSetNetworkClaim: CaseReducer<TWalletState, PayloadAction<number | string>> = (
  state,
  action,
) => {
  state.networkClaim = action.payload;
};

const walletSlice = createSlice({
  name: "walletSlice",
  initialState,
  reducers: {
    setTransferNftFilters: _setTransferNftFilters,
    setTransferNftState: _setTransferNftState,
    setErrorMsgSwap: _setErrorMsgSwap,
    handleSwitchTransfer: _handleSwitchTransfer,
    handleSwitchSwap: _handleSwitchSwap,
    handleHistoryChangePageFilter: _handleHistoryChangePageFilter,
    handleSelectItemToTransfer: _handleSelectItemToTransfer,
    handleUpdateListSelected: _handleUpdateListSelected,
    handleSelectTab: _handleSelectTab,
    handleSelectChainId: _handleSelectChainId,
    handleSetRequestStatus: _handleSetRequestStatus,
    handleSetNetworkClaim: _handleSetNetworkClaim,
    handleSetTransactionStatus: _handleSetTransactionStatus,
    clearTransferNftState: _clearTransferNftState,
  },
  extraReducers: (builder) => {
    //List Deposit
    builder.addMatcher(nftsApi.endpoints.getListMyNft.matchFulfilled, (state, action) => {
      state.nftsList = [...state.nftsList, ...action.payload.data].map((item) => {
        return {
          ...item,
          isChecked: !!item?.isChecked,
          averageEarning: 0,
          tokenTypeEarning: EToken_Type.RT,
        };
      });
      state.filtersTransferNfts.totalPage = action.payload.totalPage;
      state.filtersTransferNfts.total = action.payload.total;
    });

    //List Withdraw
    builder.addMatcher(
      characterApi.endpoints.getCharacterWithdraw.matchFulfilled,
      (state, action) => {
        const characterList = action.payload.data.map((item) => {
          return {
            ...item,
            id: item.nft?.id,
            imageUrl: item.nft?.imageUrl,
          };
        });
        state.nftsList = [...state.nftsList, ...(characterList as unknown as TNftDeposit[])].map(
          (item) => {
            return {
              ...item,
              isChecked: !!item?.isChecked,
            };
          },
        );
        state.filtersTransferNfts.totalPage = action.payload.totalPage;
        state.filtersTransferNfts.total = action.payload.total;
      },
    );
    builder.addMatcher(
      equipmentApi.endpoints.getEquipmentWithdraw.matchFulfilled,
      (state, action) => {
        const equipmentList = action.payload.data.map((item) => {
          return {
            thumbnailUrl: item.nft?.thumbnailUrl,
            level: item.level,
            imageUrl: item.nft?.imageUrl,
            id: item.nft?.id,
            bonus: item.bonus,
            itemType: item.itemType,
          };
        });
        state.nftsList = [...state.nftsList, ...(equipmentList as TNftDeposit[])].map((item) => {
          return {
            ...item,
            isChecked: !!item?.isChecked,
          };
        });
        state.filtersTransferNfts.totalPage = action.payload.totalPage;
        state.filtersTransferNfts.total = action.payload.total;
      },
    );
    builder.addMatcher(badgeApi.endpoints.getListWithdraw.matchFulfilled, (state, action) => {
      const badgeList = action.payload.data.map((item) => {
        return {
          thumbnailUrl: item.nft?.thumbnailUrl,
          imageUrl: item.nft?.imageUrl,
          id: item.nft?.id,
          level: 0,
          title: item.name,
          tokenId: item.nft?.tokenId,
          benefitAmount: item?.benefitAmount,
          benefitType: item?.benefitType,
        };
      });
      state.nftsList = [...state.nftsList, ...(badgeList as unknown as TNftDeposit[])].map(
        (item) => {
          return {
            ...item,
            isChecked: !!item?.isChecked,
          };
        },
      );
      state.filtersTransferNfts.totalPage = action.payload.totalPage;
      state.filtersTransferNfts.total = action.payload.total;
    });

    builder.addMatcher(walletApi.endpoints.requestWithdraw.matchFulfilled, (state) => {
      state.nftsList = [];
      state.nftsListSelected = [];
      state.filtersTransferNfts = {
        ...state.filtersTransferNfts,
        page: 1,
      };
    });

    //history
    builder.addMatcher(walletApi.endpoints.getHistoryList.matchFulfilled, (state, action) => {
      state.historyList = [...action.payload.data];
      state.historyFilters.total = action.payload.total;
    });
  },
});

export const walletActions = walletSlice.actions;
export const walletAsyncActions = {};

export default walletSlice.reducer;
