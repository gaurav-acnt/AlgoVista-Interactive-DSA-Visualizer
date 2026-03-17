const StepEngine = require("../../engine/stepEngine");

function binarySearch(arr, target) {
  const engine = new StepEngine();
  const a = [...arr];

  let left = 0;
  let right = a.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    engine.checkMid(a, left, right, mid, target);

    if (a[mid] === target) {
      engine.found(a, mid, target);
      return engine.getSteps();
    }

    if (a[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  engine.notFound(a, target);
  return engine.getSteps();
}

module.exports = binarySearch;