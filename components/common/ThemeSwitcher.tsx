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
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";

// Constants for localStorage keys
const INACTIVE_COUNT_KEY = "inactiveCount";
const NAVIGATION_DELAY_MS = 10;
const MANUAL_CHANGE_RESET_DELAY_MS = 300; // Increased to prevent race conditions

// Helper functions
const getInitialAdultVerifiedState = (): boolean => {
  if (typeof window === "undefined") return false;
  const savedSafeMode = localStorage.getItem(SAFE_MODE_KEY);
  return savedSafeMode === SAFE_MODE_VALUE.INACTIVE;
};

const updateSafeModeState = (
  isAdultVerified: boolean,
  dispatch: ReturnType<typeof useAppDispatch>
) => {
  const safeMode = isAdultVerified
    ? SAFE_MODE_VALUE.INACTIVE
    : SAFE_MODE_VALUE.ACTIVE;
  localStorage.setItem(SAFE_MODE_KEY, safeMode);
  dispatch(authActions.setSafeMode(safeMode));
};

const incrementInactiveCount = (
  currentCount: number,
  setInactiveCount: React.Dispatch<React.SetStateAction<number>>
): number => {
  const newCount = currentCount + 1;
  setInactiveCount(newCount);
  localStorage.setItem(INACTIVE_COUNT_KEY, newCount.toString());
  return newCount;
};

const shouldNavigateAwayFromEpisode = (pathname: string | null): boolean => {
  return pathname?.includes("/episode") ?? false;
};

