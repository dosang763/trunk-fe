import {
  CaseReducer,
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import {
  IQuestionAnswer,
  TQuestionAnswerMarkReadParams,
  TQuestionAnswerParams,
} from "./QuestionAnswerService.type";
import { QuestionAnswerService } from "./QuestionAnswerService";
import { QAA_STATUS } from "@/constants/enum";

export type TQuestionAnswerState = {
  qaList: IQuestionAnswer[];
  qaFilter: TQuestionAnswerParams;
  hasLocalNew: boolean;
  hasUnread: boolean;
};

const initialState: TQuestionAnswerState = {
  qaFilter: {},
  qaList: [],
  hasLocalNew: false,
  hasUnread: false,
};

const _setFilter: CaseReducer<
  TQuestionAnswerState,
  PayloadAction<TQuestionAnswerParams>
> = (state, action) => {
  state.qaFilter = action.payload;
};
const getQuestionAnswerList = createAsyncThunk(
  "questionAnswer/getQuestionAnswerList",
  async (params: TQuestionAnswerParams, { rejectWithValue }) => {
    try {
      const response = await QuestionAnswerService.getQuestionAnswerList(
        params
      );
      return response.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);
const markReadQA = createAsyncThunk(
  "questionAnswer/markReadQA",
  async (params: TQuestionAnswerMarkReadParams, { rejectWithValue }) => {
    try {
      const response = await QuestionAnswerService.markReadQA(params);
      return response.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(err.response?.data);
      }
      return rejectWithValue(err);
    }
  }
);

const questionAnswerSlice = createSlice({
  name: "questionAnswerSlice",
  initialState,
  reducers: {
    setFilter: _setFilter,
    setHasLocalNew: (state, action: PayloadAction<boolean>) => {
      state.hasLocalNew = action.payload;
    },
    setHasUnread: (state, action: PayloadAction<boolean>) => {
      state.hasUnread = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getQuestionAnswerList.pending, (state) => {
        // Optionally reset unread markers while loading to avoid stale badges
        state.hasLocalNew = false;
        state.hasUnread = false;
      })
      .addCase(getQuestionAnswerList.fulfilled, (state, action) => {
        const payload = action.payload.data.data as IQuestionAnswer[];
        // Use per-ticket last viewed timestamps so new admin replies become unread again
        let readMap: Record<number, number> = {};
        if (typeof window !== "undefined") {
          try {
            const existed = window.localStorage.getItem("qa_read_map");
            readMap = existed ? JSON.parse(existed) : {};
          } catch {}
        }
        state.qaList = payload.map((item) => {
          const latestReplyAt =
            Array.isArray(item.res) && item.res.length
              ? Math.max(
                  ...item.res.map((r) => new Date(r.createdAt).getTime() || 0)
                )
              : 0;
          const lastViewedAt = readMap[item.id] || 0; // epoch ms
          const computedIsRead =
            item.isRead || (latestReplyAt > 0 && lastViewedAt >= latestReplyAt);
          return {
            ...item,
            isRead: computedIsRead,
          };
        });
        state.hasLocalNew = state.qaList.some(
          (q) => q.status === QAA_STATUS.COMPLETE && !q.isRead
        );
        state.hasUnread = state.hasLocalNew;
      })
      .addCase(getQuestionAnswerList.rejected, (state) => {
        // On failure, clear list and unread state to avoid inconsistent badges
        state.qaList = [];
        state.hasLocalNew = false;
        state.hasUnread = false;
      });
    builder
      .addCase(markReadQA.pending, () => {})
      .addCase(markReadQA.fulfilled, (state, action) => {
        // Optimistically update read state for the item
        const id = (action.meta.arg as TQuestionAnswerMarkReadParams).id;
        const item = state.qaList.find((q) => q.id === id);
        if (item) {
          item.isRead = true;
        }
        // Persist last viewed timestamp per ticket to keep state after reload
        if (typeof window !== "undefined") {
          try {
            const key = "qa_read_map";
            const existed = window.localStorage.getItem(key);
            const map: Record<number, number> = existed
              ? JSON.parse(existed)
              : {};
            const latestReplyAt = (() => {
              const target = state.qaList.find((q) => q.id === id);
              if (target && Array.isArray(target.res) && target.res.length) {
                return Math.max(
                  ...target.res.map((r) => new Date(r.createdAt).getTime() || 0)
                );
              }
              return Date.now();
            })();
            map[id] = latestReplyAt;
            window.localStorage.setItem(key, JSON.stringify(map));
          } catch {}
        }
        // Recalculate unread state to toggle the N badge accordingly
        state.hasLocalNew = state.qaList.some(
          (q) => q.status === QAA_STATUS.COMPLETE && !q.isRead
        );
        state.hasUnread = state.hasLocalNew;
      })
      .addCase(markReadQA.rejected, () => {});
  },
});

const { reducer, actions } = questionAnswerSlice;

export const questionAnswerActions = actions;
export const questionAnswerAsyncActions = {
  getQuestionAnswerList,
  markReadQA,
};

export default reducer;
