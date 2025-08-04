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

export type TQuestionAnswerState = {
  qaList: IQuestionAnswer[];
  qaFilter: TQuestionAnswerParams;
};

const initialState: TQuestionAnswerState = {
  qaFilter: {},
  qaList: [],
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
      return response.data.data;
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
  },
  extraReducers: (builder) => {
    builder
      .addCase(getQuestionAnswerList.pending, () => {})
      .addCase(getQuestionAnswerList.fulfilled, (state, action) => {
        state.qaList = action.payload;
      })
      .addCase(getQuestionAnswerList.rejected, () => {});
    builder
      .addCase(markReadQA.fulfilled, () => {})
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
