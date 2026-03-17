const algorithmRegistry = require("../registry/algorithmRegistry");
const { parseQuestion } = require("../utils/parser");

function buildInputForAlgorithm(algorithm, parsed) {
  const {
    array,
    target,
    intervals,
    windowSize,
    graph,
    startNode,
    n,
    coins,
    amount,
    board,
    maze,
  } = parsed;

  switch (algorithm) {
    case "binarySearch":
    case "linearSearch":
    case "jumpSearch":
    case "twoSum":
    case "bstSearch":
    case "bstInsert":
      return { array, target };

    case "slidingWindowMaximum":
      return { array, k: windowSize };

    case "mergeIntervals":
      return { intervals };

    case "bfsTraversal":
    case "dfsTraversal":
    case "dijkstraAlgorithm":
    case "primsAlgorithm":
      return { graph, startNode };

    case "cycleDetectionUndirected":
    case "topologicalSort":
    case "kruskalsAlgorithm":
    case "unionFindAlgorithm":
      return { graph };

    case "fibonacciDP":
    case "climbingStairs":
    case "generateParentheses":
    case "nQueens":
      return { n };

    case "coinChange":
      return { coins, amount };

    case "sudokuSolver":
      return { board };

    case "ratInMaze":
      return { maze };

    case "combinationSum":
      return { array, target };

    case "subsets":
    case "permutations":
      return { array };

    case "levelOrderTraversal":
    case "inorderTraversal":
    case "preorderTraversal":
    case "postorderTraversal":
    case "prefixSum":
    case "bubbleSort":
    case "mergeSort":
    case "quickSort":
    case "selectionSort":
    case "insertionSort":
    case "heapSort":
    case "countingSort":
    case "kadaneAlgorithm":
    default:
      return { array };
  }
}

function validateInput(algorithm, parsed) {
  const {
    array,
    target,
    intervals,
    windowSize,
    graph,
    startNode,
    n,
    coins,
    amount,
    board,
    maze,
  } = parsed;

  switch (algorithm) {
    case "mergeIntervals":
      if (!Array.isArray(intervals) || intervals.length === 0) {
        return "Valid intervals input is required for Merge Intervals";
      }
      return null;

    case "slidingWindowMaximum":
      if (!Array.isArray(array) || array.length === 0) {
        return "Valid input array is required for Sliding Window Maximum";
      }
      if (windowSize === null || windowSize === undefined || windowSize <= 0) {
        return "Valid window size k is required for Sliding Window Maximum";
      }
      if (windowSize > array.length) {
        return "Window size k cannot be greater than array length";
      }
      return null;

    case "binarySearch":
    case "linearSearch":
    case "jumpSearch":
    case "twoSum":
    case "bstSearch":
    case "bstInsert":
    case "combinationSum":
      if (!Array.isArray(array) || array.length === 0) {
        return "Valid input array is required";
      }
      if (target === null || target === undefined) {
        return "Target is required for this algorithm";
      }
      return null;

    case "subsets":
    case "permutations":
      if (!Array.isArray(array) || array.length === 0) {
        return "Valid input array is required";
      }
      return null;

    case "fibonacciDP":
    case "climbingStairs":
    case "generateParentheses":
    case "nQueens":
      if (
        n === null ||
        n === undefined ||
        Number.isNaN(Number(n)) ||
        Number(n) <= 0
      ) {
        return "Valid non-negative integer n is required";
      }
      return null;

    case "coinChange":
      if (!Array.isArray(coins) || coins.length === 0) {
        return "Valid coins array is required";
      }
      if (
        amount === null ||
        amount === undefined ||
        Number.isNaN(Number(amount)) ||
        Number(amount) < 0
      ) {
        return "Valid non-negative amount is required";
      }
      return null;

    case "sudokuSolver":
      if (!Array.isArray(board) || board.length === 0) {
        return "Valid sudoku board is required";
      }
      if (!board.every((row) => Array.isArray(row) && row.length === 9)) {
        return "Sudoku board must be a 9x9 matrix";
      }
      return null;

    case "ratInMaze":
      if (!Array.isArray(maze) || maze.length === 0) {
        return "Valid maze is required";
      }
      if (
        !maze.every((row) => Array.isArray(row) && row.length === maze.length)
      ) {
        return "Maze must be a square matrix";
      }
      return null;

    case "levelOrderTraversal":
    case "inorderTraversal":
    case "preorderTraversal":
    case "postorderTraversal":
    case "prefixSum":
    case "bubbleSort":
    case "mergeSort":
    case "quickSort":
    case "selectionSort":
    case "insertionSort":
    case "heapSort":
    case "countingSort":
    case "kadaneAlgorithm":
      if (!Array.isArray(array) || array.length === 0) {
        return "Valid input array is required";
      }
      return null;

    case "bfsTraversal":
    case "dfsTraversal":
      if (!graph || typeof graph !== "object" || Array.isArray(graph)) {
        return "Valid graph input is required";
      }
      if (startNode === null || startNode === undefined || startNode === "") {
        return "Start node is required for this algorithm";
      }
      return null;

    case "cycleDetectionUndirected":
    case "topologicalSort":
      if (!graph || typeof graph !== "object" || Array.isArray(graph)) {
        return "Valid graph input is required";
      }
      return null;

    case "dijkstraAlgorithm":
    case "primsAlgorithm":
      if (!graph || typeof graph !== "object" || Array.isArray(graph)) {
        return "Valid weighted graph input is required";
      }
      if (startNode === null || startNode === undefined || startNode === "") {
        return "Start node is required for this algorithm";
      }
      return null;

    case "kruskalsAlgorithm":
    case "unionFindAlgorithm":
      if (!graph || typeof graph !== "object" || Array.isArray(graph)) {
        return "Valid weighted graph input is required";
      }
      return null;

    default:
      if (!Array.isArray(array) || array.length === 0) {
        return "Valid input array is required";
      }
      return null;
  }
}

