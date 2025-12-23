"use client";

import useManageAccount from "@/components/pages/my-account/hooks/useManageAccount";
import useAuth from "@/hooks/useAuth";
import useModal from "@/hooks/useModal";
import IconCheckAdult from "@/public/icons/icon-check-adult.svg";
import {
  authActions,
  SAFE_MODE_KEY,
  SAFE_MODE_VALUE,
} from "@/stores/auth/authSlice";
import { countryAsyncActions } from "@/stores/auth/countrySlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";

// Constants for localStorage keys
const ACTIVE_COUNT_KEY = "activeCount";
const INACTIVE_COUNT_KEY = "inactiveCount";

const getSafeMode = (): string | null => {
  if (typeof window === "undefined") return null;
  const sessionValue = sessionStorage.getItem(SAFE_MODE_KEY);
  if (sessionValue !== null) {
    return sessionValue;
  }
  return localStorage.getItem(SAFE_MODE_KEY);
};

const setSafeModeToBoth = (value: string): void => {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SAFE_MODE_KEY, value);
  localStorage.setItem(SAFE_MODE_KEY, value);
};

const setSafeModeToSession = (value: string): void => {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SAFE_MODE_KEY, value);
  localStorage.setItem(SAFE_MODE_KEY, value);
};

const setSafeModeToLocal = (value: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(SAFE_MODE_KEY, value);
};

