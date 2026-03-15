export const padNumber = (value: number | string, length: number = 5) => {
  return value.toString().padStart(length, '0');
};
