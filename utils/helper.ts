export const safeTranslate = (
  t: (text: string) => string,
  keyOrText: string
) => {
  try {
    return t(keyOrText);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (_error) {
    return keyOrText;
  }
};
