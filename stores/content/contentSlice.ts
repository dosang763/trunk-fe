import {
  CaseReducer,
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { DAYS } from "@/constants/const";
import {
  IContentContent,
  IReqContentClassification,
  IReqDailyCalendar,
  IDataContent,
  IContentData,
  IReqRecentlyWatched,
  IRecentlyWatched,
  IReqDeleteRecentlyReads,
  IReqComicPopular,
  IReqComicForYou,
  IReqComicRecent,
  IComicPopularData,
  IComicForYouData,
  IComicRecentData,
  IReqContentList,
  IDataContentList,
} from "@/services/content/ContentService.type";
import { ContentService } from "@/services/content/ContentService";
import { EDAYS, SETTING_KEY, SORT_BY, STATUS } from "@/constants/enum";
import { IGenreContent } from "@/services/content/types/GenreList.type";
import {
  IEpisode,
  IReqEpisodeDetail,
} from "@/services/content/types/Episode.type";
import {
  EpisodeInfo,
  IContentDetail,
  IReqContentDetail,
} from "@/services/content/types/ContentDetail.type";

export type TAuthState = {
  dailyCalendar?: IContentData;
  dailyCalendarPreview?: IDataContent;
  dayFilter: EDAYS | string;

  // Store contentClassification by settingKey and genreId combination (e.g., "POPULAR", "POPULAR-1", "NEW")
  contentClassification?: Record<string, IDataContent[]>;
  contentCompletedPreview: IContentContent[];
  comicPopular?: IComicPopularData;
  comicForYou?: IComicForYouData;
  comicRecent?: IComicRecentData;

  contentGenreList: IGenreContent[];

  episodeDetail?: IEpisode;
  episodeDetailFilter?: string;
  episodeRecentlyRead?: IEpisode;

  sortBy: SORT_BY;
  contentDetail?: IContentDetail;
  contentRecentlyReads: IRecentlyWatched[];
  episodes: (EpisodeInfo & { isRead?: boolean })[];
  popularSameGenre: IContentContent[];
  isLoadingPopularSameGenre: boolean;
};

const initialState: TAuthState = {
  dailyCalendar: undefined,
  dailyCalendarPreview: undefined,
  dayFilter: DAYS[new Date().getDay()],
  contentClassification: {},
  contentCompletedPreview: [],
  contentGenreList: [],
  episodeRecentlyRead: undefined,
  contentRecentlyReads: [],
  sortBy: SORT_BY.LATEST,
  episodes: [],
  popularSameGenre: [],
  isLoadingPopularSameGenre: false,
};

const _setDay: CaseReducer<TAuthState, PayloadAction<string | undefined>> = (
  state,
  action
) => {
  state.dayFilter = action.payload || state.dayFilter;
};
const _setSortBy: CaseReducer<TAuthState, PayloadAction<SORT_BY>> = (
  state,
  action
) => {
  state.sortBy = action.payload;
};
const _setIsReadEpisode: CaseReducer<TAuthState, PayloadAction<number>> = (
  state,
  action
) => {
  const episode = state.episodes.find((i) => i.id === action.payload);
  if (episode) {
    episode.isRead = true;
  }
};
const _resetEpisodeDetail: CaseReducer<TAuthState> = (state) => {
  state.episodeDetail = undefined;
};
const _resetContentDetail: CaseReducer<TAuthState> = (state) => {
  state.contentDetail = undefined;
};
const _resetEpisodeList: CaseReducer<TAuthState> = (state) => {
  state.episodes = [];
};
// Reset contentClassification for a specific key
const _resetcontentClassification: CaseReducer<
  TAuthState,
  PayloadAction<string | undefined>
> = (state, action) => {
  if (action.payload) {
    // Delete only the specific key
    if (state.contentClassification) {
      delete state.contentClassification[action.payload];
    }
  } else {
    // Delete all if no key is provided
    state.contentClassification = {};
  }
};
const _resetPopularSameGenre: CaseReducer<TAuthState> = (state) => {
  state.popularSameGenre = [];
  state.isLoadingPopularSameGenre = false;
};
const getDailyCalendar = createAsyncThunk(
  "content/getDailyCalendar",
  async (options: IReqDailyCalendar, { rejectWithValue }) => {
    try {
      const response = await ContentService.getDailyCalendar(options);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
// Helper function to generate contentClassification key
// Combines settingKey and genreId to create a unique key
const getContentClassificationKey = (
  settingKey?: string,
  genreId?: number
): string => {
  if (!settingKey) return "ALL";
  return genreId !== undefined ? `${settingKey}-${genreId}` : settingKey;
};

const getContentClassification = createAsyncThunk(
  "content/getContentClassification",
  async (options: IReqContentClassification, { rejectWithValue }) => {
    try {
      const response = await ContentService.getContentClassification(options);
      return {
        data: response.data.data,
        key: getContentClassificationKey(options.settingKey, options.genreId),
      };
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const getComicPopular = createAsyncThunk(
  "content/getComicPopular",
  async (options: IReqComicPopular, { rejectWithValue }) => {
    try {
      const response = await ContentService.getComicPopular(options);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const getComicRecent = createAsyncThunk(
  "content/getComicRecent",
  async (options: IReqComicRecent, { rejectWithValue }) => {
    try {
      const response = await ContentService.getComicRecent(options);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const getComicForYou = createAsyncThunk(
  "content/getComicForYou",
  async (options: IReqComicForYou, { rejectWithValue }) => {
    try {
      const response = await ContentService.getComicForYou(options);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const getCompletedContent = createAsyncThunk(
  "content/getCompletedContent",
  async (options: IReqContentClassification, { rejectWithValue }) => {
    try {
      const response = await ContentService.getContentClassification(options);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const getContentGenreList = createAsyncThunk(
  "content/getContentGenreList",
  async (isAdultVerified: boolean | undefined, { rejectWithValue }) => {
    try {
      const response = await ContentService.getContentGenreList({
        params: {
          type: isAdultVerified ? "display_adult" : "display",
        },
      });
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const getEpisodeDetail = createAsyncThunk(
  "content/getEpisodeDetail",
  async (options: IReqEpisodeDetail, { rejectWithValue }) => {
    try {
      const response = await ContentService.getEpisodeDetail(options);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const getContentDetail = createAsyncThunk(
  "content/getContentDetail",
  async (options: IReqContentDetail, { rejectWithValue }) => {
    try {
      const response = await ContentService.getContentDetail(options);
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const getRecentlyReads = createAsyncThunk(
  "content/getRecentlyReads",
  async (options: IReqRecentlyWatched | undefined, { rejectWithValue }) => {
    try {
      const response = await ContentService.getRecentlyWatched(options);
      return response?.data?.data?.userContents || [];
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const deleteRecentlyReads = createAsyncThunk(
  "content/deleteRecentlyReads",
  async (options: IReqDeleteRecentlyReads, { rejectWithValue }) => {
    try {
      await ContentService.deleteRecentlyReads(options);
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const getPopularSameGenre = createAsyncThunk(
  "content/getPopularSameGenre",
  async (
    options: { genreId: number; currentContentId: number },
    { rejectWithValue }
  ) => {
    try {
      if (!options.genreId) {
        return [];
      }

      const response = await ContentService.getComicPopular({
        page: 1,
        limit: 3,
        genreId: options.genreId,
      });

      if (response.status === 200 && response.data.data.contents.length > 0) {
        return response.data.data.contents
          .filter((content) => content.id !== options.currentContentId)
          .slice(0, 3);
      }

      return [];
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const contentSlice = createSlice({
  name: "contentSlice",
  initialState,
  reducers: {
    setDay: _setDay,
    setSortBy: _setSortBy,
    setIsReadEpisode: _setIsReadEpisode,
    resetEpisodeDetail: _resetEpisodeDetail,
    resetContentDetail: _resetContentDetail,
    resetEpisodeList: _resetEpisodeList,
    resetcontentClassification: _resetcontentClassification,
    resetPopularSameGenre: _resetPopularSameGenre,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getDailyCalendar.pending, () => {})
      .addCase(getDailyCalendar.fulfilled, (state, action) => {
        state.dailyCalendar = action.payload;
        const selectedDayContent = action.payload.contents?.find(
          (item) => item.key === state.dayFilter
        );
        state.dailyCalendarPreview =
          selectedDayContent || action.payload.contents?.[0];
      })
      .addCase(getDailyCalendar.rejected, () => {});
    builder
      .addCase(getContentClassification.pending, () => {})
      .addCase(getContentClassification.fulfilled, (state, action) => {
        if (!state.contentClassification) {
          state.contentClassification = {};
        }
        // Store data only for the specific key (preserve data for other keys)
        state.contentClassification[action.payload.key] =
          action.payload.data.contents;
      })
      .addCase(getContentClassification.rejected, () => {});

    builder
      .addCase(getContentGenreList.pending, () => {})
      .addCase(getContentGenreList.fulfilled, (state, action) => {
        state.contentGenreList = action.payload;
      })
      .addCase(getContentGenreList.rejected, (state) => {
        state.contentGenreList = [];
      });
    builder
      .addCase(getEpisodeDetail.pending, () => {})
      .addCase(getEpisodeDetail.fulfilled, (state, action) => {
        state.episodeDetail = action.payload;
      })
      .addCase(getEpisodeDetail.rejected, (state) => {
        state.contentGenreList = [];
      });
    builder
      .addCase(getContentDetail.pending, () => {})
      .addCase(getContentDetail.fulfilled, (state, action) => {
        state.contentDetail = action.payload;
        state.episodes = action.payload.content.episodes.map((episode) => ({
          ...episode,
          noneUserViewing: episode.noneUserViewing || false,
        }));
      })
      .addCase(getContentDetail.rejected, (state) => {
        state.contentDetail = undefined;
      });
    builder
      .addCase(getRecentlyReads.pending, () => {})
      .addCase(getRecentlyReads.fulfilled, (state, action) => {
        state.contentRecentlyReads = action.payload;
      })
      .addCase(getRecentlyReads.rejected, (state) => {
        state.contentRecentlyReads = [];
      });
    builder
      .addCase(getComicPopular.pending, () => {})
      .addCase(getComicPopular.fulfilled, (state, action) => {
        state.comicPopular = action.payload;
      })
      .addCase(getComicPopular.rejected, (state) => {
        state.comicPopular = undefined;
      });
    builder
      .addCase(getComicForYou.pending, () => {})
      .addCase(getComicForYou.fulfilled, (state, action) => {
        state.comicForYou = action.payload;
      })
      .addCase(getComicForYou.rejected, (state) => {
        state.comicForYou = undefined;
      });
    builder
      .addCase(getComicRecent.pending, () => {})
      .addCase(getComicRecent.fulfilled, (state, action) => {
        state.comicRecent = action.payload;
      })
      .addCase(getComicRecent.rejected, (state) => {
        state.comicRecent = undefined;
      });
    builder
      .addCase(getPopularSameGenre.pending, (state) => {
        state.isLoadingPopularSameGenre = true;
      })
      .addCase(getPopularSameGenre.fulfilled, (state, action) => {
        state.popularSameGenre = action.payload;
        state.isLoadingPopularSameGenre = false;
      })
      .addCase(getPopularSameGenre.rejected, (state) => {
        state.popularSameGenre = [];
        state.isLoadingPopularSameGenre = false;
      });
  },
});

const { reducer, actions } = contentSlice;

export const contentActions = actions;
export const contentAsyncActions = {
  getDailyCalendar,
  getContentClassification,
  getContentGenreList,
  getEpisodeDetail,
  getContentDetail,
  getRecentlyReads,
  deleteRecentlyReads,
  getComicPopular,
  getComicForYou,
  getComicRecent,
  getPopularSameGenre,
};

export default reducer;
