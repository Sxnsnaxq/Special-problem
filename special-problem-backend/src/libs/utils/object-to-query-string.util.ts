/* eslint-disable no-restricted-syntax */
/* eslint-disable no-prototype-builtins */
export const objectToQueryString = (
  obj: { [key: string]: any },
  parentKey = '',
): string => {
  const queryStringParts: string[] = [];

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const fullKey = parentKey ? `${parentKey}.${key}` : key;
      const value = obj[key];

      if (value !== null && typeof value === 'object') {
        if (Array.isArray(value)) {
          value.forEach((item, index) => {
            const arrayKey = `${fullKey}[${index}]`;
            queryStringParts.push(objectToQueryString({ [arrayKey]: item }));
          });
        } else {
          queryStringParts.push(objectToQueryString(value, fullKey));
        }
      } else {
        queryStringParts.push(
          `${encodeURIComponent(fullKey)}=${encodeURIComponent(value)}`,
        );
      }
    }
  }

  return queryStringParts.join('&');
};
