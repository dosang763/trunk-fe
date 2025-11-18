"use client";

import AppLoading from "@/components/common/AppLoading";
import { KEY_STORAGE } from "@/constants/const";
import useAccessibility from "@/hooks/useAccessibility";
import useAuth from "@/hooks/useAuth";
import { useListenCancelRefundPayment } from "@/hooks/useListenCancelRefundPayment";
import {
  IResponsePayment,
  useListenPaymentCompleted,
} from "@/hooks/useListenPaymentCompleted";
import useModal from "@/hooks/useModal";
import { useModalQueue } from "@/hooks/useModalQueue";
import { injectStore } from "@/services/AxiosSetup";
import { setCookieToClient } from "@/stores/actions";
import { useParams, usePathname } from "next/navigation";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { ToastContainer } from "react-toastify";
import AppCheckLoginBySNS from "./AppCheckLoginBySNS";
import AppCookieSettings from "./AppCookieSettings";
import AppDetectCounty from "./AppDetectCounty";
import AppNotificationIndividual from "./AppNotificationIndividual";
import AppRefHandler from "./AppRefHandler";
import AppSocialLoginErrorSync from "./AppSocialLoginErrorSync";
import AppResetPassword from "./AppResetPassword";
import AppTheme from "./AppTheme";
import AppTrackingAccessPage from "./AppTrackingAccessPage";
import AppWelcomeBackLogin from "./AppWelcomeBackLogin";
import {
  authActions,
  authAsyncActions,
  SAFE_MODE_KEY,
  SAFE_MODE_VALUE,
} from "./auth/authSlice";
import { useAppDispatch, useAppSelector } from "./hook";
import { store } from "./store";
import {
  useListenLogoutDevice,
  ILogoutEvent,
} from "@/hooks/useListenLogoutDevice";
import { modalSliceActions } from "./modal/modalSlice";
import { setSocialLoginError } from "./auth/socialService";
import { MODALS, TModal } from "@/classes/modals";
import useNotifications from "./notifications/useNotifications";
import { useListenNotificationsRefresh } from "@/hooks/useListenNotificationsRefresh";
import {
  INotificationsRefreshUsersPayload,
  useListenNotificationsRefreshUsers,
} from "@/hooks/useListenNotificationsRefreshUsers";
import {
  IQaReplyEvent,
  useListenQaReplyUser,
} from "@/hooks/useListenQaReplyUser";
import {
  questionAnswerActions,
  questionAnswerAsyncActions,
} from "./question-answer/questionAnswerSlice";
import useQuestionAnswer from "./question-answer/useQuestionAnswer";

