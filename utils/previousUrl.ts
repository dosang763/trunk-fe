// Utility functions for handling previous URL storage and retrieval
export const PREVIOUS_URL_KEY = "previous_url_before_restrict";

/**
 * Save the current URL as the previous URL before redirecting to restrict page
 */
export const savePreviousUrl = (): void => {
  if (typeof window !== "undefined") {
    const currentUrl = window.location.pathname + window.location.search;
    // Only save if not already on restrict page
    if (!currentUrl.includes("/restrict")) {
      localStorage.setItem(PREVIOUS_URL_KEY, currentUrl);
    }
  }
};

/**
 * Get the previously saved URL
 */
export const getPreviousUrl = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(PREVIOUS_URL_KEY);
  }
  return null;
};

/**
 * Clear the saved previous URL
 */
export const clearPreviousUrl = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(PREVIOUS_URL_KEY);
  }
};

/**
 * Get the URL to redirect to after login
 * Returns the previous URL if available, otherwise returns home page
 */
export const getRedirectUrlAfterLogin = (): string => {
  const previousUrl = getPreviousUrl();
  if (previousUrl && !previousUrl.includes("/restrict")) {
    return previousUrl;
  }
  return "/";
};
