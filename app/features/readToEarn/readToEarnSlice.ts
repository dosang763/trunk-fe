import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TActiveCharacterDetail, TCharacterCollection } from "../../classes/Character";
import { TGiftBox } from "../../classes/GiftBox";
import { TCollectionQuery, TUserEarningProcess, TUserEarningProfile } from "../../classes/User";
import characterApi from "../../services/query/endpoints/character";
import giftBoxApi from "../../services/query/endpoints/giftBox";
import r2eApi from "../../services/query/endpoints/r2e";
import userApi from "../../services/query/endpoints/user";

type InitState = {
  activeCharacterDetail?: TActiveCharacterDetail;
  earningProfile?: TUserEarningProfile;
  characterList: TCharacterCollection[];
  isFetchingCharacterList: boolean | undefined;
  selectedCharacterID?: number;
  userStamina: string;
  indexImg: number;
  query: TCollectionQuery;
  totalPage: undefined | number;
  earningProcess: TUserEarningProcess;

  giftBoxList: TGiftBox[];

  isFetching: {
    isGettingActive: boolean;
    isBeingActive: boolean;
  };
  listNftIdLevelUp: number[];
  intervalIdLevelUp: number;
  currentActivatedIdCharacter?: number;
};
const initialState: InitState = {
  activeCharacterDetail: undefined,
  characterList: [],
  isFetchingCharacterList: undefined,
  earningProfile: undefined,
  selectedCharacterID: undefined,
  userStamina: "",
  indexImg: 0,
  query: {
    page: 1,
    limit: 20,
  },
  totalPage: undefined,
  earningProcess: { maxEarningPerDay: "0", totalEarning: "0", tokenType: "0" },

  giftBoxList: [],
  isFetching: {
    isBeingActive: false,
    isGettingActive: false,
  },
  listNftIdLevelUp: [],
  intervalIdLevelUp: -1,
};

const _increaseIndexImg: CaseReducer<InitState> = (state) => {
  state.indexImg++;
  state.activeCharacterDetail = state.characterList[
    state.indexImg
  ] as unknown as TActiveCharacterDetail;
};
const _decreaseIndexImg: CaseReducer<InitState> = (state) => {
  state.indexImg--;
  state.activeCharacterDetail = state.characterList[
    state.indexImg
  ] as unknown as TActiveCharacterDetail;
};
const _setCurrentIndexImg: CaseReducer<InitState, PayloadAction<number>> = (state, action) => {
  state.indexImg = action.payload;
  state.activeCharacterDetail = state.characterList[
    state.indexImg
  ] as unknown as TActiveCharacterDetail;
};
const _setActiveCharacterDetail: CaseReducer<InitState> = (state) => {
  state.activeCharacterDetail = {
    ...state.characterList[state.indexImg],
  } as unknown as TActiveCharacterDetail;
};
const _selectedCharacterID: CaseReducer<InitState, PayloadAction<number>> = (state, action) => {
  //Toggle when select
  state.selectedCharacterID =
    action.payload !== state.selectedCharacterID ? action.payload : undefined;
};

const _setCharacterID: CaseReducer<InitState, PayloadAction<number>> = (state, action) => {
  //Toggle when select
  state.selectedCharacterID = action.payload;
};

const _increasePage: CaseReducer<InitState> = (state) => {
  state.query.page && state.query.page++;
};

const _resetCharacterList: CaseReducer<InitState> = (state) => {
  state.characterList = [];
  state.activeCharacterDetail = undefined;
  state.query = {
    ...state.query,
    page: 1,
  };
  state.totalPage = undefined;
};

const _setFetchingStatusCharacterList: CaseReducer<InitState, PayloadAction<boolean>> = (
  state,
  action,
) => {
  state.isFetchingCharacterList = action.payload;
};

const _setListNftIdLevelUp: CaseReducer<InitState, PayloadAction<number[]>> = (state, action) => {
  state.listNftIdLevelUp = [...new Set(action.payload)];
};

const _setIntervalIdLevelUp: CaseReducer<InitState, PayloadAction<number>> = (state, action) => {
  state.intervalIdLevelUp = action.payload;
};

