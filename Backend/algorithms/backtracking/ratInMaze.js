const StepEngine = require("../../engine/stepEngine");

function ratInMaze(matrix) {
  const engine = new StepEngine();
  const maze = matrix.map((row) => [...row]);
  const n = maze.length;
  const path = [];
  const solutions = [];
  const visited = Array.from({ length: n }, () => Array(n).fill(false));

  const directions = [
    [1, 0, "D"],
    [0, -1, "L"],
    [0, 1, "R"],
    [-1, 0, "U"],
  ];

  function backtrack(r, c) {
    if (r < 0 || c < 0 || r >= n || c >= n || maze[r][c] === 0 || visited[r][c]) {
      return;
    }

    engine.btCheck(maze.flat(), r * n + c, [...path], {
      row: r,
      col: c,
      maze: maze.map((row) => [...row]),
    });

    if (r === n - 1 && c === n - 1) {
      solutions.push(path.join(""));
      engine.btSolution(maze.flat(), [...path], [...solutions], {
        row: r,
        col: c,
        maze: maze.map((row) => [...row]),
      });
      return;
    }

    visited[r][c] = true;

    for (const [dr, dc, move] of directions) {
      path.push(move);

      engine.btChoose(maze.flat(), r * n + c, move, [...path], {
        row: r,
        col: c,
        maze: maze.map((row) => [...row]),
      });

      backtrack(r + dr, c + dc);

      path.pop();

      engine.btBacktrack(maze.flat(), r * n + c, move, [...path], {
        row: r,
        col: c,
        maze: maze.map((row) => [...row]),
      });
    }

    visited[r][c] = false;
  }

  if (maze[0][0] === 1) {
    backtrack(0, 0);
  }

  engine.btDone(maze.flat(), [...solutions], {
    maze: maze.map((row) => [...row]),
  });

  return engine.getSteps();
}

module.exports = ratInMaze;