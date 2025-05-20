import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import breedApi from "../../services/query/endpoints/breed";
import characterApi from "../../services/query/endpoints/character";
import enhanceApi from "../../services/query/endpoints/enhance";
import equipmentApi from "../../services/query/endpoints/equipment";
import giftBoxApi from "../../services/query/endpoints/giftBox";
import nftsApi from "../../services/query/endpoints/nfts";
import offersApi from "../../services/query/endpoints/offers";
import walletApi from "../../services/query/endpoints/wallet";

export type TNftState = {
  characterMaxLevel: number;
  equipmentMaxLevel: number;
  timeStampAction: number;
};

const initialState: TNftState = {
  characterMaxLevel: 0,
  equipmentMaxLevel: 0,
  timeStampAction: 0,
};

const _setTimeStamp: CaseReducer<TNftState, PayloadAction> = (state) => {
  state.timeStampAction = Date.now();
};

const nftSlice = createSlice({
  name: "nft",
  initialState,
  reducers: {
    setTimeStamp: _setTimeStamp,
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      characterApi.endpoints.getCharacterMaxLevel.matchFulfilled,
      (state, action) => {
        state.characterMaxLevel = action.payload.data.maxLevel;
      },
    );
    builder.addMatcher(
      equipmentApi.endpoints.getEquipmentMaxLevel.matchFulfilled,
      (state, action) => {
        state.equipmentMaxLevel = action.payload.data.maxLevel;
      },
    );
    builder.addMatcher(offersApi.endpoints.setOffers.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(offersApi.endpoints.cancelOffer.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(offersApi.endpoints.approveOffer.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(offersApi.endpoints.rejectOffer.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(offersApi.endpoints.approveOffer.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(nftsApi.endpoints.buyNft.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(nftsApi.endpoints.sellNft.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(nftsApi.endpoints.cancelSellNft.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(giftBoxApi.endpoints.unlockGiftBox.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(giftBoxApi.endpoints.claimGiftBox.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });

    //walletApi
    builder.addMatcher(walletApi.endpoints.requestWithdraw.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });

    builder.addMatcher(giftBoxApi.endpoints.unlockGiftBox.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(giftBoxApi.endpoints.claimGiftBox.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(nftsApi.endpoints.cancelSellNft.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(nftsApi.endpoints.sellNft.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(offersApi.endpoints.setOffers.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(offersApi.endpoints.cancelOffer.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });

    // Breed Characters
    builder.addMatcher(breedApi.endpoints.breedCharacters.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });

    builder.addMatcher(breedApi.endpoints.breedCharacters.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });

    builder.addMatcher(enhanceApi.endpoints.enhanceCharacters.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });

    builder.addMatcher(equipmentApi.endpoints.setUpgrade.matchFulfilled, (state) => {
      state.timeStampAction = Date.now();
    });

    builder.addMatcher(walletApi.endpoints.requestWithdraw.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });

    builder.addMatcher(characterApi.endpoints.setCharacterLevelUp.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });

    builder.addMatcher(characterApi.endpoints.getAvailableUpgradePoint.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(equipmentApi.endpoints.getUserEquipment.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
    builder.addMatcher(equipmentApi.endpoints.setEquipment.matchRejected, (state) => {
      state.timeStampAction = Date.now();
    });
  },
});

export const nftActions = nftSlice.actions;

export default nftSlice.reducer;
