const bubbleSort = require("../algorithms/sorting/bubbleSort");
const mergeSort = require("../algorithms/sorting/mergeSort");
const quickSort = require("../algorithms/sorting/quickSort");
const binarySearch = require("../algorithms/searching/binarySearch");
const selectionSort = require("../algorithms/sorting/selectionSort");
const insertionSort = require("../algorithms/sorting/insertionSort");
const linearSearch = require("../algorithms/searching/linearSearch");
const heapSort = require("../algorithms/sorting/heapSort");
const countingSort = require("../algorithms/sorting/countingSort");
const jumpSearch = require("../algorithms/searching/jumpSearch");
const kadaneAlgorithm = require("../algorithms/array/kadaneAlgorithm");
const prefixSum = require("../algorithms/array/prefixSum");
const twoSum = require("../algorithms/array/twoSum");
const mergeIntervals = require("../algorithms/array/mergeIntervals");
const slidingWindowMaximum = require("../algorithms/array/slidingWindowMaximum");

const levelOrderTraversal = require("../algorithms/trees/levelOrderTraversal");
const inorderTraversal = require("../algorithms/trees/inorderTraversal");
const preorderTraversal = require("../algorithms/trees/preorderTraversal");
const postorderTraversal = require("../algorithms/trees/postorderTraversal");
const bstInsert = require("../algorithms/trees/bstInsert");
const bstSearch = require("../algorithms/trees/bstSearch");

const bfsTraversal = require("../algorithms/graph/bfsTraversal");
const dfsTraversal = require("../algorithms/graph/dfsTraversal");
const cycleDetectionUndirected = require("../algorithms/graph/cycleDetectionUndirected");
const topologicalSort = require("../algorithms/graph/topologicalSort");
const dijkstraAlgorithm = require("../algorithms/graph/dijkstraAlgorithm");
const primsAlgorithm = require("../algorithms/graph/primsAlgorithm");
const kruskalsAlgorithm = require("../algorithms/graph/kruskalsAlgorithm");
const unionFindAlgorithm = require("../algorithms/graph/unionFindAlgorithm");

const fibonacciDP = require("../algorithms/dp/fibonacciDP");
const climbingStairs = require("../algorithms/dp/climbingStairs");
const coinChange = require("../algorithms/dp/coinChange");

const generateParentheses = require("../algorithms/backtracking/generateParentheses");
const sudokuSolver = require("../algorithms/backtracking/sudokuSolver");
const ratInMaze = require("../algorithms/backtracking/ratInMaze");
const combinationSum = require("../algorithms/backtracking/combinationSum");
const subsets = require("../algorithms/backtracking/subsets");
const permutations = require("../algorithms/backtracking/permutations");
const nQueens = require("../algorithms/backtracking/nQueens");