export const ThemeSwitcher = ({
  className,
}: React.BaseHTMLAttributes<HTMLDivElement>): React.ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  const { openModal, shift } = useModal();
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const { isAuth } = useAuth();
  const { profile, onHandleSubmit } = useManageAccount();
  const { disableSafeMode } = useAppSelector((state) => state.country);

  const [isAdultVerified, setIsAdultVerified] = useState(
    getInitialAdultVerifiedState
  );
  const [inactiveCount, setInactiveCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const isProcessingRef = useRef(false);
  const isInitializedRef = useRef(false);
  const isManualChangeRef = useRef(false);
  const isProfileSyncingRef = useRef(false);

  // Initialize counters from localStorage on mount
  useEffect(() => {
    if (isInitializedRef.current) return;

    const savedInactiveCount = localStorage.getItem(INACTIVE_COUNT_KEY);
    if (savedInactiveCount) {
      setInactiveCount(parseInt(savedInactiveCount, 10));
    }

    isInitializedRef.current = true;
  }, []);

  // Handle guest user mode changes
  const handleGuestModeChange = useCallback(
    async (checked: boolean, currentMode: string) => {
      // Verify we're actually changing to the desired state
      const currentIsAdultVerified = currentMode === SAFE_MODE_VALUE.INACTIVE;
      if (currentIsAdultVerified === checked) {
        // Already in the desired state, no change needed
        return;
      }

      if (checked) {
        // Active -> Inactive (turning on adult mode)
        if (inactiveCount >= 1) {
          setIsAdultVerified(true);
          updateSafeModeState(true, dispatch);
          return;
        }

        // First time switching to inactive - show verification modal
        openModal({
          type: "popup/adult-verification",
          propsState: {
            onConfirmHandler: async () => {
              setIsAdultVerified(true);
              updateSafeModeState(true, dispatch);
              incrementInactiveCount(inactiveCount, setInactiveCount);
              shift();
            },
          },
        });
      } else {
        // Inactive -> Active (turning off adult mode)
        if (inactiveCount >= 1) {
          setIsAdultVerified(false);
          updateSafeModeState(false, dispatch);
          await new Promise((resolve) =>
            setTimeout(resolve, NAVIGATION_DELAY_MS)
          );

          if (shouldNavigateAwayFromEpisode(pathname)) {
            router.push("/");
          }
        }
      }
    },
    [inactiveCount, openModal, shift, dispatch, pathname, router]
  );

  // Handle logged-in user turning off adult mode
  const handleLoggedInTurnOff = useCallback(async () => {
    setIsAdultVerified(false);
    updateSafeModeState(false, dispatch);
    incrementInactiveCount(inactiveCount, setInactiveCount);

    try {
      await onHandleSubmit({
        isAdultVerified: false,
        isMatureContent: false,
      });

      await new Promise((resolve) => setTimeout(resolve, NAVIGATION_DELAY_MS));

      if (shouldNavigateAwayFromEpisode(pathname)) {
        router.push("/");
      }
    } catch (error) {
      console.error("Failed to update adult verification status:", error);
      setIsAdultVerified(true);
    }
  }, [inactiveCount, onHandleSubmit, pathname, router, dispatch]);

  // Handle logged-in user turning on adult mode (already verified)
  const handleLoggedInTurnOnVerified = useCallback(async () => {
    setIsAdultVerified(true);
    updateSafeModeState(true, dispatch);

    try {
      await onHandleSubmit({
        isAdultVerified: true,
        isMatureContent: true,
      });
    } catch (error) {
      console.error("Failed to update adult verification status:", error);
      setIsAdultVerified(false);
    }
  }, [onHandleSubmit, dispatch]);

  // Handle logged-in user turning on adult mode (first time)
  const handleLoggedInTurnOnFirstTime = useCallback(() => {
    openModal({
      type: "popup/adult-verification",
      propsState: {
        onConfirmHandler: async () => {
          setIsAdultVerified(true);
          updateSafeModeState(true, dispatch);

          try {
            await onHandleSubmit({
              isAdultVerified: true,
              isMatureContent: true,
            });
          } catch (error) {
            console.error("Failed to update adult verification status:", error);
            setIsAdultVerified(false);
          }
          shift();
        },
      },
    });
  }, [openModal, shift, onHandleSubmit, dispatch]);

  // Main handler for mode changes
  const onHandleChange = useCallback(
    async (checked: boolean) => {
      // Double-check to prevent race conditions
      if (isProcessingRef.current || isLoading) {
        console.warn("ThemeSwitcher: Already processing, ignoring click");
        return;
      }

      // Set flags immediately to prevent concurrent calls
      isProcessingRef.current = true;
      isManualChangeRef.current = true;
      setIsLoading(true);

      try {
        if (!isAuth) {
          const currentMode =
            localStorage.getItem(SAFE_MODE_KEY) || SAFE_MODE_VALUE.ACTIVE;
          await handleGuestModeChange(checked, currentMode);
          return;
        }

        // Logged-in user logic
        if (!checked) {
          await handleLoggedInTurnOff();
        } else {
          const hasVerifiedBefore =
            profile?.countAdultVerified && profile.countAdultVerified >= 1;
          if (hasVerifiedBefore) {
            await handleLoggedInTurnOnVerified();
          } else {
            handleLoggedInTurnOnFirstTime();
          }
        }
      } catch (error) {
        console.error("ThemeSwitcher: Error during mode change", error);
      } finally {
        // Reset processing flag immediately
        isProcessingRef.current = false;
        setIsLoading(false);

        // Reset manual change flag after delay to allow profile sync to complete
        setTimeout(() => {
          isManualChangeRef.current = false;
        }, MANUAL_CHANGE_RESET_DELAY_MS);
      }
    },
    [
      isLoading,
      isAuth,
      handleGuestModeChange,
      handleLoggedInTurnOff,
      handleLoggedInTurnOnVerified,
      handleLoggedInTurnOnFirstTime,
      profile?.countAdultVerified,
    ]
  );

  // Sync localStorage when isAdultVerified changes (excluding profile sync and manual changes)
  useEffect(() => {
    if (
      isProfileSyncingRef.current ||
      isManualChangeRef.current ||
      !isInitializedRef.current
    ) {
      if (isProfileSyncingRef.current) {
        isProfileSyncingRef.current = false;
      }
      return;
    }

    updateSafeModeState(isAdultVerified, dispatch);
  }, [isAdultVerified, dispatch]);

  // Sync with profile when logged in
  useEffect(() => {
    if (
      !isAuth ||
      profile?.isAdultVerified === undefined ||
      isManualChangeRef.current ||
      isProcessingRef.current ||
      !isInitializedRef.current
    ) {
      return;
    }

    isProfileSyncingRef.current = true;
    let profileStatus = profile.isAdultVerified;

    if (profile.safeModeAvailable === false && disableSafeMode === true) {
      profileStatus = false;
    }

    if (profileStatus !== isAdultVerified) {
      setIsAdultVerified(profileStatus);
      updateSafeModeState(profileStatus, dispatch);
    } else {
      isProfileSyncingRef.current = false;
    }
  }, [
    isAuth,
    profile?.isAdultVerified,
    profile?.safeModeAvailable,
    disableSafeMode,
    isAdultVerified,
    dispatch,
  ]);

  // Sync with localStorage when user logs out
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
      updateSafeModeState(false, dispatch);
    }
  }, [isAuth, disableSafeMode, isAdultVerified, dispatch]);

  // Handle button click
  const handleChange = useCallback(() => {
    // Prevent clicks if already processing
    if (isProcessingRef.current || isLoading) {
      console.warn("ThemeSwitcher: Click ignored - already processing");
      return;
    }

    // Guest user: redirect to restrict if disableSafeMode is true
    if (!isAuth) {
      if (disableSafeMode === true) {
        router.push("/restrict");
        return;
      }
      const newValue = !isAdultVerified;
      onHandleChange(newValue);
      return;
    }

    // Logged-in user: redirect to restrict if safe mode is not available
    if (disableSafeMode === true && profile?.safeModeAvailable === false) {
      router.push("/restrict");
      return;
    }

    const newValue = !isAdultVerified;
    onHandleChange(newValue);
  }, [
    isLoading,
    isAuth,
    disableSafeMode,
    profile?.safeModeAvailable,
    isAdultVerified,
    onHandleChange,
    router,
  ]);

  const isProcessing = isProcessingRef.current || isLoading;
  const isSafeModeActive = isAdultVerified === false;

  return (
    <button
      className={classNames(
        "flex justify-center items-center px-[9px] py-[8px] rounded-lg border transition-all duration-200 text-[12px] leading-[18px] bg-primary2 cursor-pointer min-w-[110px] text-center h-[36px]",
        isSafeModeActive
          ? "border-text-safe text-text-safe"
          : "border-[#EBEBF5]/60 text-white/85",
        isProcessing && "cursor-not-allowed",
        className
      )}
      onClick={handleChange}
      disabled={isProcessing}
    >
      {isSafeModeActive && <IconCheckAdult />}
      <span className="font-medium">{t("theme-switcher.family-safe")}</span>
    </button>
  );
};