exports.visualizeAlgorithm = (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const { question } = req.body;

    if (!question || typeof question !== "string") {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      });
    }

    const parsed = parseQuestion(question);
    console.log("PARSED:", parsed);

    const { algorithm } = parsed;

    if (!algorithm) {
      return res.status(400).json({
        success: false,
        message: "Could not detect algorithm from question",
        parsed,
      });
    }

    const algo = algorithmRegistry[algorithm];
    console.log("ALGO:", algo);

    if (!algo) {
      return res.status(400).json({
        success: false,
        message: "Algorithm not supported",
      });
    }

    const validationError = validateInput(algorithm, parsed);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
        parsed,
      });
    }

    const inputPayload = buildInputForAlgorithm(algorithm, parsed);
    const steps = algo.run(inputPayload);

    console.log("STEPS:", steps);

    return res.json({
      success: true,
      algorithmId: algorithm,
      algorithm: algo.name,
      category: algo.category,
      structure: algo.type,
      timeComplexity: algo.timeComplexity,
      spaceComplexity: algo.spaceComplexity,
      description: algo.description,
      input: inputPayload,
      steps,
    });
  } catch (error) {
    console.error("VISUALIZE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.visualizeManualAlgorithm = (req, res) => {
  try {
    console.log("MANUAL REQ BODY:", req.body);

    const {
      algorithm,
      array,
      target,
      intervals,
      windowSize,
      k,
      graph,
      startNode,
      n,
      coins,
      amount,
      board,
      maze,
    } = req.body;

    if (!algorithm) {
      return res.status(400).json({
        success: false,
        message: "Algorithm is required",
      });
    }

    const algo = algorithmRegistry[algorithm];

    if (!algo) {
      return res.status(400).json({
        success: false,
        message: "Algorithm not supported",
      });
    }

    const parsedInput = {
      algorithm,
      array,
      target,
      intervals,
      windowSize: windowSize ?? k,
      graph,
      startNode,
      n,
      coins,
      amount,
      board,
      maze,
    };

    const validationError = validateInput(algorithm, parsedInput);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const inputPayload = buildInputForAlgorithm(algorithm, parsedInput);
    const steps = algo.run(inputPayload);

    return res.json({
      success: true,
      algorithmId: algorithm,
      algorithm: algo.name,
      category: algo.category,
      structure: algo.type,
      timeComplexity: algo.timeComplexity,
      spaceComplexity: algo.spaceComplexity,
      description: algo.description,
      input: inputPayload,
      steps,
    });
  } catch (error) {
    console.error("MANUAL VISUALIZE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};