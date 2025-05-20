import { CaseReducer, PayloadAction, createSlice } from "@reduxjs/toolkit";
import { TWebtoonComicsClassification, TWebtoonComicsTabOptions } from "../../classes/Comic";

export type TComicState = {
  classification: TWebtoonComicsClassification;
  tabComics: TWebtoonComicsTabOptions | string;
};

const initialState: TComicState = {
  classification: TWebtoonComicsClassification.DAILY,
  tabComics: TWebtoonComicsTabOptions.HOME,
};

const _changeClassification: CaseReducer<
  TComicState,
  PayloadAction<TWebtoonComicsClassification>
> = (state, action) => {
  state.classification = action.payload;
};

const _changeTabComics: CaseReducer<
  TComicState,
  PayloadAction<TWebtoonComicsTabOptions | string>
> = (state, action) => {
  state.tabComics = action.payload;
};

const comicSlice = createSlice({
  name: "comicSlice",
  initialState,
  reducers: {
    changeClassification: _changeClassification,
    changeTabComics: _changeTabComics,
  },
});

export const comicSliceActions = comicSlice.actions;
export default comicSlice.reducer;
