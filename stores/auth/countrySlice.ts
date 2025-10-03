import {
  CaseReducer,
  createAsyncThunk,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { AuthService } from "./AuthService";
import { IResDetectCountry } from "./AuthService.type";

export type TCountryState = {
  countryName?: string;
  disableSafeMode?: boolean;
  isLoading: boolean;
  error?: string;
};

const initialState: TCountryState = {
  countryName: undefined,
  disableSafeMode: undefined,
  isLoading: false,
  error: undefined,
};

const _setCountry: CaseReducer<
  TCountryState,
  PayloadAction<{ countryName: string; disableSafeMode: boolean }>
> = (state, action) => {
  state.countryName = action.payload.countryName;
  state.disableSafeMode = action.payload.disableSafeMode;
  state.error = undefined;
};

const _setLoading: CaseReducer<TCountryState, PayloadAction<boolean>> = (
  state,
  action
) => {
  state.isLoading = action.payload;
};

const _setError: CaseReducer<
  TCountryState,
  PayloadAction<string | undefined>
> = (state, action) => {
  state.error = action.payload;
};

const _clearCountry: CaseReducer<TCountryState> = (state) => {
  state.countryName = undefined;
  state.disableSafeMode = undefined;
  state.error = undefined;
};

// Async thunk for detecting country
const detectCountry = createAsyncThunk(
  "country/detectCountry",
  async (_, { rejectWithValue }) => {
    try {
      const response = await AuthService.detectCountry();
      return response.data.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return rejectWithValue(
          err.response?.data?.message || "Failed to detect country"
        );
      }
      return rejectWithValue("Failed to detect country");
    }
  }
);

const countrySlice = createSlice({
  name: "countrySlice",
  initialState,
  reducers: {
    setCountry: _setCountry,
    setLoading: _setLoading,
    setError: _setError,
    clearCountry: _clearCountry,
  },
  extraReducers: (builder) => {
    builder
      .addCase(detectCountry.pending, (state) => {
        state.isLoading = true;
        state.error = undefined;
      })
      .addCase(detectCountry.fulfilled, (state, action) => {
        state.isLoading = false;
        state.countryName = action.payload.countryName;
        state.disableSafeMode = action.payload.disableSafeMode;
        state.error = undefined;
      })
      .addCase(detectCountry.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

const { reducer, actions } = countrySlice;

export const countryActions = actions;
export const countryAsyncActions = {
  detectCountry,
};

export default reducer;
