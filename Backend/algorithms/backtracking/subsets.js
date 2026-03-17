const StepEngine = require("../../engine/stepEngine");

function subsets(arr) {
  const engine = new StepEngine();
  const a = [...arr];
  const path = [];
  const solutions = [];

  function backtrack(index) {
    engine.btEnter(a, [...path], {
      index,
      path: [...path],
      solutions: [...solutions],
      message: `Entering recursion from index ${index}`,
    });

    engine.subsetState(a, [...path], {
      index,
      path: [...path],
      solutions: [...solutions],
      message: `Current subset [${path.join(", ")}]`,
    });

    solutions.push([...path]);

    engine.btSolution(a, [...path], [...solutions], {
      index,
      path: [...path],
      solutions: [...solutions],
      message: `Added subset [${path.join(", ")}]`,
    });

    for (let i = index; i < a.length; i++) {
      engine.btCheck(a, i, [...path], {
        index: i,
        path: [...path],
        solutions: [...solutions],
        message: `Checking element ${a[i]} at index ${i}`,
      });

      path.push(a[i]);

      engine.btChoose(a, i, a[i], [...path], {
        index: i,
        path: [...path],
        solutions: [...solutions],
        message: `Choose ${a[i]}`,
      });

      backtrack(i + 1);

      path.pop();

      engine.btBacktrack(a, i, a[i], [...path], {
        index: i,
        path: [...path],
        solutions: [...solutions],
        message: `Backtracking by removing ${a[i]}`,
      });
    }
  }

  backtrack(0);

  engine.btDone(a, [...solutions], {
    solutions: [...solutions],
    message: "Subsets generation completed",
  });

  return engine.getSteps();
}

module.exports = subsets;