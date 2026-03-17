const StepEngine = require("../../engine/stepEngine");

function jumpSearch(arr, target) {
  const engine = new StepEngine();
  const a = [...arr];
  const n = a.length;

  if (n === 0) {
    engine.notFound(a, target);
    return engine.getSteps();
  }

  const stepSize = Math.floor(Math.sqrt(n));
  let prev = 0;
  let step = stepSize;

  while (prev < n && a[Math.min(step, n) - 1] < target) {
    engine.jump(a, prev, Math.min(step, n) - 1, target);

    prev = step;
    step += stepSize;

    if (prev >= n) {
      engine.notFound(a, target);
      return engine.getSteps();
    }
  }

  engine.block(a, prev, Math.min(step, n) - 1, target);

  while (prev < Math.min(step, n)) {
    engine.check(a, prev, target);

    if (a[prev] === target) {
      engine.found(a, prev, target);
      return engine.getSteps();
    }

    prev++;
  }

  engine.notFound(a, target);
  return engine.getSteps();
}

module.exports = jumpSearch;