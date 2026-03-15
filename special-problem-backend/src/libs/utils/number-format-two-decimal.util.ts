function numberParseFloat(number: string | number): number {
  if (typeof number === 'string') {
    return parseFloat(number);
  }
  return number;
}
export const formatTwoDecimal = (number: string | number) => {
  const num = numberParseFloat(number);
  const result = parseFloat(num.toFixed(2));
  return result;
};
