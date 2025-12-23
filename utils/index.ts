export const isValidIntegerNumber = (value: string) => {
  if (value === "") return true;
  return /^\d+$/.test(value);
};

export function capitalizeFirstLetter(str: string) {
  if (str.length === 0) {
    return "";
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Convert a title to a URL-safe slug (kebab-case)
export function toSlug(input: string, fallback: string = "webtoon") {
  if (!input) return fallback;
  const normalized = input
    .toString()
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, ""); // strip diacritics
  const slug = normalized
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || fallback;
}

// Strip HTML tags and collapse whitespace
export function stripHtml(input: string) {
  // remove tags
  const noTags = input.replace(/<[^>]*>/g, " ");
  // decode basic entities (minimal)
  const decoded = noTags
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
  // collapse whitespace
  return decoded.replace(/\s+/g, " ").trim();
}

// Truncate to a max length, preserving word boundaries and adding ellipsis
export function truncateText(input: string, max = 160) {
  if (input.length <= max) return input;
  const cut = input.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const safe = lastSpace > 80 ? cut.slice(0, lastSpace) : cut;
  return safe.replace(/[\s.,;:!?'"-]+$/g, "") + "...";
}

// Get display episode number/string consistently
export function getEpisodeDisplayNo(
  episode:
    | {
        episodeNumber?: number | null;
        episodeString?: string | null;
        enableEpisodeString?: boolean;
      }
    | null
) {
  if (!episode) return "";
  const { enableEpisodeString, episodeNumber, episodeString } = episode;
  if (!enableEpisodeString) {
    if (episodeNumber !== null && episodeNumber !== undefined) {
      return String(episodeNumber);
    }
    return String(episodeString ?? "");
  }
  return String(episodeString ?? episodeNumber ?? "");
}
