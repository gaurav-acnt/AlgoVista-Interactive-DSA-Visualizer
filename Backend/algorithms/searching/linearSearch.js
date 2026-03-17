const StepEngine = require("../../engine/stepEngine");

function linearSearch(arr, target) {
  const engine = new StepEngine();
  const a = [...arr];

  for (let i = 0; i < a.length; i++) {
    engine.check(a, i, target);

    if (a[i] === target) {
      engine.found(a, i, target);
      return engine.getSteps();
    }
  }

  engine.notFound(a, target);
  return engine.getSteps();
}

module.exports = linearSearch;