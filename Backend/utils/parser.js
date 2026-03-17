function detectAlgorithm(question) {
  question = question.toLowerCase();

  if (question.includes("bubble sort")) return "bubbleSort";
  if (question.includes("merge sort")) return "mergeSort";
  if (question.includes("quick sort")) return "quickSort";
  if (question.includes("binary search")) return "binarySearch";
  if (question.includes("linear search")) return "linearSearch";
  if (question.includes("selection sort")) return "selectionSort";
  if (question.includes("insertion sort")) return "insertionSort";
  if (question.includes("heap sort")) return "heapSort";
  if (question.includes("counting sort")) return "countingSort";
  if (question.includes("jump search")) return "jumpSearch";

  if (question.includes("kadane")) return "kadaneAlgorithm";
  if (question.includes("maximum subarray")) return "kadaneAlgorithm";
  if (question.includes("max subarray")) return "kadaneAlgorithm";

  if (question.includes("prefix sum")) return "prefixSum";
  if (question.includes("two sum")) return "twoSum";
  if (question.includes("merge intervals")) return "mergeIntervals";
  if (question.includes("sliding window maximum")) return "slidingWindowMaximum";
  if (question.includes("window maximum")) return "slidingWindowMaximum";
  if (question.includes("maximum of subarrays")) return "slidingWindowMaximum";

  if (question.includes("level order traversal")) return "levelOrderTraversal";
  if (question.includes("level order")) return "levelOrderTraversal";
  if (question.includes("breadth first traversal tree")) return "levelOrderTraversal";

  if (question.includes("inorder traversal")) return "inorderTraversal";
  if (question.includes("inorder")) return "inorderTraversal";

  if (question.includes("preorder traversal")) return "preorderTraversal";
  if (question.includes("preorder")) return "preorderTraversal";

  if (question.includes("postorder traversal")) return "postorderTraversal";
  if (question.includes("postorder")) return "postorderTraversal";

  if (question.includes("bst insert")) return "bstInsert";
  if (question.includes("insert in bst")) return "bstInsert";
  if (question.includes("binary search tree insert")) return "bstInsert";

  if (question.includes("bst search")) return "bstSearch";
  if (question.includes("search in bst")) return "bstSearch";
  if (question.includes("binary search tree search")) return "bstSearch";

  if (question.includes("bfs")) return "bfsTraversal";
  if (question.includes("breadth first")) return "bfsTraversal";
  if (question.includes("dfs")) return "dfsTraversal";
  if (question.includes("depth first")) return "dfsTraversal";
  if (question.includes("cycle detection")) return "cycleDetectionUndirected";
  if (question.includes("detect cycle")) return "cycleDetectionUndirected";
  if (question.includes("topological sort")) return "topologicalSort";

  if (question.includes("dijkstra")) return "dijkstraAlgorithm";
  if (question.includes("prim")) return "primsAlgorithm";
  if (question.includes("kruskal")) return "kruskalsAlgorithm";
  if (question.includes("union find")) return "unionFindAlgorithm";
  if (question.includes("disjoint set")) return "unionFindAlgorithm";

  if (question.includes("fibonacci")) return "fibonacciDP";
  if (question.includes("climbing stairs")) return "climbingStairs";
  if (question.includes("coin change")) return "coinChange";

  if (question.includes("generate parentheses")) return "generateParentheses";
  if (question.includes("valid parentheses")) return "generateParentheses";
  if (question.includes("parentheses combinations")) return "generateParentheses";

  if (question.includes("sudoku solver")) return "sudokuSolver";
  if (question.includes("sudoku")) return "sudokuSolver";

  if (question.includes("rat in maze")) return "ratInMaze";
  if (question.includes("rat in a maze")) return "ratInMaze";
  if (question.includes("maze path")) return "ratInMaze";
  if (question.includes("maze solver")) return "ratInMaze";

  if (question.includes("combination sum")) return "combinationSum";
  if (question.includes("subset")) return "subsets";
  if (question.includes("subsets")) return "subsets";
  if (question.includes("permutation")) return "permutations";
  if (question.includes("permutations")) return "permutations";
  if (question.includes("n queens")) return "nQueens";
  if (question.includes("nqueens")) return "nQueens";
  if (question.includes("n-queens")) return "nQueens";
  if (question.includes("queens problem")) return "nQueens";

  return null;
}

module.exports.detectAlgorithm = detectAlgorithm;

function extractArray(text) {
  const bracketMatch = text.match(/\[(.*?)\]/);

  if (bracketMatch) {
    return bracketMatch[1]
      .split(/[, ]+/)
      .map((item) => item.trim().toLowerCase())
      .map((item) => {
        if (item === "null") return null;
        const num = Number(item);
        return Number.isNaN(num) ? null : num;
      })
      .filter((item) => item !== null);
  }

  const numbers = text.match(/-?\d+/g);

  if (numbers) {
    return numbers.map(Number);
  }

  return [];
}

module.exports.extractArray = extractArray;

function extractTarget(text) {
  const match =
    text.match(/\btarget\s*=?\s*(-?\d+)/i) ||
    text.match(/\bsearch\s*(?:for)?\s*(-?\d+)/i) ||
    text.match(/\bfind\s*(-?\d+)/i) ||
    text.match(/\bfor\s*(-?\d+)/i) ||
    text.match(/\binsert\s*(-?\d+)/i);

  return match ? Number(match[1]) : null;
}

module.exports.extractTarget = extractTarget;

