import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TCharacter } from "../../classes/Marketplace";

import { TNftCharacter } from "../../classes/nft";
import { TCollectionCharacters, TCollectionQuery } from "../../classes/User";
import characterApi from "../../services/query/endpoints/character";
import enhanceApi from "../../services/query/endpoints/enhance";
import nftsApi from "../../services/query/endpoints/nfts";

type TCharacterEnhanceState = {
  firstCharacterID: string | number;
  firstCharacterItem: TNftCharacter;

  charactersSelected: Array<TCollectionCharacters>;
  newCharacter?: Partial<TCharacter>;

  characterList: TCollectionCharacters[];
  filtersCharacterList: TCollectionQuery;

  enhanceErrorMessage?: string;
};

const initialState: TCharacterEnhanceState = {
  firstCharacterID: "",
  firstCharacterItem: {},

  charactersSelected: [],
  characterList: [],
  filtersCharacterList: {
    page: 1,
    limit: 20,
    totalPage: 0,
  },
};

const _setFirstCharacterId: CaseReducer<TCharacterEnhanceState, PayloadAction<string | number>> = (
  state,
  action,
) => {
  state.firstCharacterID = action.payload;
};

const _setCharactersSlot: CaseReducer<
  TCharacterEnhanceState,
  PayloadAction<TCollectionCharacters>
> = (state, action) => {
  state.charactersSelected = [...state.charactersSelected, action.payload];
};

const _setUnSelectCharacterSlot: CaseReducer<TCharacterEnhanceState, PayloadAction<number>> = (
  state,
  action,
) => {
  state.charactersSelected = state.charactersSelected.filter((item) => {
    return item.id !== action.payload;
  });
};

const _setClearEnhanceCharactersData: CaseReducer<TCharacterEnhanceState> = (state) => {
  state.charactersSelected = [];
};

const _setDefaultEnhanceCharacter: CaseReducer<TCharacterEnhanceState> = (state) => {
  state.firstCharacterID = initialState.firstCharacterID;
  state.firstCharacterItem = initialState.firstCharacterItem;
  state.charactersSelected = initialState.charactersSelected;
};

const _clearErrorMessage: CaseReducer<TCharacterEnhanceState> = (state) => {
  state.enhanceErrorMessage = initialState.enhanceErrorMessage;
};

const _setClearCharacterList: CaseReducer<TCharacterEnhanceState> = (state) => {
  state.characterList = [];
  state.filtersCharacterList = {
    page: 1,
    limit: 20,
    totalPage: 0,
  };
};

const _handleFilterCharacterList: CaseReducer<
  TCharacterEnhanceState,
  PayloadAction<TCollectionQuery>
> = (state, action) => {
  state.filtersCharacterList = {
    ...state.filtersCharacterList,
    ...action.payload,
  };
};

const _handlePlusPageFilter: CaseReducer<TCharacterEnhanceState> = (state) => {
  state.filtersCharacterList.page = state.filtersCharacterList.page
    ? state.filtersCharacterList.page + 1
    : state.filtersCharacterList.page;
};

const _setClearNewCharacter: CaseReducer<TCharacterEnhanceState> = (state) => {
  state.newCharacter = undefined;
};

const characterEnhanceSlice = createSlice({
  name: "characterEnhanceSlice",
  initialState,
  reducers: {
    setUnSelectCharacterSlot: _setUnSelectCharacterSlot,
    setFirstCharacterId: _setFirstCharacterId,
    setCharactersSlot: _setCharactersSlot,
    setDefaultEnhanceCharacter: _setDefaultEnhanceCharacter,
    setClearEnhanceCharactersData: _setClearEnhanceCharactersData,
    handlePlusPageFilter: _handlePlusPageFilter,

    handleFilterCharacterList: _handleFilterCharacterList,
    setClearCharacterList: _setClearCharacterList,
    setClearNewCharacter: _setClearNewCharacter,
    clearErrorMessage: _clearErrorMessage,
  },
  extraReducers: (builder) => {
    builder.addMatcher(nftsApi.endpoints.getOneCharacter.matchFulfilled, (state, action) => {
      if (state.firstCharacterID) {
        state.firstCharacterItem = action.payload.data;
      }
    });

    builder.addMatcher(enhanceApi.endpoints.enhanceCharacters.matchPending, (state) => {
      state.enhanceErrorMessage = undefined;
    });

    builder.addMatcher(enhanceApi.endpoints.enhanceCharacters.matchFulfilled, (state, action) => {
      state.newCharacter = action.payload.data;
    });

    builder.addMatcher(enhanceApi.endpoints.enhanceCharacters.matchRejected, (state, action) => {
      state.enhanceErrorMessage = action.error.message;
    });

    //get Character list
    builder.addMatcher(
      characterApi.endpoints.getCharacterEnhance.matchFulfilled,
      (state, action) => {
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
  },
});

export const characterEnhanceActions = characterEnhanceSlice.actions;
export default characterEnhanceSlice.reducer;
