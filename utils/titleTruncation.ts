/**
 * Utility function to create inline styles for title truncation
 * Limits text to 2 lines with ellipsis
 */
export const getTitleTruncationStyles = () => ({
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical' as const,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  lineHeight: '1.3',
  maxHeight: 'calc(1.3em * 2)'
});

/**
 * CSS class name for title truncation
 * Can be used with Tailwind CSS if line-clamp utilities are available
 */
export const TITLE_TRUNCATION_CLASS = 'line-clamp-2';

/**
 * Custom CSS class for title truncation (defined in globals.css)
 */
export const TITLE_TRUNCATION_CUSTOM_CLASS = 'title-truncate-2';
