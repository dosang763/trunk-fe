import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TFeeMintType } from "../../classes/Breed";
import { TCharacter } from "../../classes/Marketplace";
import { TNftCharacter } from "../../classes/nft";
import {
  TCollectionCharacters,
  TCollectionQuery,
  TMintCollectionCharacters,
} from "../../classes/User";
import breedApi from "../../services/query/endpoints/breed";
import characterApi from "../../services/query/endpoints/character";

type TMintState = {
  firstCharacterID: string | number;
  secondCharacterID: string | number;
  firstCharacterItem: TNftCharacter;
  secondCharacterItem: TMintCollectionCharacters;
  newCharacter?: Partial<TCharacter>;
  mintFee: TFeeMintType;

  characterList: TCollectionCharacters[];
  filtersCharacterList: TCollectionQuery;
  mintErrorMessage?: string;

  mintable: boolean;
};

const initialState: TMintState = {
  firstCharacterID: "",
  secondCharacterID: "",
  firstCharacterItem: {},
  secondCharacterItem: {},
  mintFee: {
    feeGTMint: 0,
    feeRTMint: 0,
  },

  characterList: [],
  filtersCharacterList: {
    page: 1,
    limit: 20,
    totalPage: 0,
  },
  mintable: false,
};

const _setFirstCharacterId: CaseReducer<TMintState, PayloadAction<string | number>> = (
  state,
  action,
) => {
  state.firstCharacterID = action.payload;
};

const _setFirstCharacterItem: CaseReducer<TMintState, PayloadAction<TNftCharacter>> = (
  state,
  action,
) => {
  state.firstCharacterItem = action.payload;
};

const _setSecondCharacterId: CaseReducer<TMintState, PayloadAction<string | number>> = (
  state,
  action,
) => {
  state.secondCharacterID = action.payload;
};

const _setSecondCharacterItem: CaseReducer<TMintState, PayloadAction<TMintCollectionCharacters>> = (
  state,
  action,
) => {
  state.secondCharacterItem = action.payload;
};

const _setClearFirstCharacterItem: CaseReducer<TMintState> = (state) => {
  state.firstCharacterItem = {};
};

const _setClearSecondCharacterItem: CaseReducer<TMintState> = (state) => {
  state.secondCharacterItem = {};
};

const _setClearMintCharacter: CaseReducer<TMintState> = (state) => {
  state.firstCharacterID = "";
  state.firstCharacterItem = {};
  state.secondCharacterID = "";
  state.secondCharacterItem = {};
};

const _handleFilterCharacterList: CaseReducer<TMintState, PayloadAction<TCollectionQuery>> = (
  state,
  action,
) => {
  state.filtersCharacterList = {
    ...state.filtersCharacterList,
    ...action.payload,
  };
};

const _handlePlusPageFilter: CaseReducer<TMintState> = (state) => {
  state.filtersCharacterList.page = state.filtersCharacterList.page
    ? state.filtersCharacterList.page + 1
    : state.filtersCharacterList.page;
};

const _setClearCharacterList: CaseReducer<TMintState> = (state) => {
  state.characterList = [];
  state.filtersCharacterList = {
    page: 1,
    limit: 20,
    totalPage: 0,
  };
};

const _setClearMyCharacter: CaseReducer<TMintState> = (state) => {
  state.characterList = [];
  state.filtersCharacterList = {};
};

const _clearErrorMessage: CaseReducer<TMintState> = (state) => {
  state.mintErrorMessage = initialState.mintErrorMessage;
};

const _setClearNewCharacter: CaseReducer<TMintState> = (state) => {
  state.newCharacter = undefined;
};

const mintSlice = createSlice({
  name: "mintSlice",
  initialState,
  reducers: {
    setFirstCharacterId: _setFirstCharacterId,
    setFirstCharacterItem: _setFirstCharacterItem,
    setSecondCharacterId: _setSecondCharacterId,
    setSecondCharacterItem: _setSecondCharacterItem,
    setClearFirstCharacterItem: _setClearFirstCharacterItem,
    setClearSecondCharacterItem: _setClearSecondCharacterItem,
    setClearMintCharacter: _setClearMintCharacter,
    handleFilterCharacterList: _handleFilterCharacterList,
    handlePlusPageFilter: _handlePlusPageFilter,
    setClearCharacterList: _setClearCharacterList,
    clearErrorMessage: _clearErrorMessage,
    setClearMyCharacter: _setClearMyCharacter,
    setClearNewCharacter: _setClearNewCharacter,
  },
  extraReducers: (builder) => {
    builder.addMatcher(breedApi.endpoints.getBreedFee.matchFulfilled, (state, action) => {
      state.mintFee = action.payload.data;
    });
    builder.addMatcher(breedApi.endpoints.breedCharacters.matchFulfilled, (state, action) => {
      state.newCharacter = action.payload.data;
    });
    builder.addMatcher(breedApi.endpoints.breedCharacters.matchRejected, (state, action) => {
      state.mintErrorMessage = action.error.message;
    });
    builder.addMatcher(breedApi.endpoints.breedCharacters.matchPending, (state) => {
      state.mintErrorMessage = undefined;
    });
    builder.addMatcher(
      characterApi.endpoints.getCharacterMintable.matchFulfilled,
      (state, action) => {
        state.mintable = action.payload.data.mintable;
      },
    );

    builder.addMatcher(
      breedApi.endpoints.getCharacterListAfterMint.matchFulfilled,
      (state, action) => {
        // Clear
        state.characterList = [];
        state.filtersCharacterList = {
          page: 1,
          limit: 20,
          totalPage: 0,
        };
        state.secondCharacterItem = {};

        // Fill the new
        const characterList = action.payload.data.map((item) => {
          const newItem = {
            character: {
              ...item,
            },
            ...item.nft,
          };
          delete newItem.character.nft;

          return newItem;
        });

        state.characterList = [
          ...state.characterList,
          ...(characterList as unknown as TCollectionCharacters[]),
        ];

        state.filtersCharacterList.totalPage = action.payload.totalPage;
      },
    );

    //Get character list
    builder.addMatcher(characterApi.endpoints.getCharacterMint.matchFulfilled, (state, action) => {
      const characterList = action.payload.data.map((item) => {
        const newItem = {
          character: {
            ...item,
          },
          ...item.nft,
        };
        delete newItem.character.nft;

        return newItem;
      });

      state.characterList = [
        ...state.characterList,
        ...(characterList as unknown as TCollectionCharacters[]),
      ];

      state.filtersCharacterList.totalPage = action.payload.totalPage;
    });
  },
});

export const mintActions = mintSlice.actions;
export const mintAsyncActions = {};

export default mintSlice.reducer;
