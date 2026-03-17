const StepEngine = require("../../engine/stepEngine");

function selectionSort(arr) {
  const engine = new StepEngine();
  const a = [...arr];

  for (let i = 0; i < a.length; i++) {
    let minIndex = i;
    engine.markMinimum(a, minIndex);

    for (let j = i + 1; j < a.length; j++) {
      engine.compare(a, minIndex, j);

      if (a[j] < a[minIndex]) {
        minIndex = j;
        engine.markMinimum(a, minIndex);
      }
    }

    if (minIndex !== i) {
      [a[i], a[minIndex]] = [a[minIndex], a[i]];
      engine.swap(a, i, minIndex);
    }

    engine.markSorted(a, i);
  }

  return engine.getSteps();
}

module.exports = selectionSort;