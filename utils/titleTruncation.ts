/**
 * Utility function to create inline styles for title truncation
 * Limits text to N lines with ellipsis (default 2 lines)
 */
export const getTitleTruncationStyles = (lines: number = 2) => ({
  display: "-webkit-box",
  WebkitLineClamp: lines,
  WebkitBoxOrient: "vertical" as const,
  overflow: "hidden",
  textOverflow: "ellipsis",
  wordBreak: "break-all" as const,
  maxHeight: `calc(1.3em * ${lines})`,
});

export const getTitleTruncationStylesMobile = (lines: number = 2) => ({
  display: "-webkit-box",
  WebkitLineClamp: lines,
  WebkitBoxOrient: "vertical" as const,
  overflow: "hidden",
  textOverflow: "ellipsis",
  wordBreak: "break-all" as const,
  // maxHeight: `calc(1.5em * ${lines})`,
});

/**
 * CSS class name for title truncation
 * Can be used with Tailwind CSS if line-clamp utilities are available
 */
export const TITLE_TRUNCATION_CLASS = "line-clamp-2";

/**
 * Custom CSS class for title truncation (defined in globals.css)
 */
export const TITLE_TRUNCATION_CUSTOM_CLASS = "title-truncate-2";