const readToEarnSlice = createSlice({
  name: "readToEarn",
  initialState,
  reducers: {
    increaseIndexImg: _increaseIndexImg,
    decreaseIndexImg: _decreaseIndexImg,
    increasePage: _increasePage,
    selectedCharacterID: _selectedCharacterID,
    setCharacterID: _setCharacterID,
    resetCharacterList: _resetCharacterList,
    setFetchingStatusCharacterList: _setFetchingStatusCharacterList,
    setCurrentIndexImg: _setCurrentIndexImg,
    setActiveCharacterDetail: _setActiveCharacterDetail,
    setListNftIdLevelUp: _setListNftIdLevelUp,
    setIntervalIdLevelUp: _setIntervalIdLevelUp,
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      characterApi.endpoints.getActiveCharacterDetail.matchFulfilled,
      (state, action) => {
        if (!action.payload.data) return;
        state.indexImg = 0;
        state.activeCharacterDetail = action.payload.data;
        state.selectedCharacterID = action.payload.data.id;
        state.currentActivatedIdCharacter = action.payload.data.nft?.id;
        const indexCurrentActive = state.characterList.findIndex(
          (ele) => ele.id === action.payload.data.id,
        );
        if (indexCurrentActive === -1) {
          state.characterList.unshift(action.payload.data as unknown as TCharacterCollection);
        } else {
          state.characterList[indexCurrentActive] = action.payload
            .data as unknown as TCharacterCollection;
        }
      },
    );
    builder.addMatcher(userApi.endpoints.getUserStamina.matchFulfilled, (state, action) => {
      state.userStamina = action.payload.data.stamina;
    });
    builder.addMatcher(characterApi.endpoints.getCharacterListReadToEarn.matchPending, (state) => {
      state.isFetchingCharacterList = true;
    });
    builder.addMatcher(
      characterApi.endpoints.getCharacterListReadToEarn.matchFulfilled,
      (state, action) => {
        const arrCharacterList = [
          ...state.characterList.map((ele) => {
            return {
              ...ele,
            };
          }),
          ...action.payload.data,
        ];

        const uniqueArrId = [...new Set(arrCharacterList.map((ele) => ele.id))];
        const listCharacter = uniqueArrId.map((id) =>
          arrCharacterList
            .slice()
            .reverse()
            .find((ele) => ele.id === id),
        ) as TCharacterCollection[];
        state.characterList = [...listCharacter];
        // const arrCharacterList = [
        //     ...state.characterList.map((ele) => {
        //         return {
        //             ...ele,
        //         };
        //     }),
        //     ...action.payload.data.filter((item) => !item.activated),
        // ];
        // state.characterList = [...arrCharacterList];
        state.activeCharacterDetail = [...listCharacter][state.indexImg] as any;
        state.totalPage = action.payload.totalPage;
        state.isFetchingCharacterList = false;
      },
    );
    builder.addMatcher(characterApi.endpoints.getCharacterListReadToEarn.matchRejected, (state) => {
      state.isFetchingCharacterList = false;
    });
    builder.addMatcher(r2eApi.endpoints.getEarningProfile.matchFulfilled, (state, action) => {
      state.earningProfile = action.payload.data;
    });
    builder.addMatcher(userApi.endpoints.getUserEarningProcess.matchFulfilled, (state, action) => {
      state.earningProcess = action.payload.data;
    });

    builder.addMatcher(
      giftBoxApi.endpoints.getGiftBoxListReadToEarn.matchFulfilled,
      (state, action) => {
        state.giftBoxList = action.payload.data;
      },
    );

    builder.addMatcher(characterApi.endpoints.activeCharacter.matchPending, (state) => {
      state.characterList = [];
      // state.activeCharacterDetail = undefined;
      state.query = {
        ...state.query,
        page: 1,
      };
      state.totalPage = undefined;
      state.isFetching.isBeingActive = true;
    });
    builder.addMatcher(characterApi.endpoints.activeCharacter.matchFulfilled, (state) => {
      state.isFetching.isBeingActive = false;
    });
    builder.addMatcher(characterApi.endpoints.activeCharacter.matchRejected, (state) => {
      state.isFetching.isBeingActive = false;
    });
    builder.addMatcher(characterApi.endpoints.getActiveCharacterDetail.matchPending, (state) => {
      // state.characterList = [];
      // state.activeCharacterDetail = undefined;
      // state.query = {
      //     ...state.query,
      //     page: 1,
      // };
      // state.totalPage = undefined;
      state.isFetching.isGettingActive = true;
    });
    builder.addMatcher(characterApi.endpoints.getActiveCharacterDetail.matchFulfilled, (state) => {
      state.isFetching.isGettingActive = false;
    });
    builder.addMatcher(characterApi.endpoints.getActiveCharacterDetail.matchRejected, (state) => {
      state.isFetching.isGettingActive = false;
    });
  },
});

export const readToEarnActions = readToEarnSlice.actions;
export default readToEarnSlice.reducer;
