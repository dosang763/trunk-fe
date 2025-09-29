import { ContentService } from "@/services/content/ContentService";
import {
  IReqRecentlyWatched,
  IReqSaveRecentlyWatched,
} from "@/services/content/ContentService.type";
import { IContent } from "@/services/content/types/Content.type";
import {
  CaseReducer,
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { AxiosError } from "axios";

export interface IContentWatched {
  contentId: number;
  episodeId: number;
  contentInfo?: Partial<IContent>;
  language?: string;
  isAdult?: boolean;
  totalEpisodeCount?: number;
}

export interface IContentWatchedView {
  [key: number]: {
    idsEpisodeRead?: number[];
    lastReadEpisode?: IContentWatched;
    nextEpisodeId?: number;
    contentInfo?: Partial<IContent>;
    lastUpdateTime?: string;
    lastReadTime?: string;
  } | null;
}

export type TContentWatchedState = {
  contentWatched?: IContentWatched[];
  contentWatchedView: IContentWatchedView;
};

const initialState: TContentWatchedState = {
  contentWatched: [],
  contentWatchedView: {},
};

function updateWatchedItem(
  state: TContentWatchedState,
  item: IContentWatched & { lastReadTime?: string }
) {
  const { contentId, episodeId, contentInfo, lastReadTime } = item;
  const existing = state.contentWatchedView?.[contentId];

  if (!existing) {
    state.contentWatchedView[contentId] = {
      idsEpisodeRead: [episodeId],
      lastReadEpisode: item,
      contentInfo,
      lastUpdateTime: new Date().toISOString(),
      lastReadTime: lastReadTime || new Date().toISOString(),
    };
  } else {
    if (
      existing.idsEpisodeRead &&
      !existing.idsEpisodeRead.includes(episodeId)
    ) {
      existing.idsEpisodeRead.push(episodeId);
    }
    existing.lastReadEpisode = item;
    existing.lastUpdateTime = new Date().toISOString();
    if (lastReadTime) {
      existing.lastReadTime = lastReadTime;
    }
  }
}

const _setSingleContent: CaseReducer<
  TContentWatchedState,
  PayloadAction<IContentWatched>
> = (state, action) => {
  const itemWithLastReadTime = {
    ...action.payload,
    lastReadTime: new Date().toISOString(),
  };
  updateWatchedItem(state, itemWithLastReadTime);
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
const _removeContentWatched: CaseReducer<
  TContentWatchedState,
  PayloadAction<number>
> = (state, action) => {
  delete state.contentWatchedView[action.payload];
};

const getRecentlyWatched = createAsyncThunk(
  "content/getRecentlyWatched",
  async (options: IReqRecentlyWatched | undefined, { rejectWithValue }) => {
    try {
      const response = await ContentService.getRecentlyWatched(options);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const saveRecentlyWatched = createAsyncThunk(
  "content/saveRecentlyWatched",
  async (options: IReqSaveRecentlyWatched, { rejectWithValue }) => {
    try {
      await ContentService.saveRecentlyWatched(options);
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const contentWatchedSlice = createSlice({
  name: "contentWatchedSlice",
  initialState,
  reducers: {
    setSingleContent: _setSingleContent,
    resetContentWatched: _resetContentWatched,
    setMultiContent: _setMultiContent,
    removeContentWatched: _removeContentWatched,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getRecentlyWatched.pending, (state) => {
        // state.contentWatchedView = {};
      })
      .addCase(getRecentlyWatched.fulfilled, (state, action) => {
        const data = action.payload.userContents.map((i) => ({
          contentId: i.content.id,
          episodeId: i.episode.id,
          contentInfo: i.content,
          lastReadTime:
            i.updatedAt instanceof Date
              ? i.updatedAt.toISOString()
              : new Date(i.updatedAt).toISOString(),
        }));
        data.forEach((item) => updateWatchedItem(state, item));
      })
      .addCase(getRecentlyWatched.rejected, () => {});
    builder
      .addCase(saveRecentlyWatched.pending, () => {})
      .addCase(saveRecentlyWatched.fulfilled, () => {})
      .addCase(saveRecentlyWatched.rejected, () => {});
  },
});

const { reducer, actions } = contentWatchedSlice;

export const contentWatchedActions = actions;
export const contentWatchedAsyncActions = {
  getRecentlyWatched,
  saveRecentlyWatched,
};

export default reducer;