const algorithmRegistry = {
  bubbleSort: {
    name: "Bubble Sort",
    category: "Sorting",
    type: "array",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    description: "Repeatedly swaps adjacent elements if they are in wrong order.",
    run: (input) => bubbleSort(input.array),
  },

  mergeSort: {
    name: "Merge Sort",
    category: "Sorting",
    type: "array",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    description: "Divide and conquer algorithm that splits arrays and merges them.",
    run: (input) => mergeSort(input.array),
  },

  quickSort: {
    name: "Quick Sort",
    category: "Sorting",
    type: "array",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(log n)",
    description: "Uses a pivot to partition array recursively.",
    run: (input) => quickSort(input.array),
  },

  selectionSort: {
    name: "Selection Sort",
    category: "Sorting",
    type: "array",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    description:
      "Repeatedly selects the minimum element from the unsorted part and places it at the beginning.",
    run: (input) => selectionSort(input.array),
  },

  binarySearch: {
    name: "Binary Search",
    category: "Searching",
    type: "array",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    description: "Searches sorted array by repeatedly dividing the search range.",
    run: (input) => binarySearch(input.array, input.target),
  },

  insertionSort: {
    name: "Insertion Sort",
    category: "Sorting",
    type: "array",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    description:
      "Builds the sorted array one item at a time by inserting each element into its correct position.",
    run: (input) => insertionSort(input.array),
  },

  linearSearch: {
    name: "Linear Search",
    category: "Searching",
    type: "array",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    description:
      "Searches for a target by checking each element one by one from left to right.",
    run: (input) => linearSearch(input.array, input.target),
  },

  heapSort: {
    name: "Heap Sort",
    category: "Sorting",
    type: "array",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1)",
    description: "Builds a max heap and repeatedly extracts the maximum element.",
    run: (input) => heapSort(input.array),
  },

  countingSort: {
    name: "Counting Sort",
    category: "Sorting",
    type: "array",
    timeComplexity: "O(n + k)",
    spaceComplexity: "O(k)",
    description: "Counts frequency of elements and reconstructs the sorted array.",
    run: (input) => countingSort(input.array),
  },

  jumpSearch: {
    name: "Jump Search",
    category: "Searching",
    type: "array",
    timeComplexity: "O(√n)",
    spaceComplexity: "O(1)",
    description:
      "Searches a sorted array by jumping ahead in blocks, then performing linear search in the identified block.",
    run: (input) => jumpSearch(input.array, input.target),
  },

  kadaneAlgorithm: {
    name: "Kadane’s Algorithm",
    category: "Array",
    type: "array",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    description: "Finds the maximum sum subarray using a running sum approach.",
    run: (input) => kadaneAlgorithm(input.array),
  },

  prefixSum: {
    name: "Prefix Sum",
    category: "Array",
    type: "array",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    description:
      "Builds a prefix sum array where each index stores the sum of all previous elements including itself.",
    run: (input) => prefixSum(input.array),
  },

  twoSum: {
    name: "Two Sum",
    category: "Array",
    type: "array",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    description: "Uses a hashmap to find two numbers whose sum equals the target.",
    run: (input) => twoSum(input.array, input.target),
  },

  mergeIntervals: {
    name: "Merge Intervals",
    category: "Array",
    type: "interval",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    description: "Merges all overlapping intervals after sorting them by start time.",
    run: (input) => mergeIntervals(input.intervals),
  },

  slidingWindowMaximum: {
    name: "Sliding Window Maximum",
    category: "Array",
    type: "array",
    timeComplexity: "O(n)",
    spaceComplexity: "O(k)",
    description:
      "Finds the maximum element in every subarray of size k using a deque.",
    run: (input) => slidingWindowMaximum(input.array, input.k),
  },

  levelOrderTraversal: {
    name: "Level Order Traversal",
    category: "Trees",
    type: "tree",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    description: "Traverses the tree level by level using a queue.",
    run: (input) => levelOrderTraversal(input.array),
  },

  inorderTraversal: {
    name: "Inorder Traversal",
    category: "Trees",
    type: "tree",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    description: "Traverses left subtree, root, then right subtree.",
    run: (input) => inorderTraversal(input.array),
  },

  preorderTraversal: {
    name: "Preorder Traversal",
    category: "Trees",
    type: "tree",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    description: "Traverses root, left subtree, then right subtree.",
    run: (input) => preorderTraversal(input.array),
  },

  postorderTraversal: {
    name: "Postorder Traversal",
    category: "Trees",
    type: "tree",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h)",
    description: "Traverses left subtree, right subtree, then root.",
    run: (input) => postorderTraversal(input.array),
  },

  bstInsert: {
    name: "BST Insert",
    category: "Trees",
    type: "tree",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    description: "Inserts a new value into a Binary Search Tree at the correct position.",
    run: (input) => bstInsert(input.array, input.target),
  },

  bstSearch: {
    name: "BST Search",
    category: "Trees",
    type: "tree",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    description: "Searches for a value in a Binary Search Tree.",
    run: (input) => bstSearch(input.array, input.target),
  },

  bfsTraversal: {
    name: "BFS Traversal",
    category: "Graph",
    type: "graph",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    description: "Traverses graph level by level using a queue.",
    run: (input) => bfsTraversal(input.graph, input.startNode),
  },

  dfsTraversal: {
    name: "DFS Traversal",
    category: "Graph",
    type: "graph",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    description: "Traverses graph depth first using recursion or stack.",
    run: (input) => dfsTraversal(input.graph, input.startNode),
  },

  cycleDetectionUndirected: {
    name: "Cycle Detection (Undirected Graph)",
    category: "Graph",
    type: "graph",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    description: "Detects whether an undirected graph contains a cycle.",
    run: (input) => cycleDetectionUndirected(input.graph),
  },

  topologicalSort: {
    name: "Topological Sort",
    category: "Graph",
    type: "graph",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    description: "Finds a linear ordering of vertices in a DAG.",
    run: (input) => topologicalSort(input.graph),
  },

  dijkstraAlgorithm: {
    name: "Dijkstra's Algorithm",
    category: "Graph",
    type: "graph",
    timeComplexity: "O(V²)",
    spaceComplexity: "O(V)",
    description:
      "Finds shortest distance from a source node to all other nodes in a weighted graph.",
    run: (input) => dijkstraAlgorithm(input.graph, input.startNode),
  },

  primsAlgorithm: {
    name: "Prim's Algorithm",
    category: "Graph",
    type: "graph",
    timeComplexity: "O(V²)",
    spaceComplexity: "O(V)",
    description:
      "Finds the Minimum Spanning Tree of a weighted graph by growing it one edge at a time.",
    run: (input) => primsAlgorithm(input.graph, input.startNode),
  },

  kruskalsAlgorithm: {
    name: "Kruskal's Algorithm",
    category: "Graph",
    type: "graph",
    timeComplexity: "O(E log E)",
    spaceComplexity: "O(V)",
    description:
      "Finds the Minimum Spanning Tree by selecting edges in increasing order of weight.",
    run: (input) => kruskalsAlgorithm(input.graph),
  },

  unionFindAlgorithm: {
    name: "Union Find",
    category: "Graph",
    type: "graph",
    timeComplexity: "O(E α(V))",
    spaceComplexity: "O(V)",
    description:
      "Manages disjoint sets efficiently using path compression and union by rank.",
    run: (input) => unionFindAlgorithm(input.graph),
  },

  fibonacciDP: {
    name: "Fibonacci DP",
    category: "Dynamic Programming",
    type: "array",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    description: "Builds Fibonacci numbers step by step using dynamic programming.",
    run: (input) => fibonacciDP(input.n),
  },

  climbingStairs: {
    name: "Climbing Stairs",
    category: "Dynamic Programming",
    type: "array",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    description:
      "Finds the number of distinct ways to climb stairs using dynamic programming.",
    run: (input) => climbingStairs(input.n),
  },

  coinChange: {
    name: "Coin Change",
    category: "Dynamic Programming",
    type: "array",
    timeComplexity: "O(coins × amount)",
    spaceComplexity: "O(amount)",
    description:
      "Finds the minimum number of coins needed to make a target amount using dynamic programming.",
    run: (input) => coinChange(input.coins, input.amount),
  },

  generateParentheses: {
    name: "Generate Parentheses",
    category: "Backtracking",
    type: "backtracking",
    timeComplexity: "O(4^n / √n)",
    spaceComplexity: "O(n)",
    description:
      "Generates all valid combinations of n pairs of parentheses using backtracking.",
    run: (input) => generateParentheses(input.n),
  },

  sudokuSolver: {
    name: "Sudoku Solver",
    category: "Backtracking",
    type: "board",
    timeComplexity: "Exponential",
    spaceComplexity: "O(81)",
    description:
      "Solves a Sudoku board by trying valid numbers recursively and backtracking when needed.",
    run: (input) => sudokuSolver(input.board),
  },

  ratInMaze: {
    name: "Rat in a Maze",
    category: "Backtracking",
    type: "maze",
    timeComplexity: "Exponential",
    spaceComplexity: "O(n²)",
    description:
      "Finds all possible paths for a rat to move from start to destination in a maze using backtracking.",
    run: (input) => ratInMaze(input.maze),
  },

  combinationSum: {
    name: "Combination Sum",
    category: "Backtracking",
    type: "array",
    timeComplexity: "Exponential",
    spaceComplexity: "O(target)",
    description:
      "Finds all unique combinations where chosen numbers can be used multiple times to reach the target sum.",
    run: (input) => combinationSum(input.array, input.target),
  },

  subsets: {
    name: "Subsets",
    category: "Backtracking",
    type: "array",
    timeComplexity: "O(2^n)",
    spaceComplexity: "O(n)",
    description:
      "Generates all possible subsets of the given array using backtracking.",
    run: (input) => subsets(input.array),
  },

  permutations: {
    name: "Permutations",
    category: "Backtracking",
    type: "array",
    timeComplexity: "O(n × n!)",
    spaceComplexity: "O(n)",
    description:
      "Generates all possible permutations of the given array using backtracking.",
    run: (input) => permutations(input.array),
  },

  nQueens: {
    name: "N-Queens",
    category: "Backtracking",
    type: "board",
    timeComplexity: "O(n!)",
    spaceComplexity: "O(n)",
    description:
      "Places N queens on an N x N chessboard so that no two queens attack each other.",
    run: (input) => nQueens(input.n),
  },
};

module.exports = algorithmRegistry;