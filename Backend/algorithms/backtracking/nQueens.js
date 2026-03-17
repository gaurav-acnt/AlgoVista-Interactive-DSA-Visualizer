const StepEngine = require("../../engine/stepEngine");

function nQueens(n) {
  const engine = new StepEngine();
  const board = Array.from({ length: n }, () => Array(n).fill("."));
  const solutions = [];

  function isSafe(row, col) {
    for (let i = 0; i < row; i++) {
      if (board[i][col] === "Q") return false;
    }

    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
      if (board[i][j] === "Q") return false;
    }

    for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
      if (board[i][j] === "Q") return false;
    }

    return true;
  }

  function backtrack(row) {
    engine.nQueensState(board, row, null, {
      depth: row,
      solutions: [...solutions],
      message: `Trying to place queen in row ${row}`,
    });

    if (row === n) {
      const solution = board.map((r) => [...r]);
      solutions.push(solution);

      engine.btSolution([], [], [...solutions], {
        board: board.map((r) => [...r]),
        solutions: [...solutions],
        depth: row,
        message: "Found valid N-Queens solution",
      });
      return;
    }

    for (let col = 0; col < n; col++) {
      engine.btCheck([], col, [], {
        board: board.map((r) => [...r]),
        row,
        col,
        depth: row,
        solutions: [...solutions],
        message: `Checking position (${row}, ${col})`,
      });

      if (!isSafe(row, col)) {
        engine.btReject([], col, [], {
          board: board.map((r) => [...r]),
          row,
          col,
          depth: row,
          solutions: [...solutions],
          message: `Cannot place queen at (${row}, ${col})`,
        });
        continue;
      }

      board[row][col] = "Q";

      engine.btChoose([], col, "Q", [], {
        board: board.map((r) => [...r]),
        row,
        col,
        depth: row,
        solutions: [...solutions],
        message: `Placed queen at (${row}, ${col})`,
      });

      backtrack(row + 1);

      board[row][col] = ".";

      engine.btBacktrack([], col, "Q", [], {
        board: board.map((r) => [...r]),
        row,
        col,
        depth: row,
        solutions: [...solutions],
        message: `Removed queen from (${row}, ${col})`,
      });
    }
  }

  backtrack(0);

  engine.btDone([], [...solutions], {
    solutions: [...solutions],
    message: "N-Queens completed",
  });

  return engine.getSteps();
}

module.exports = nQueens;