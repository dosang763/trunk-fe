export function sortedImageUrl(list: string[]) {
  return [...list].sort((a, b) => {
    const getLeadingNumber = (url: string) =>
      parseInt(url.split("/").pop()?.split("_")[0] ?? "0", 10);

    return getLeadingNumber(a) - getLeadingNumber(b);
  });
}