function extractIntervals(text) {
  const matches = text.match(
    /\[\s*\[\s*-?\d+\s*,\s*-?\d+\s*\](\s*,\s*\[\s*-?\d+\s*,\s*-?\d+\s*\])*\s*\]/
  );

  if (!matches) return [];

  try {
    const parsed = JSON.parse(matches[0]);

    if (
      Array.isArray(parsed) &&
      parsed.every(
        (item) =>
          Array.isArray(item) &&
          item.length === 2 &&
          item.every((num) => typeof num === "number")
      )
    ) {
      return parsed;
    }

    return [];
  } catch (error) {
    return [];
  }
}

module.exports.extractIntervals = extractIntervals;

function extractWindowSize(text) {
  const match =
    text.match(/\bk\s*=\s*(\d+)/i) ||
    text.match(/\bwindow size\s*=?\s*(\d+)/i) ||
    text.match(/\bsize\s*=?\s*(\d+)/i) ||
    text.match(/\bof size\s*(\d+)/i) ||
    text.match(/\bk\s+(\d+)/i);

  return match ? Number(match[1]) : null;
}

module.exports.extractWindowSize = extractWindowSize;

function extractStartNode(text) {
  const match =
    text.match(/\bstart\s*=\s*([a-zA-Z0-9]+)/i) ||
    text.match(/\bstart node\s*([a-zA-Z0-9]+)/i) ||
    text.match(/\bfrom\s+node\s+([a-zA-Z0-9]+)/i) ||
    text.match(/\bfrom\s+([a-zA-Z0-9]+)/i);

  return match ? match[1] : null;
}

module.exports.extractStartNode = extractStartNode;

function extractGraph(text) {
  const match = text.match(/\{[\s\S]*\}/);

  if (!match) return null;

  try {
    const graph = JSON.parse(match[0]);
    if (graph && typeof graph === "object" && !Array.isArray(graph)) {
      return graph;
    }
    return null;
  } catch (error) {
    return null;
  }
}

module.exports.extractGraph = extractGraph;

function extractN(text) {
  const match =
    text.match(/\bn\s*=\s*(\d+)/i) ||
    text.match(/\bfor\s+(\d+)/i) ||
    text.match(/\bof\s+(\d+)/i) ||
    text.match(/\bstairs\s+(\d+)/i) ||
    text.match(/\bfibonacci\s+(\d+)/i) ||
    text.match(/\bparentheses\s+(\d+)/i) ||
    text.match(/\bpairs\s+(\d+)/i) ||
    text.match(/\bqueens\s+(\d+)/i) ||
    text.match(/\bboard\s+size\s+(\d+)/i);

  return match ? Number(match[1]) : null;
}

module.exports.extractN = extractN;

function extractAmount(text) {
  const match =
    text.match(/\bamount\s*=\s*(\d+)/i) ||
    text.match(/\bamount\s+(\d+)/i) ||
    text.match(/\bfor\s+amount\s+(\d+)/i) ||
    text.match(/\bmake\s+(\d+)/i) ||
    text.match(/\btotal\s+(\d+)/i);

  return match ? Number(match[1]) : null;
}

module.exports.extractAmount = extractAmount;

function extractCoins(text) {
  const match = text.match(/\bcoins?\s*[:=]?\s*\[([^\]]+)\]/i);

  if (match) {
    return match[1]
      .split(/[, ]+/)
      .map((item) => Number(item.trim()))
      .filter((num) => !Number.isNaN(num));
  }

  const coinPhraseMatch = text.match(/\bcoins?\s+((?:\d+\s*,\s*)*\d+)/i);

  if (coinPhraseMatch) {
    return coinPhraseMatch[1]
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((num) => !Number.isNaN(num));
  }

  return [];
}

module.exports.extractCoins = extractCoins;

function extractBoard(text) {
  const match = text.match(
    /\[\s*\[(?:[\s\S]*?)\]\s*(?:,\s*\[(?:[\s\S]*?)\]\s*)*\]/
  );

  if (!match) return null;

  try {
    const parsed = JSON.parse(match[0]);

    if (Array.isArray(parsed) && parsed.every((row) => Array.isArray(row))) {
      return parsed;
    }

    return null;
  } catch (error) {
    return null;
  }
}

module.exports.extractBoard = extractBoard;

function extractMaze(text) {
  const match = text.match(
    /\[\s*\[(?:[\s\S]*?)\]\s*(?:,\s*\[(?:[\s\S]*?)\]\s*)*\]/
  );

  if (!match) return null;

  try {
    const parsed = JSON.parse(match[0]);

    if (
      Array.isArray(parsed) &&
      parsed.every(
        (row) =>
          Array.isArray(row) &&
          row.every((cell) => typeof cell === "number")
      )
    ) {
      return parsed;
    }

    return null;
  } catch (error) {
    return null;
  }
}

module.exports.extractMaze = extractMaze;

function parseQuestion(question) {
  const algorithm = detectAlgorithm(question);
  const array = extractArray(question);
  const target = extractTarget(question);
  const intervals = extractIntervals(question);
  const windowSize = extractWindowSize(question);
  const graph = extractGraph(question);
  const startNode = extractStartNode(question);
  const n = extractN(question);
  const amount = extractAmount(question);
  const coins = extractCoins(question);
  const board = extractBoard(question);
  const maze = extractMaze(question);

  return {
    algorithm,
    array,
    target,
    intervals,
    windowSize,
    graph,
    startNode,
    n,
    amount,
    coins,
    board,
    maze,
  };
}

module.exports.parseQuestion = parseQuestion;