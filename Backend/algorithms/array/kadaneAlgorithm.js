const StepEngine = require("../../engine/stepEngine");

function kadaneAlgorithm(arr) {
  const engine = new StepEngine();
  const a = [...arr];

  if (a.length === 0) {
    return engine.getSteps();
  }

  let maxSoFar = a[0];
  let currentSum = a[0];

  let start = 0;
  let end = 0;
  let tempStart = 0;

  engine.currentSum(a, 0, currentSum);
  engine.maxSum(a, 0, 0, maxSoFar);

  for (let i = 1; i < a.length; i++) {
    if (currentSum + a[i] < a[i]) {
      currentSum = a[i];
      tempStart = i;
      engine.resetStart(a, i);
    } else {
      currentSum += a[i];
    }

    engine.currentSum(a, i, currentSum);

    if (currentSum > maxSoFar) {
      maxSoFar = currentSum;
      start = tempStart;
      end = i;
      engine.maxSum(a, start, end, maxSoFar);
    }
  }

  return engine.getSteps();
}

module.exports = kadaneAlgorithm;