const StepEngine = require("../../engine/stepEngine");

function sudokuSolver(board) {
  const engine = new StepEngine();
  const grid = board.map((row) => [...row]);

  function copyBoard() {
    return grid.map((row) => [...row]);
  }

  function flatBoard() {
    return grid.flat();
  }

  function isValid(row, col, val) {
    for (let i = 0; i < 9; i++) {
      if (grid[row][i] === val) return false;
      if (grid[i][col] === val) return false;
    }

    const startRow = Math.floor(row / 3) * 3;
    const startCol = Math.floor(col / 3) * 3;

    for (let r = startRow; r < startRow + 3; r++) {
      for (let c = startCol; c < startCol + 3; c++) {
        if (grid[r][c] === val) return false;
      }
    }

    return true;
  }

  function solve() {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col] === 0) {
          for (let num = 1; num <= 9; num++) {
            engine.btCheck(flatBoard(), row * 9 + col, [], {
              row,
              col,
              value: num,
              board: copyBoard(),
              message: `Checking ${num} at (${row}, ${col})`,
            });

            engine.sudokuState(copyBoard(), row, col, num, {
              message: `Trying ${num} at (${row}, ${col})`,
            });

            if (isValid(row, col, num)) {
              grid[row][col] = num;

              engine.btChoose(flatBoard(), row * 9 + col, num, [], {
                row,
                col,
                value: num,
                board: copyBoard(),
                message: `Placed ${num} at (${row}, ${col})`,
              });

              engine.sudokuState(copyBoard(), row, col, num, {
                message: `Placed ${num} at (${row}, ${col})`,
              });

              if (solve()) return true;

              grid[row][col] = 0;

              engine.btBacktrack(flatBoard(), row * 9 + col, num, [], {
                row,
                col,
                value: num,
                board: copyBoard(),
                message: `Backtracking from ${num} at (${row}, ${col})`,
              });

              engine.sudokuState(copyBoard(), row, col, 0, {
                message: `Removed ${num} from (${row}, ${col})`,
              });
            } else {
              engine.btReject(flatBoard(), row * 9 + col, [], {
                row,
                col,
                value: num,
                board: copyBoard(),
                message: `${num} cannot be placed at (${row}, ${col})`,
              });
            }
          }
          return false;
        }
      }
    }

    engine.btSolution(flatBoard(), [], [copyBoard()], {
      board: copyBoard(),
      message: "Sudoku solved successfully",
    });

    engine.sudokuState(copyBoard(), null, null, null, {
      message: "Final solved board",
    });

    return true;
  }

  solve();

  engine.btDone(flatBoard(), [copyBoard()], {
    board: copyBoard(),
    message: "Sudoku backtracking complete",
  });

  return engine.getSteps();
}

module.exports = sudokuSolver;