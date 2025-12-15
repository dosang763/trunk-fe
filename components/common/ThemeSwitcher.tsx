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
      const savedSafeMode = localStorage.getItem(SAFE_MODE_KEY);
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
      setIsLoading(true);

      try {
        if (!isAuth) {
          const currentMode = localStorage.getItem(SAFE_MODE_KEY);

          if (currentMode === SAFE_MODE_VALUE.ACTIVE) {
            if (inactiveCount >= 1) {
              setIsAdultVerified(true);
              localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.INACTIVE);
              dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));
              showSafeToast("off");
              return;
            }

            openModal({
              type: "popup/adult-verification",
              propsState: {
                onConfirmHandler: async () => {
                  setIsAdultVerified(true);
                  localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.INACTIVE);
                  dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.INACTIVE));
                  const newInactiveCount = inactiveCount + 1;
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
            localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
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
          localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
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
          if (profile?.countAdultVerified && profile?.countAdultVerified >= 1) {
            setIsAdultVerified(true);
            localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.INACTIVE);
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
                localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.INACTIVE);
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

    const savedActiveCount = localStorage.getItem(ACTIVE_COUNT_KEY);
    const savedInactiveCount = localStorage.getItem(INACTIVE_COUNT_KEY);

    if (savedActiveCount) {
      setActiveCount(parseInt(savedActiveCount, 10));
    }
    if (savedInactiveCount) {
      setInactiveCount(parseInt(savedInactiveCount, 10));
    }

    isInitializedRef.current = true;
  }, []);

  // Update localStorage when isAdultVerified changes (but not during profile sync or manual changes)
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

    if (isAdultVerified === false) {
      localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
      dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.ACTIVE));
    } else {
      localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.INACTIVE);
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
      let profileStatus = profile?.isAdultVerified;

      if (profile?.safeModeAvailable === false && disableSafeMode === true) {
        profileStatus = false;
      }

      if (profileStatus !== isAdultVerified) {
        setIsAdultVerified(profileStatus);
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

  // Handle logout case - sync with localStorage when user logs out
  useEffect(() => {
    if (!isAuth && isInitializedRef.current && !isManualChangeRef.current) {
      const savedSafeMode = localStorage.getItem(SAFE_MODE_KEY);
      const shouldBeAdultVerified = savedSafeMode === SAFE_MODE_VALUE.INACTIVE;

      if (shouldBeAdultVerified !== isAdultVerified) {
        setIsAdultVerified(shouldBeAdultVerified);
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
      localStorage.setItem(SAFE_MODE_KEY, SAFE_MODE_VALUE.ACTIVE);
      dispatch(authActions.setSafeMode(SAFE_MODE_VALUE.ACTIVE));
    }
  }, [isAuth, disableSafeMode, isAdultVerified, dispatch]);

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
