export const removeSpecialCharacters = (
  text: string,
  specialChar: string = '',
) => {
  const regex = specialChar
    ? new RegExp(`[${specialChar}]`, 'g')
    : /[!@#$%^&*(),.?":{}|<>]/g;
  return text.trim().replace(regex, '');
};
