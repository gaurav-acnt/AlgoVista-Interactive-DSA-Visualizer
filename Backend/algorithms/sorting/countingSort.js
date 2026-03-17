const StepEngine = require("../../engine/stepEngine");

function countingSort(arr) {
  const engine = new StepEngine();
  const a = [...arr];

  if (a.length === 0) {
    return engine.getSteps();
  }

  const max = Math.max(...a);
  const count = new Array(max + 1).fill(0);
  const output = new Array(a.length).fill(0);

  // Count frequency
  for (let i = 0; i < a.length; i++) {
    engine.count(a, i, a[i]);
    count[a[i]]++;
    engine.countArray(count, a[i]);
  }

  // Prefix sum in count array
  for (let i = 1; i < count.length; i++) {
    count[i] += count[i - 1];
    engine.countArray(count, i);
  }

  // Build output array
  for (let i = a.length - 1; i >= 0; i--) {
    const value = a[i];
    const position = count[value] - 1;

    output[position] = value;
    engine.outputPlace(output, position, value);

    count[value]--;
    engine.countArray(count, value);
  }

  // Copy back to original array
  for (let i = 0; i < output.length; i++) {
    a[i] = output[i];
    engine.overwrite(a, i, output[i]);
    engine.markSorted(a, i);
  }

  return engine.getSteps();
}

module.exports = countingSort;