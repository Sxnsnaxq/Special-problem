/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-syntax */
export function flattenObject(obj, parentKey = '', result = {}) {
  for (const key in obj) {
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      flattenObject(obj[key], `${parentKey}${key}.`, result);
    } else {
      result[`${parentKey}${key}`] = obj[key];
    }
  }
  return result;
}

export function unFlattenObject(flatObject) {
  const result = {};

  for (const [compositeKey, value] of Object.entries(flatObject)) {
    const keyParts = compositeKey.split('.');
    let currentLevel = result;

    // Iterate over the key parts, except for the last part
    for (let i = 0; i < keyParts.length - 1; i += 1) {
      const part = keyParts[i];

      // Create a new object at this level if it doesn't exist
      if (!currentLevel[part]) currentLevel[part] = {};

      // Move to the next level of the result object
      currentLevel = currentLevel[part];
    }

    // Set the value at the final level
    currentLevel[keyParts[keyParts.length - 1]] = value;
  }

  return result;
}
