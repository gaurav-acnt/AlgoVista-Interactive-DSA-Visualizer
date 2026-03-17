const StepEngine = require("../../engine/stepEngine");

function twoSum(arr, target) {
  const engine = new StepEngine();
  const a = [...arr];
  const map = {};

  for (let i = 0; i < a.length; i++) {
    const value = a[i];
    const complement = target - value;

    engine.lookup(a, i, value, complement);

    if (map[complement] !== undefined) {
      engine.pairFound(a, map[complement], i, target);
      return engine.getSteps();
    }

    map[value] = i;
    engine.hashInsert(a, i, value, map);
  }

  engine.notFound(a, target);
  return engine.getSteps();
}

module.exports = twoSum;