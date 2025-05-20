import { CaseReducer, createSlice, PayloadAction } from "@reduxjs/toolkit";

const ROUTES = [
  "/",
  "/webtoon",
  "/marketplace",
  "/events",
  "/my-characters",
  "/my-profile",
  "/login",
  "/[page]/[nftType]/[id]",
  "/login/",
  "/login2/",
  "/login2",
  "/register",
  "/register/",
  "/token",
  "/mycharacters",
  "/help",
  "/change-password",
  "/change-password/",
  "/link-tree",
  "/link-tree/",
] as const;

export const PREVIOUS_PAGE_KEY = "previous_page";
export const MINTORENHANCE = "isMintOrEnhance";
export const BACK_TO_MY_COLLECTION = "backToMyCollection";

export type TRoute = (typeof ROUTES)[number];

export function isRoute(type: string): type is TRoute {
  return ROUTES.includes(type as TRoute);
}

export type TRouteState = {
  here: TRoute;
  previous?: TRoute;
};

const initialState: TRouteState = {
  here: "/",
};

const _setRoute: CaseReducer<TRouteState, PayloadAction<TRoute>> = (state, action) => {
  state.here = action.payload;
};

const routeSlice = createSlice({
  name: "route",
  initialState,
  reducers: {
    setRoute: _setRoute,
  },
});

export const routeActions = routeSlice.actions;

export default routeSlice.reducer;
