const StepEngine = require("../../engine/stepEngine");

function prefixSum(arr) {
  const engine = new StepEngine();
  const a = [...arr];
  const prefix = [];

  if (a.length === 0) {
    return engine.getSteps();
  }

  let runningSum = 0;

  for (let i = 0; i < a.length; i++) {
    engine.current(a, i);

    runningSum += a[i];
    prefix[i] = runningSum;

    engine.prefixUpdate(a, prefix, i, runningSum);
  }

  return engine.getSteps();
}

module.exports = prefixSum;