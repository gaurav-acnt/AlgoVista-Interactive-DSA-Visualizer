const StepEngine = require("../../engine/stepEngine");

function quickSort(arr) {
  const engine = new StepEngine();
  const a = [...arr];

  quickSortHelper(a, 0, a.length - 1, engine);

  if (a.length > 0) {
    engine.markSortedRange(
      a,
      Array.from({ length: a.length }, (_, i) => i)
    );
  }

  return engine.getSteps();
}

function quickSortHelper(arr, low, high, engine) {
  if (low < high) {
    const pi = partition(arr, low, high, engine);

    engine.markSorted(arr, pi);

    quickSortHelper(arr, low, pi - 1, engine);
    quickSortHelper(arr, pi + 1, high, engine);
  } else if (low === high) {
    engine.markSorted(arr, low);
  }
}

function partition(arr, low, high, engine) {
  const pivot = arr[high];
  engine.pivot(arr, high);

  let i = low - 1;

  for (let j = low; j < high; j++) {
    engine.compare(arr, j, high, `Comparing ${arr[j]} with pivot ${pivot}`);

    if (arr[j] < pivot) {
      i++;

      if (i !== j) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        engine.swap(arr, i, j);
      }
    }
  }

  if (i + 1 !== high) {
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    engine.swap(arr, i + 1, high);
  }

  return i + 1;
}

module.exports = quickSort;