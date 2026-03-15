export const extractIdFromNumberPattern = (value: string): string | null => {
  const pattern = /\b([A-Za-z]+-\d+)(?:-\d+)*\b/;
  const result = value?.match(pattern);

  return result ? result[1] : null;
};
