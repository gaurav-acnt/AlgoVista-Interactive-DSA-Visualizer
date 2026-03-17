const StepEngine = require("../../engine/stepEngine");

function mergeSort(arr) {
  const engine = new StepEngine();
  const a = [...arr];

  mergeSortHelper(a, 0, a.length - 1, engine);

  return engine.getSteps();
}

function mergeSortHelper(arr, left, right, engine) {
  if (left >= right) return;

  engine.split(arr, left, right);

  const mid = Math.floor((left + right) / 2);

  mergeSortHelper(arr, left, mid, engine);
  mergeSortHelper(arr, mid + 1, right, engine);

  merge(arr, left, mid, right, engine);
}

function merge(arr, left, mid, right, engine) {
  const temp = [];
  let i = left;
  let j = mid + 1;

  while (i <= mid && j <= right) {
    engine.compare(arr, i, j);

    if (arr[i] <= arr[j]) {
      temp.push(arr[i]);
      i++;
    } else {
      temp.push(arr[j]);
      j++;
    }
  }

  while (i <= mid) {
    temp.push(arr[i]);
    i++;
  }

  while (j <= right) {
    temp.push(arr[j]);
    j++;
  }

  for (let k = 0; k < temp.length; k++) {
    arr[left + k] = temp[k];
    engine.overwrite(arr, left + k, temp[k]);
  }

  engine.merge(arr, left, right);
}

module.exports = mergeSort;