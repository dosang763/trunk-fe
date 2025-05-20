import { CaseReducer, PayloadAction, createSlice } from "@reduxjs/toolkit";
import {
  TCategoriesItem,
  TDataSubmitQA,
  TNotificationsItem,
  TQADataReturn,
  TResoureReturn,
} from "../../classes/Resource";
import resourceApi from "../../services/query/endpoints/resource";

export type TCustomerServiceTabSelected =
  | "notifications"
  | "faq"
  | "1_1_q_and_a"
  | "term_of_service"
  | "privacy_policy";

export type TCustomerServiceState = {
  tabSelected: string;
  dataResource: TResoureReturn;
  notification: {
    myActivitiesFilter: TDatePicker;
    idItemDetail: number | null;
    filters: {
      page: number;
      take: number;
      total: number;
    };
    notificationDetail: TNotificationsItem;
    notificationsList: TNotificationsItem[];
  };
  tabActiveFAQ: string;
  categoryList: TCategoriesItem[];
  tabActiveQA: "submit" | "previous";
  dataSubmit: TDataSubmitQA;
  dataQA: TQADataReturn;
};

export type TDatePicker = {
  from: string;
  to: string;
};

export const initialState: TCustomerServiceState = {
  tabSelected: "/help?tab=notifications",
  notification: {
    myActivitiesFilter: {
      from: "",
      to: "",
    },
    idItemDetail: null,
    filters: {
      page: 1,
      take: 10,
      total: 0,
    },
    notificationDetail: {
      id: 0,
      adminId: 0,
      title: "",
      name: "",
      description: "",
      views: "",
      status: "",
      createdAt: "",
      updatedAt: "",
      deletedAt: "",
      publishDate: "",
    },
    notificationsList: [],
  },
  tabActiveFAQ: "",
  tabActiveQA: "submit",
  dataResource: {
    type: "",
    message: "",
    success: true,
    data: [],
  },
  categoryList: [],
  dataSubmit: {
    customerServiceCategoryId: 0,
    description: "",
    title: "",
    files: [],
  },
  dataQA: {
    data: [],
  },
};

const _handleProfileChangeFilter: CaseReducer<
  TCustomerServiceState,
  PayloadAction<{ page: number; take: number }>
> = (state, action) => {
  state.notification.filters = {
    ...state.notification.filters,
    page: action.payload.page,
    take: action.payload.take,
  };
};

const _resetNotificationDetail: CaseReducer<TCustomerServiceState, PayloadAction<null>> = (
  state,
) => {
  state.notification.notificationDetail = initialState.notification.notificationDetail;
};

const _setIdItemDetail: CaseReducer<TCustomerServiceState, PayloadAction<number | null>> = (
  state,
  action,
) => {
  state.notification.idItemDetail = action.payload;
};

const _setDataSubmit: CaseReducer<TCustomerServiceState, PayloadAction<TDataSubmitQA>> = (
  state,
  action,
) => {
  state.dataSubmit = action.payload;
};

const _setActivityFilter: CaseReducer<TCustomerServiceState, PayloadAction<TDatePicker>> = (
  state,
  action,
) => {
  state.notification.myActivitiesFilter = action.payload;
};

const _setActiveTabFAQ: CaseReducer<TCustomerServiceState, PayloadAction<string>> = (
  state,
  action,
) => {
  state.tabActiveFAQ = action.payload;
};

const _setActiveTabQA: CaseReducer<TCustomerServiceState, PayloadAction<"submit" | "previous">> = (
  state,
  action,
) => {
  state.tabActiveQA = action.payload;
};

const _handleSelectTab: CaseReducer<TCustomerServiceState, PayloadAction<string>> = (
  state,
  action,
) => {
  state.tabSelected = action.payload;
};

const _handleResetState: CaseReducer<TCustomerServiceState, PayloadAction<TResoureReturn>> = (
  state,
  action,
) => {
  state.dataResource = action.payload;
};

const customerServiceSlice = createSlice({
  name: "customerServiceSlice",
  initialState,
  reducers: {
    handleSelectTab: _handleSelectTab,
    handleResetState: _handleResetState,
    setActivityFilter: _setActivityFilter,
    handleProfileChangeFilter: _handleProfileChangeFilter,
    setActiveTabFAQ: _setActiveTabFAQ,
    setActiveTabQA: _setActiveTabQA,
    setDataSubmit: _setDataSubmit,
    resetNotificationDetail: _resetNotificationDetail,
    setIdItemDetail: _setIdItemDetail,
  },
  extraReducers: (builder) => {
    builder.addMatcher(resourceApi.endpoints.getResource.matchFulfilled, (state, action) => {
      state.dataResource.data = action.payload.data;
    });
    builder.addMatcher(
      resourceApi.endpoints.getNotificationsList.matchFulfilled,
      (state, action) => {
        state.notification.notificationsList = action.payload.data;
        state.notification.filters.total = action.payload.total;
      },
    );
    builder.addMatcher(resourceApi.endpoints.getDetailIdNoti.matchFulfilled, (state, action) => {
      state.notification.notificationDetail = action.payload.data;
    });
    builder.addMatcher(
      resourceApi.endpoints.getCustomerServiceCategoriesId.matchFulfilled,
      (state, action) => {
        state.categoryList = action.payload.data;
      },
    );
    builder.addMatcher(resourceApi.endpoints.getQA.matchFulfilled, (state, action) => {
      state.dataQA.data = action.payload.data.map((item) => {
        return { ...item, fileArr: item.files };
      });
    });
  },
});

export const customerServiceAction = customerServiceSlice.actions;
export const customerServiceAsyncAction = {};

export default customerServiceSlice.reducer;
