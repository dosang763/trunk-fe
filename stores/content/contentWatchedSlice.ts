import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface IContentInfo {
  id: number;
  title: string;
  imagePc: string;
}

export interface IContentWatched {
  contentId: number;
  episodeId: number;
  contentInfo?: IContentInfo;
}

export interface IContentWatchedView {
  [key: number]: {
    idsEpisodeRead: number[];
    lastReadEpisode?: IContentWatched;
    nextEpisodeId?: number;
    contentInfo?: IContentInfo;
  };
}

export type TContentWatchedState = {
  contentWatched?: IContentWatched[];
  contentWatchedView: IContentWatchedView;
};

const initialState: TContentWatchedState = {
  contentWatched: [],
  contentWatchedView: {},
};

function updateWatchedItem(state: TContentWatchedState, item: IContentWatched) {
  const { contentId, episodeId, contentInfo } = item;
  const existing = state.contentWatchedView?.[contentId];

  if (!existing) {
    state.contentWatchedView[contentId] = {
      idsEpisodeRead: [episodeId],
      lastReadEpisode: item,
      contentInfo,
    };
  } else {
    if (!existing.idsEpisodeRead.includes(episodeId)) {
      existing.idsEpisodeRead.push(episodeId);
    }
    existing.lastReadEpisode = item;
  }
}

const _setSingleContent: CaseReducer<
  TContentWatchedState,
  PayloadAction<IContentWatched>
> = (state, action) => {
  updateWatchedItem(state, action.payload);
  // const { contentId, episodeId } = action.payload;

  // const existingContent = state.contentWatchedView?.[contentId];

  // if (!existingContent) {
  //   state.contentWatchedView[contentId] = {
  //     idsEpisodeRead: [action.payload.episodeId],
  //     lastReadEpisode: action.payload,
  //     contentInfo: action.payload.contentInfo,
  //   };
  // } else {
  //   const { idsEpisodeRead } = existingContent;
  //   if (!idsEpisodeRead.includes(episodeId)) {
  //     idsEpisodeRead.push(episodeId);
  //   }
  //   existingContent.lastReadEpisode = action.payload;
  // }
};
const _setMultiContent: CaseReducer<
  TContentWatchedState,
  PayloadAction<IContentWatched[]>
> = (state, action) => {
  console.log(action.payload);
  action.payload.forEach((item) => updateWatchedItem(state, item));
};
const _resetContentWatched: CaseReducer<TContentWatchedState> = (state) => {
  state.contentWatched = [];
  state.contentWatchedView = {};
};
// const getDailyCalendar = createAsyncThunk(
//   "content/getDailyCalendar",
//   async (options: IReqDailyCalendar, { rejectWithValue }) => {
//     try {
//       const response = await ContentService.getDailyCalendar(options);
//       return response.data.data;
//     } catch (err) {
//       if (err instanceof AxiosError) {
//         return rejectWithValue(err.response?.data);
//       }
//       return rejectWithValue(err);
//     }
//   }
// );

const contentWatchedSlice = createSlice({
  name: "contentWatchedSlice",
  initialState,
  reducers: {
    setSingleContent: _setSingleContent,
    resetContentWatched: _resetContentWatched,
    setMultiContent: _setMultiContent,
  },
  extraReducers: () => {
    // builder
    //   .addCase(getDailyCalendar.pending, () => {})
    //   .addCase(getDailyCalendar.fulfilled, (state, action) => {
    //     state.dailyCalendar = action.payload;
    //     state.dailyCalendarPreview = action.payload.contents?.[0];
    //   })
    //   .addCase(getDailyCalendar.rejected, () => {});
  },
});

const { reducer, actions } = contentWatchedSlice;

export const contentWatchedActions = actions;
export const contentWatchedAsyncActions = {
  // getDailyCalendar,
};

export default reducer;
