interface IReturnFindMinMax {
  min: number;
  max: number;
}

export const findMinMax = (arr: number[]): IReturnFindMinMax => {
  if (arr.length === 0) {
    return {
      min: 0,
      max: 0,
    };
  }

  let min = arr[0];
  let max = arr[0];

  for (let i = 1; i < arr.length; i += 1) {
    if (arr[i] < min) {
      min = arr[i];
    }

    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return { min, max };
};