export const ThemeSwitcher = ({
  className,
}: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  const { openModal, shift } = useModal();
  const t = useTranslations("common");
  const [isAdultVerified, setIsAdultVerified] = useState(() => {
    // Initialize with profile data if available to prevent flickering
    if (typeof window !== "undefined") {
      const savedSafeMode = getSafeMode();
      if (savedSafeMode !== null) {
        return savedSafeMode === SAFE_MODE_VALUE.INACTIVE;
      }
    }
    return false;
  });
  const [activeCount, setActiveCount] = useState(0);
  const [inactiveCount, setInactiveCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const { isAuth } = useAuth();
  const { profile } = useManageAccount();
  const { onHandleSubmit } = useManageAccount();
  const { disableSafeMode } = useAppSelector((state) => state.country);

  const isProcessingRef = useRef(false);
  const isInitializedRef = useRef(false);
  const isManualChangeRef = useRef(false);
  const [safeToast, setSafeToast] = useState<"on" | "off" | null>(null);
  const [safeToastKey, setSafeToastKey] = useState(0);
  const safeToastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const previousVerifiedRef = useRef<boolean | null>(null);

  const showSafeToast = useCallback((mode: "on" | "off") => {
    setSafeToast(mode);
    setSafeToastKey((prev) => prev + 1);
  }, []);

  const onHandleChange = useCallback(
    async (checked: boolean) => {
      // Prevent multiple clicks while processing
      if (isProcessingRef.current || isLoading) {
        return;
      }

      isProcessingRef.current = true;
      isManualChangeRef.current = true;
      // Check inactiveCount from localStorage to ensure it's up to date

      setIsLoading(true);
      const currentInactiveCount = parseInt(
        localStorage.getItem(INACTIVE_COUNT_KEY) || "0",
        10
      );
      try {
        if (!isAuth) {
          const currentMode = getSafeMode();

          if (currentMode === SAFE_MODE_VALUE.ACTIVE) {
            // Always show modal if inactiveCount is 0 or not set
            if (currentInactiveCount >= 1) {
              setIsAdultVerified(true);
              setSafeModeToBoth(SAFE_MODE_VALUE.INACTIVE);
              dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));
              showSafeToast("off");
              return;
            }

            openModal({
              type: "popup/adult-verification",
              propsState: {
                onConfirmHandler: async () => {
                  setIsAdultVerified(true);
                  setSafeModeToBoth(SAFE_MODE_VALUE.INACTIVE);
                  dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));
                  const newInactiveCount = currentInactiveCount + 1;
                  setInactiveCount(newInactiveCount);
                  localStorage.setItem(
                    INACTIVE_COUNT_KEY,
                    newInactiveCount.toString()
                  );

                  showSafeToast("off");
                  shift();
                },
              },
            });
          } else {
            // inactive -> active (always allowed, no verification needed)
            setIsAdultVerified(false);
            setSafeModeToBoth(SAFE_MODE_VALUE.ACTIVE);
            dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.ACTIVE));
            showSafeToast("on");
            await new Promise((resolve) => setTimeout(resolve, 10));

            if (pathname && pathname.includes("/episode")) {
              router.push("/");
            }
          }
          return;
        }

        // Logic login
        if (!checked) {
          // Turn off adult mode
          setIsAdultVerified(false);
          setSafeModeToBoth(SAFE_MODE_VALUE.ACTIVE);
          showSafeToast("on");

          // inactiveCount
          const newInactiveCount = inactiveCount + 1;
          setInactiveCount(newInactiveCount);
          localStorage.setItem(INACTIVE_COUNT_KEY, newInactiveCount.toString());
          dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.ACTIVE));
          try {
            await onHandleSubmit({
              isAdultVerified: false,
              isMatureContent: false,
            });

            // Ensure localStorage is committed before navigation
            await new Promise((resolve) => setTimeout(resolve, 10));

            if (pathname && pathname.includes("/episode")) {
              router.push("/");
            }
          } catch (error) {
            console.error("Failed to update adult verification status:", error);
            // Reset state on error
            setIsAdultVerified(!checked);
          }
        } else {
          // Turn on adult mode
          if (profile?.countAdultVerified === 0) {
            openModal({
              type: "popup/adult-verification",
              propsState: {
                onConfirmHandler: async () => {
                  setIsAdultVerified(true);
                  setSafeModeToBoth(SAFE_MODE_VALUE.INACTIVE);
                  dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));
                  showSafeToast("off");
                  shift();
                },
              },
            });
            return;
          }

          if (currentInactiveCount >= 1) {
            setIsAdultVerified(true);
            setSafeModeToSession(SAFE_MODE_VALUE.INACTIVE);
            dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));
            showSafeToast("off");
            try {
              await onHandleSubmit({
                isAdultVerified: true,
                isMatureContent: true,
              });
            } catch (error) {
              console.error(
                "Failed to update adult verification status:",
                error
              );
              // Reset state on error
              setIsAdultVerified(!checked);
            }
            return;
          }

          // First time verification - show modal
          openModal({
            type: "popup/adult-verification",
            propsState: {
              onConfirmHandler: async () => {
                setIsAdultVerified(true);
                setSafeModeToBoth(SAFE_MODE_VALUE.INACTIVE);
                dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));
                showSafeToast("off");
                try {
                  await onHandleSubmit({
                    isAdultVerified: true,
                    isMatureContent: true,
                  });
                } catch (error) {
                  console.error(
                    "Failed to update adult verification status:",
                    error
                  );
                  setIsAdultVerified(false);
                }
                shift();
              },
            },
          });
        }
      } finally {
        isProcessingRef.current = false;
        setIsLoading(false);
        // Reset manual change flag after a short delay to allow profile sync to complete
        setTimeout(() => {
          isManualChangeRef.current = false;
        }, 100);
      }
    },
    [
      openModal,
      shift,
      isAuth,
      onHandleSubmit,
      inactiveCount,
      isLoading,
      disableSafeMode,
      profile,
      pathname,
      router,
    ]
  );

  // Initialize counters from localStorage on mount - only run once
  useEffect(() => {
    if (isInitializedRef.current) return;

    if (typeof window !== "undefined") {
      const sessionValue = sessionStorage.getItem(SAFE_MODE_KEY);
      if (sessionValue !== null) {
        localStorage.setItem(SAFE_MODE_KEY, sessionValue);
      } else {
        setSafeModeToBoth(SAFE_MODE_VALUE.ACTIVE);
      }
    }

    const savedActiveCount = localStorage.getItem(ACTIVE_COUNT_KEY);
    const savedInactiveCount = localStorage.getItem(INACTIVE_COUNT_KEY);

    if (savedActiveCount) {
      setActiveCount(parseInt(savedActiveCount, 10));
    }
    if (savedInactiveCount) {
      setInactiveCount(parseInt(savedInactiveCount, 10));
    } else {
      // Ensure inactiveCount is 0 if not in localStorage
      setInactiveCount(0);
    }

    isInitializedRef.current = true;
  }, []);

  // Update state when isAdultVerified changes (but not during profile sync or manual changes)
  const isProfileSyncing = useRef(false);
  useEffect(() => {
    if (
      isProfileSyncing.current ||
      isManualChangeRef.current ||
      !isInitializedRef.current
    ) {
      if (isProfileSyncing.current) {
        isProfileSyncing.current = false;
      }
      return;
    }

    // Only dispatch action, don't set to storage (this is sync, not manual change)
    if (isAdultVerified === false) {
      dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.ACTIVE));
    } else {
      dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));
    }
  }, [isAdultVerified]);

  useEffect(() => {
    if (
      isAuth &&
      profile?.isAdultVerified !== undefined &&
      !isManualChangeRef.current &&
      isInitializedRef.current
    ) {
      isProfileSyncing.current = true;
      // If the browser has just been restarted, prioritize the storage state (which was reset to active in beforeunload).
      const savedSafeMode = getSafeMode();
      if (savedSafeMode === SAFE_MODE_VALUE.ACTIVE) {
        setIsAdultVerified(false);
        // Don't set to sessionStorage here, this is sync from storage
        dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.ACTIVE));
        isProfileSyncing.current = false;
        return;
      }

      let profileStatus = profile?.isAdultVerified;

      if (profile?.safeModeAvailable === false && disableSafeMode === true) {
        profileStatus = false;
      }

      if (profileStatus !== isAdultVerified) {
        setIsAdultVerified(profileStatus);
        // Don't set to sessionStorage here, this is profile sync
        localStorage.setItem(
          SAFE_MODE_KEY,
          profileStatus === false ? "active" : SAFE_MODE_VALUE.INACTIVE
        );
        dispatch(
          authActions.setSafeMode(
            profileStatus === false
              ? SAFE_MODE_VALUE.ACTIVE
              : SAFE_MODE_VALUE.INACTIVE
          )
        );
      } else {
        // Profile is already in sync, reset the flag
        isProfileSyncing.current = false;
      }
    }
  }, [
    isAuth,
    profile?.isAdultVerified,
    disableSafeMode,
    isAdultVerified,
    profile?.safeModeAvailable,
    dispatch,
    pathname,
    router,
  ]);

  // Handle logout case - sync with storage when user logs out
  useEffect(() => {
    if (!isAuth && isInitializedRef.current && !isManualChangeRef.current) {
      const savedSafeMode = getSafeMode();
      const shouldBeAdultVerified = savedSafeMode === SAFE_MODE_VALUE.INACTIVE;
      const savedInactiveCount = localStorage.getItem(INACTIVE_COUNT_KEY);

      if (shouldBeAdultVerified !== isAdultVerified) {
        setIsAdultVerified(shouldBeAdultVerified);
      }

      // Sync inactiveCount with localStorage
      if (savedInactiveCount) {
        setInactiveCount(parseInt(savedInactiveCount, 10));
      } else {
        setInactiveCount(0);
      }
    }
  }, [isAuth, isAdultVerified]);

  // Enforce rule: when not logged in and disableSafeMode is true, isAdultVerified must be false
  useEffect(() => {
    if (
      !isAuth &&
      disableSafeMode === true &&
      isAdultVerified === true &&
      isInitializedRef.current &&
      !isManualChangeRef.current
    ) {
      setIsAdultVerified(false);
      // Only set to localStorage, not sessionStorage (this is enforcement, not manual change)
      setSafeModeToBoth(SAFE_MODE_VALUE.ACTIVE);
      setSafeModeToLocal(SAFE_MODE_VALUE.ACTIVE);
      dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.ACTIVE));
    }
  }, [isAuth, disableSafeMode, isAdultVerified, dispatch]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const hasSession = sessionStorage.getItem("__HAS_SESSION__");

    if (!hasSession) {
      localStorage.removeItem(INACTIVE_COUNT_KEY);
      setInactiveCount(0);

      localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
    }

    sessionStorage.setItem("__HAS_SESSION__", "1");
  }, []);

  const handleChange = () => {
    // Prevent clicks if processing
    if (isProcessingRef.current || isLoading) {
      return;
    }

    // Guest: if disableSafeMode is true -> go to restrict; else allow change
    if (!isAuth) {
      if (disableSafeMode === true) {
        router.push("/restrict");
        return;
      }
      // Allow change when disableSafeMode is false or undefined
      onHandleChange(!isAdultVerified);
      return;
    }

    // Logged-in: handle all combinations explicitly
    if (disableSafeMode === true) {
      // Case: logged-in + disableSafeMode true + safeModeAvailable false -> restrict
      if (profile?.safeModeAvailable === false) {
        router.push("/restrict");
        return;
      }
      // Case: logged-in + disableSafeMode true + safeModeAvailable true -> allow change
      onHandleChange(!isAdultVerified);
      return;
    }

    // disableSafeMode === false or undefined -> allow change regardless of safeModeAvailable
    onHandleChange(!isAdultVerified);
  };

  const isSafeOn = safeToast === "on";

  // Show toast when verification status changes externally (e.g., via Manage Account)
  useEffect(() => {
    if (!isInitializedRef.current) return;

    const previous = previousVerifiedRef.current;
    previousVerifiedRef.current = isAdultVerified;

    // Skip initial render and manual changes handled inside this component
    if (previous === null || isManualChangeRef.current) return;

    showSafeToast(isAdultVerified ? "off" : "on");
  }, [isAdultVerified, showSafeToast]);

  return (
    <div className={classNames("relative inline-block", className)}>
      <button
        type="button"
        className={classNames(
          "flex gap-[4px] justify-center items-center px-[9px] py-[8px] rounded-lg border transition-all duration-200 text-[12px] leading-[18px] bg-primary2 cursor-pointer text-center h-[36px]",
          isAdultVerified === false
            ? " border-text-safe text-text-safe "
            : " border-[#EBEBF5]/60 text-white/85 ",
          (isLoading || isProcessingRef.current) && "cursor-not-allowed"
        )}
        onClick={handleChange}
        disabled={isLoading || isProcessingRef.current}
      >
        <div
          className={classNames(
            "w-[6px] h-[6px] rounded-full ",
            isAdultVerified === false ? "bg-text-safe" : "bg-white"
          )}
        ></div>
        <span
          className={classNames(
            "font-bold ",
            isAdultVerified === false ? " text-text-safe " : "  text-white/85 "
          )}
        >
          {t("theme-switcher.family-safe")}
        </span>
      </button>

      {safeToast && (
        <div
          key={safeToastKey}
          className={classNames(
            "favorite-toast absolute left-1/2 -translate-x-1/2 mt-[6px] px-[16px] pt-[12px] pb-[10px] rounded-[10px] text-center text-[12px] leading-[130%] bg-[#3C3C43] shadow-sm z-20 whitespace-nowrap max-h-[58px]",
            isSafeOn ? "max-w-[202px]" : "max-w-[205px]"
          )}
        >
          <div
            className={classNames(
              "font-semibold",
              isSafeOn ? "text-text-safe" : "text-white"
            )}
          >
            {safeToast === "on"
              ? t("favorite-toast.family-safe-on")
              : t("favorite-toast.family-safe-off")}
          </div>
          <div
            className={classNames(
              "leading-[20px] font-medium",
              isSafeOn ? "text-[#609A63]" : "text-neutral-gray8/60  "
            )}
          >
            {safeToast === "on"
              ? t("favorite-toast.family-safe-on-description")
              : t("favorite-toast.family-safe-off-description")}
          </div>
        </div>
      )}
    </div>
  );
};
