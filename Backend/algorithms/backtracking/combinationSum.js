const StepEngine = require("../../engine/stepEngine");

function combinationSum(arr, target) {
  const engine = new StepEngine();
  const a = [...arr];
  const path = [];
  const solutions = [];

  function backtrack(start, sum) {
    engine.btEnter(a, [...path], {
      start,
      currentSum: sum,
      target,
    });

    if (sum === target) {
      solutions.push([...path]);
      engine.btSolution(a, [...path], [...solutions], {
        currentSum: sum,
        target,
      });
      return;
    }

    if (sum > target) {
      engine.btReject(a, start, [...path], {
        currentSum: sum,
        target,
        reason: "sum exceeded target",
      });
      return;
    }

    for (let i = start; i < a.length; i++) {
      path.push(a[i]);

      engine.btChoose(a, i, a[i], [...path], {
        currentSum: sum + a[i],
        target,
      });

      backtrack(i, sum + a[i]);

      path.pop();

      engine.btBacktrack(a, i, a[i], [...path], {
        currentSum: sum,
        target,
      });
    }
  }

  backtrack(0, 0);
  engine.btDone(a, [...solutions], { target });

  return engine.getSteps();
}

module.exports = combinationSum;