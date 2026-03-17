const StepEngine = require("../../engine/stepEngine");

function bubbleSort(arr) {
  const engine = new StepEngine();
  const a = [...arr];

  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      engine.compare(a, j, j + 1);

      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        engine.swap(a, j, j + 1);
      }
    }

    engine.markSorted(a, a.length - i - 1);
  }

  return engine.getSteps();
}

module.exports = bubbleSort;