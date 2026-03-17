const StepEngine = require("../../engine/stepEngine");

function generateParentheses(n) {
  const engine = new StepEngine();
  const path = [];
  const solutions = [];

  function backtrack(open, close) {
    engine.btEnter([...path], [...path], { open, close, n });

    if (path.length === 2 * n) {
      solutions.push(path.join(""));
      engine.btSolution([...path], [...path], [...solutions], { open, close, n });
      return;
    }

    if (open < n) {
      path.push("(");
      engine.btChoose([...path], path.length - 1, "(", [...path], {
        open: open + 1,
        close,
        n,
      });
      backtrack(open + 1, close);
      path.pop();
      engine.btBacktrack([...path], path.length, "(", [...path], {
        open,
        close,
        n,
      });
    }

    if (close < open) {
      path.push(")");
      engine.btChoose([...path], path.length - 1, ")", [...path], {
        open,
        close: close + 1,
        n,
      });
      backtrack(open, close + 1);
      path.pop();
      engine.btBacktrack([...path], path.length, ")", [...path], {
        open,
        close,
        n,
      });
    }
  }

  backtrack(0, 0);
  engine.btDone([...path], [...solutions], { n });

  return engine.getSteps();
}

module.exports = generateParentheses;