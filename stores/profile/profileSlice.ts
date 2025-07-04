import { CaseReducer, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { DAYList } from "@/constants/const";
import {
  IContentContent,
  IReqDailyCalendar,
  IDataContent,
  IContentData,
} from "@/services/content/ContentService.type";
import { ContentService } from "@/services/content/ContentService";
import { EDAYS } from "@/constants/enum";
import { IGenreContent } from "@/services/content/types/GenreList.type";
import { IEpisode } from "@/services/content/types/Episode.type";
import { IContentDetail } from "@/services/content/types/ContentDetail.type";

export type TProfileState = {
  dailyCalendar?: IContentData;
  dailyCalendarPreview?: IDataContent;
  dayFilter: EDAYS | string;

  contentClassification?: IDataContent[];
  contentCompletedPreview: IContentContent[];

  contentGenreList: IGenreContent[];

  episodeDetail?: IEpisode;
  episodeDetailFilter?: string;
  episodeRecentlyRead?: IEpisode;

  contentDetail?: IContentDetail;
};

const initialState: TProfileState = {
  dailyCalendar: undefined,
  dailyCalendarPreview: undefined,
  dayFilter: DAYList[new Date().getDay() - 1].value,
  contentClassification: undefined,
  contentCompletedPreview: [],
  contentGenreList: [],
  episodeRecentlyRead: undefined,
};

const _resetEpisodeDetail: CaseReducer<TProfileState> = (state) => {
  state.episodeDetail = undefined;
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

const profileSlice = createSlice({
  name: "profileSlice",
  initialState,
  reducers: {
    resetEpisodeDetail: _resetEpisodeDetail,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getDailyCalendar.pending, () => {})
      .addCase(getDailyCalendar.fulfilled, (state, action) => {
        state.dailyCalendar = action.payload;
        state.dailyCalendarPreview = action.payload.contents?.[0];
      })
      .addCase(getDailyCalendar.rejected, () => {});
  },
});

const { reducer, actions } = profileSlice;

export const profileActions = actions;
export const profileAsyncActions = {
  getDailyCalendar,
};

export default reducer;