injectStore(store);
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const params = useParams();
  const lang = params?.locale;
  const modalState = useModal();
  const { getProfile, isAuth, profile } = useAuth();
  const { isLoading, getLanguageSupportList } = useAccessibility();
  const modalQueue = useModalQueue(modalState.queue);
  const [isAppReady, setIsAppReady] = useState(true);
  const authState = useAppSelector((state) => state.auth);
  const { fetchNotificationsNewFlag } = useNotifications();
  const { fetchQuestionAnswerList } = useQuestionAnswer();

  const dispatch = useAppDispatch();
  const pathname = usePathname();

  useEffect(() => {
    setIsAppReady(true);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (
      profile &&
      lang &&
      profile.language.toLocaleLowerCase() !== lang.toLocaleString() &&
      authState.isAuth
    ) {
      dispatch(authAsyncActions.getProfileWithLang(lang));
      setCookieToClient(KEY_STORAGE.LOCALE, lang.toLocaleString());
    }
  }, [profile, lang]);

  useEffect(() => {
    getLanguageSupportList();
  }, [getLanguageSupportList]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        getProfile();
      }
    };

    const handleFocus = () => {
      getProfile();
    };

    getProfile();

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleFocus);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
    };
  }, [getProfile]);

  useListenCancelRefundPayment((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      getLanguageSupportList();
      getProfile();
    }
  });

  useListenLogoutDevice((data: ILogoutEvent) => {
    if (isAuth && profile && data.uuid === profile?.currentSession?.uuid) {
      localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
      getProfile();
      window.location.href = "/?forceReload=1";
    }
  });

  useListenPaymentCompleted((data: IResponsePayment) => {
    if (Number(data.userId) === Number(profile?.id)) {
      getLanguageSupportList();
      getProfile();
    }
  });

  // Listen socket: notificationsRefresh => no payload
  useListenNotificationsRefresh(() => {
    if (isAuth) {
      fetchNotificationsNewFlag();
    }
  });

  // Listen socket: notificationsRefreshUsers => { userIds: number[] }
  useListenNotificationsRefreshUsers(
    (payload: INotificationsRefreshUsersPayload) => {
      const myId = Number(profile?.id);
      if (isAuth && myId && Array.isArray(payload.userIds)) {
        if (payload.userIds.includes(myId)) {
          fetchNotificationsNewFlag();
        }
      }
    }
  );

  // Listen socket: qaReplyUser => { userId, ticketId, responseId }
  useListenQaReplyUser((data: IQaReplyEvent) => {
    if (isAuth && Number(data.userId) === Number(profile?.id)) {
      // Mark has local new for immediate badge update, then optionally refresh list
      dispatch(questionAnswerActions.setHasLocalNew(true));
      dispatch(questionAnswerAsyncActions.getQuestionAnswerList({}));
    }
  });

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const error = searchParams.get("error");
    if (error === "this_account_has_been_deleted") {
      dispatch(setSocialLoginError("this_account_has_been_deleted"));

      const savedModalType = localStorage.getItem("social_login_modal_type");
      const modalType: TModal = MODALS.includes(savedModalType as TModal)
        ? (savedModalType as TModal)
        : "popup/login";

      dispatch(
        modalSliceActions.addToQueue({
          type: modalType,
          propsState: {
            onCloseHandler: () => {
              const newUrl = window.location.pathname;
              window.history.replaceState({}, "", newUrl);
            },
          },
        })
      );
      // Clean up saved modal type
      localStorage.removeItem("social_login_modal_type");

      const newUrl = window.location.pathname;
      window.history.replaceState({}, "", newUrl);
    } else if (error === "user_sanction_not_expired") {
      dispatch(setSocialLoginError("user_sanction_not_expired"));

      const savedModalType = localStorage.getItem("social_login_modal_type");
      const modalType: TModal = MODALS.includes(savedModalType as TModal)
        ? (savedModalType as TModal)
        : "popup/login";

      dispatch(
        modalSliceActions.addToQueue({
          type: modalType,
          propsState: {
            onCloseHandler: () => {
              const newUrl = window.location.pathname;
              window.history.replaceState({}, "", newUrl);
            },
          },
        })
      );
      localStorage.removeItem("social_login_modal_type");

      const newUrl = window.location.pathname;
      window.history.replaceState({}, "", newUrl);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchNotificationsNewFlag();
    fetchQuestionAnswerList();
  }, [isAuth]);

  useEffect(() => {
    // Block context menu (right click)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    //Block text selection (optional)
    const handleSelectStart = (e: Event) => {
      e.preventDefault();
      return false;
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("selectstart", handleSelectStart);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("selectstart", handleSelectStart);
    };
  }, []);

  if (!isAppReady) return null;

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3_000}
        hideProgressBar
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        closeButton={false}
        pauseOnHover
        theme="dark"
        className="px-4 lg:px-0"
      />
      <AppTheme />
      {modalQueue}
      {children}
      <AppResetPassword />
      <AppWelcomeBackLogin />
      <AppCookieSettings />
      <AppNotificationIndividual />
      <AppTrackingAccessPage />
      <AppDetectCounty />
      <AppSocialLoginErrorSync />
      <AppCheckLoginBySNS />
      <AppRefHandler />

      {/* <DisableZoom /> */}
      <AppLoading open={isLoading} className="backdrop-brightness-50" />
    </>
  );
};
