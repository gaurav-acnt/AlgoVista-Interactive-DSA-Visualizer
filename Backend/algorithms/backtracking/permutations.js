const StepEngine = require("../../engine/stepEngine");

function permutations(arr) {
  const engine = new StepEngine();
  const a = [...arr];
  const path = [];
  const solutions = [];
  const used = new Array(a.length).fill(false);

  function backtrack() {
    engine.btEnter(a, [...path], {
      path: [...path],
      solutions: [...solutions],
      visited: a.filter((_, index) => used[index]),
      used: [...used],
      message: `Entering recursion with path [${path.join(", ")}]`,
    });

    engine.permutationState(a, [...path], [...used], {
      path: [...path],
      solutions: [...solutions],
      visited: a.filter((_, index) => used[index]),
      message: `Current permutation path [${path.join(", ")}]`,
    });

    if (path.length === a.length) {
      solutions.push([...path]);

      engine.btSolution(a, [...path], [...solutions], {
        path: [...path],
        solutions: [...solutions],
        visited: a.filter((_, index) => used[index]),
        message: `Found permutation [${path.join(", ")}]`,
      });
      return;
    }

    for (let i = 0; i < a.length; i++) {
      engine.btCheck(a, i, [...path], {
        path: [...path],
        solutions: [...solutions],
        visited: a.filter((_, index) => used[index]),
        message: `Checking ${a[i]} at index ${i}`,
      });

      if (used[i]) {
        engine.btSkip(a, i, a[i], [...path], {
          path: [...path],
          solutions: [...solutions],
          visited: a.filter((_, index) => used[index]),
          message: `${a[i]} already used, skipping`,
        });
        continue;
      }

      used[i] = true;
      path.push(a[i]);

      engine.btChoose(a, i, a[i], [...path], {
        path: [...path],
        solutions: [...solutions],
        visited: a.filter((_, index) => used[index]),
        message: `Choose ${a[i]}`,
      });

      backtrack();

      path.pop();
      used[i] = false;

      engine.btBacktrack(a, i, a[i], [...path], {
        path: [...path],
        solutions: [...solutions],
        visited: a.filter((_, index) => used[index]),
        message: `Backtracking by removing ${a[i]}`,
      });
    }
  }

  backtrack();

  engine.btDone(a, [...solutions], {
    solutions: [...solutions],
    message: "Permutations generation completed",
  });

  return engine.getSteps();
}

module.exports = permutations;