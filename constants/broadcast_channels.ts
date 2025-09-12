// constants/const.ts

/**
 * Broadcast Channel Names
 */
export const BROADCAST_CHANNELS = {
  PAYMENT: {
    SUCCESS: "payment_success_channel",
    FAILURE: "payment_failure_channel",
    PROCESSING: "payment_processing_channel",
  },
  AUTH: {
    LOGIN: "auth_login_channel",
    LOGOUT: "auth_logout_channel",
    SESSION_EXPIRED: "auth_session_expired_channel",
  },
  USER: {
    PROFILE_UPDATE: "user_profile_update_channel",
    PREFERENCES_CHANGE: "user_preferences_channel",
  },
  APP: {
    THEME_CHANGE: "app_theme_channel",
    LANGUAGE_CHANGE: "app_language_channel",
  },
} as const;

/**
 * Payment Message Types
 */
export const PAYMENT_MESSAGE_TYPES = {
  SUCCESS: "PAYMENT_SUCCESS",
  FAILURE: "PAYMENT_FAILURE",
  PROCESSING: "PAYMENT_PROCESSING",
  CANCELLED: "PAYMENT_CANCELLED",
} as const;

/**
 * Payment Actions
 */
export const PAYMENT_ACTIONS = {
  CLOSE_MODAL: "CLOSE_MODAL",
  UPDATE_PROFILE: "UPDATE_PROFILE",
  SHOW_TOAST: "SHOW_TOAST",
  REDIRECT: "REDIRECT",
} as const;

/**
 * App Routes
 */
export const ROUTES = {
  HOME: "/",
  PAYMENT: {
    SUCCESS: "/payment/success",
    FAILURE: "/payment/failure",
    CANCELLED: "/payment/cancelled",
  },
  SUBSCRIPTION: "/subscription",
  PROFILE: "/profile",
} as const;

/**
 * LocalStorage Keys
 */
export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  USER_DATA: "user_data",
  THEME: "theme",
  LANGUAGE: "language",
} as const;

/**
 * API Endpoints
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    PROFILE: "/auth/profile",
  },
  PAYMENT: {
    CREATE: "/payment/create",
    VERIFY: "/payment/verify",
    SUBSCRIPTION: "/payment/subscription",
  },
  USER: {
    PROFILE: "/user/profile",
    SUBSCRIPTION: "/user/subscription",
  },
} as const;

/**
 * Time Constants (ms)
 */
export const TIMING = {
  POPUP_CHECK_INTERVAL: 1000,
  PAYMENT_REDIRECT_DELAY: 3000,
  TOAST_DURATION: 5000,
  DEBOUNCE_DELAY: 300,
} as const;

// Export type definitions for TypeScript
export type BroadcastChannelName = typeof BROADCAST_CHANNELS;
export type PaymentMessageType =
  (typeof PAYMENT_MESSAGE_TYPES)[keyof typeof PAYMENT_MESSAGE_TYPES];
export type PaymentAction =
  (typeof PAYMENT_ACTIONS)[keyof typeof PAYMENT_ACTIONS];
