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
