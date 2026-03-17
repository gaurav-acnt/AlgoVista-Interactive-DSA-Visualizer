const StepEngine = require("../../engine/stepEngine");

function insertionSort(arr) {
  const engine = new StepEngine();
  const a = [...arr];

  if (a.length > 0) {
    engine.markSorted(a, 0);
  }

  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;

    engine.selectKey(a, i);

    while (j >= 0) {
      engine.compare(a, j, j + 1, `Comparing ${a[j]} and key ${key}`);

      if (a[j] > key) {
        a[j + 1] = a[j];
        engine.shift(a, j, j + 1);
        j--;
      } else {
        break;
      }
    }

    a[j + 1] = key;
    engine.insert(a, j + 1, key);

    engine.markSortedRange(
      a,
      Array.from({ length: i + 1 }, (_, idx) => idx)
    );
  }

  return engine.getSteps();
}

module.exports = insertionSort;