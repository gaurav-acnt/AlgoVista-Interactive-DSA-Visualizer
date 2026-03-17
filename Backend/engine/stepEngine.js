class StepEngine {
  constructor() {
    this.steps = [];
  }

  addStep(step) {
    this.steps.push(step);
  }

  compare(array, i, j, message = null) {
    this.steps.push({
      type: "compare",
      indices: [i, j],
      array: [...array],
      message: message || `Comparing ${array[i]} and ${array[j]}`,
    });
  }

  swap(array, i, j, message = null) {
    this.steps.push({
      type: "swap",
      indices: [i, j],
      array: [...array],
      message: message || `Swapping ${array[i]} and ${array[j]}`,
    });
  }

  markSorted(array, index) {
    this.steps.push({
      type: "sorted",
      indices: [index],
      array: [...array],
      message: `${array[index]} is in correct position`,
    });
  }

  markSortedRange(array, indices) {
    this.steps.push({
      type: "sorted",
      indices: [...indices],
      array: [...array],
      message: `Marked indices ${indices.join(", ")} as sorted`,
    });
  }

  split(array, left, right) {
    this.steps.push({
      type: "split",
      range: [left, right],
      array: [...array],
      message: `Splitting array from ${left} to ${right}`,
    });
  }

  merge(array, left, right) {
    this.steps.push({
      type: "merge",
      range: [left, right],
      array: [...array],
      message: `Merging array from ${left} to ${right}`,
    });
  }

  overwrite(array, index, value) {
    this.steps.push({
      type: "overwrite",
      index,
      value,
      array: [...array],
      message: `Placing ${value} at index ${index}`,
    });
  }

  pivot(array, index) {
    this.steps.push({
      type: "pivot",
      index,
      array: [...array],
      message: `Pivot selected: ${array[index]}`,
    });
  }

  markMinimum(array, index) {
    this.steps.push({
      type: "minimum",
      index,
      array: [...array],
      message: `Current minimum is ${array[index]} at index ${index}`,
    });
  }

  selectKey(array, index) {
    this.steps.push({
      type: "key",
      index,
      array: [...array],
      message: `Selected key ${array[index]} at index ${index}`,
    });
  }

  shift(array, from, to) {
    this.steps.push({
      type: "shift",
      from,
      to,
      array: [...array],
      message: `Shifting value from index ${from} to index ${to}`,
    });
  }

  insert(array, index, value) {
    this.steps.push({
      type: "insert",
      index,
      value,
      array: [...array],
      message: `Inserted ${value} at index ${index}`,
    });
  }

  check(array, index, target) {
    this.steps.push({
      type: "check",
      index,
      target,
      array: [...array],
      message: `Checking ${array[index]} against target ${target}`,
    });
  }

  found(array, index, target = null) {
    this.steps.push({
      type: "found",
      index,
      target,
      array: [...array],
      message:
        target !== null
          ? `Found target ${target} at index ${index}`
          : `Found value at index ${index}`,
    });
  }

  notFound(array, target = null) {
    this.steps.push({
      type: "notFound",
      target,
      array: [...array],
      message:
        target !== null
          ? `Target ${target} was not found in the array`
          : `Value was not found in the array`,
    });
  }

  checkMid(array, left, right, mid, target = null) {
    this.steps.push({
      type: "checkMid",
      left,
      right,
      mid,
      target,
      array: [...array],
      message:
        target !== null
          ? `Checking middle index ${mid} with value ${array[mid]} for target ${target}`
          : `Checking middle index ${mid} with value ${array[mid]}`,
    });
  }

  highlight(array, index, message = null) {
    this.steps.push({
      type: "highlight",
      indices: [index],
      array: [...array],
      message: message || `Highlighting index ${index}`,
    });
  }

  heapify(array, index, heapSize) {
    this.steps.push({
      type: "heapify",
      index,
      heapSize,
      array: [...array],
      message: `Heapifying at index ${index} with heap size ${heapSize}`,
    });
  }

  heapBuilt(array) {
    this.steps.push({
      type: "heapBuilt",
      array: [...array],
      message: "Max Heap has been built",
    });
  }

  count(array, index, value) {
    this.steps.push({
      type: "count",
      index,
      value,
      array: [...array],
      message: `Counting value ${value} at index ${index}`,
    });
  }

  countArray(countArr, activeIndex = null) {
    this.steps.push({
      type: "countArray",
      countArray: [...countArr],
      activeIndex,
      message:
        activeIndex !== null
          ? `Updated count at index ${activeIndex}`
          : "Updated count array",
    });
  }

  outputPlace(array, index, value) {
    this.steps.push({
      type: "outputPlace",
      index,
      value,
      array: [...array],
      message: `Placed ${value} at output index ${index}`,
    });
  }

  jump(array, start, end, target) {
    this.steps.push({
      type: "jump",
      start,
      end,
      target,
      array: [...array],
      message: `Jumping from index ${start} to ${end} for target ${target}`,
    });
  }

  block(array, start, end, target) {
    this.steps.push({
      type: "block",
      start,
      end,
      target,
      array: [...array],
      message: `Target ${target} may be between index ${start} and ${end}`,
    });
  }

  currentSum(array, index, sum) {
    this.steps.push({
      type: "currentSum",
      index,
      sum,
      array: [...array],
      message: `Current sum at index ${index} is ${sum}`,
    });
  }

  maxSum(array, start, end, sum) {
    this.steps.push({
      type: "maxSum",
      start,
      end,
      sum,
      array: [...array],
      message: `New maximum subarray found from index ${start} to ${end} with sum ${sum}`,
    });
  }

  resetStart(array, index) {
    this.steps.push({
      type: "resetStart",
      index,
      array: [...array],
      message: `Starting new subarray from index ${index}`,
    });
  }

  current(array, index) {
    this.steps.push({
      type: "current",
      index,
      array: [...array],
      message: `Processing index ${index}`,
    });
  }

  prefixUpdate(array, prefixArray, index, value) {
    this.steps.push({
      type: "prefixUpdate",
      index,
      value,
      array: [...array],
      prefixArray: [...prefixArray],
      message: `Prefix sum at index ${index} updated to ${value}`,
    });
  }

  lookup(array, index, value, complement) {
    this.steps.push({
      type: "lookup",
      index,
      value,
      complement,
      array: [...array],
      message: `Checking if complement ${complement} exists for ${value}`,
    });
  }

  hashInsert(array, index, value, mapSnapshot) {
    this.steps.push({
      type: "hashInsert",
      index,
      value,
      mapSnapshot: { ...mapSnapshot },
      array: [...array],
      message: `Stored value ${value} at index ${index} in hashmap`,
    });
  }

  pairFound(array, firstIndex, secondIndex, target) {
    this.steps.push({
      type: "pairFound",
      indices: [firstIndex, secondIndex],
      target,
      array: [...array],
      message: `Found pair at indices ${firstIndex} and ${secondIndex} for target ${target}`,
    });
  }

  intervalCompare(intervals, currentIndex, lastMergedIndex) {
    this.steps.push({
      type: "intervalCompare",
      intervals: intervals.map((item) => [...item]),
      currentIndex,
      lastMergedIndex,
      message: `Comparing interval ${JSON.stringify(
        intervals[currentIndex]
      )} with merged interval ${JSON.stringify(intervals[lastMergedIndex])}`,
    });
  }

  intervalMerge(intervals, merged, currentIndex, lastMergedIndex) {
    this.steps.push({
      type: "intervalMerge",
      intervals: intervals.map((item) => [...item]),
      merged: merged.map((item) => [...item]),
      currentIndex,
      lastMergedIndex,
      message: `Merged overlapping intervals into ${JSON.stringify(
        merged[merged.length - 1]
      )}`,
    });
  }

  intervalPush(intervals, merged, currentIndex) {
    this.steps.push({
      type: "intervalPush",
      intervals: intervals.map((item) => [...item]),
      merged: merged.map((item) => [...item]),
      currentIndex,
      message: `Added non-overlapping interval ${JSON.stringify(
        intervals[currentIndex]
      )}`,
    });
  }

  intervalSorted(intervals) {
    this.steps.push({
      type: "intervalSorted",
      intervals: intervals.map((item) => [...item]),
      message: "Intervals sorted by starting time",
    });
  }

  window(array, start, end, k) {
    this.steps.push({
      type: "window",
      start,
      end,
      k,
      array: [...array],
      message: `Current window is from index ${start} to ${end}`,
    });
  }

  dequePush(array, deque, index) {
    this.steps.push({
      type: "dequePush",
      index,
      deque: [...deque],
      array: [...array],
      message: `Added index ${index} to deque`,
    });
  }

  dequePop(array, deque, removedIndex, reason) {
    this.steps.push({
      type: "dequePop",
      removedIndex,
      deque: [...deque],
      array: [...array],
      message: `Removed index ${removedIndex} from deque (${reason})`,
    });
  }

  windowMax(array, start, end, maxIndex, output, deque = [], k = null) {
    this.steps.push({
      type: "windowMax",
      start,
      end,
      maxIndex,
      output: [...output],
      deque: [...deque],
      k,
      array: [...array],
      message: `Maximum for window [${start}, ${end}] is ${array[maxIndex]}`,
    });
  }

  visitNode(node, extra = {}) {
    this.steps.push({
      type: "visit",
      node,
      ...extra,
      message: extra.message || `Visiting node ${node}`,
    });
  }

  enqueueNode(node, queue = []) {
    this.steps.push({
      type: "enqueue",
      node,
      queue: [...queue],
      message: `Added node ${node} to queue`,
    });
  }

  dequeueNode(node, queue = []) {
    this.steps.push({
      type: "dequeue",
      node,
      queue: [...queue],
      message: `Removed node ${node} from queue`,
    });
  }

  pushStack(node, stack = []) {
    this.steps.push({
      type: "push",
      node,
      stack: [...stack],
      message: `Pushed node ${node} to stack`,
    });
  }

  popStack(node, stack = []) {
    this.steps.push({
      type: "pop",
      node,
      stack: [...stack],
      message: `Popped node ${node} from stack`,
    });
  }

  traverseEdge(from, to, extra = {}) {
    this.steps.push({
      type: "edge",
      from,
      to,
      ...extra,
      message: extra.message || `Traversing edge from ${from} to ${to}`,
    });
  }

  treeInsert(tree, value, parent = null) {
    this.steps.push({
      type: "treeInsert",
      tree: JSON.parse(JSON.stringify(tree)),
      value,
      parent,
      message:
        parent !== null
          ? `Inserted ${value} under parent ${parent}`
          : `Inserted root node ${value}`,
    });
  }

  treeVisit(tree, value, traversalType = "traversal") {
    this.steps.push({
      type: "treeVisit",
      tree: JSON.parse(JSON.stringify(tree)),
      value,
      traversalType,
      message: `Visited node ${value} during ${traversalType}`,
    });
  }

  graphState(graph, extra = {}) {
    this.steps.push({
      type: "graphState",
      graph: JSON.parse(JSON.stringify(graph)),
      ...extra,
      message: extra.message || "Graph state updated",
    });
  }

  cycleFound(graph, from, to, extra = {}) {
    this.steps.push({
      type: "cycleFound",
      graph: JSON.parse(JSON.stringify(graph)),
      from,
      to,
      ...extra,
      message: extra.message || `Cycle found on edge ${from} -> ${to}`,
    });
  }

  indegreeState(graph, indegree, extra = {}) {
    this.steps.push({
      type: "indegree",
      graph: JSON.parse(JSON.stringify(graph)),
      indegree: { ...indegree },
      ...extra,
      message: extra.message || "Indegree state updated",
    });
  }

  error(message) {
    this.steps.push({
      type: "error",
      message,
    });
  }

  init(array, message = "Initialization step") {
    this.steps.push({
      type: "init",
      array: [...array],
      message,
    });
  }

  update(array, index, comparing = [], message = null) {
    this.steps.push({
      type: "update",
      index,
      comparing: [...comparing],
      array: [...array],
      message: message || `Updated value at index ${index}`,
    });
  }

  result(array, index, result, message = "Final result") {
    this.steps.push({
      type: "result",
      index,
      result,
      array: [...array],
      message,
    });
  }

  coin(array, currentCoin, message = null) {
    this.steps.push({
      type: "coin",
      currentCoin,
      array: [...array],
      message: message || `Processing coin ${currentCoin}`,
    });
  }

  btEnter(array, currentPath = [], extra = {}) {
    this.steps.push({
      type: "btEnter",
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      ...extra,
      message: extra.message || "Entering recursion",
    });
  }

  btCheck(array, index, currentPath = [], extra = {}) {
    this.steps.push({
      type: "btCheck",
      index,
      indices: index !== undefined && index !== null ? [index] : [],
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      ...extra,
      message: extra.message || "Checking choice",
    });
  }

  btChoose(array, index, chosenValue, currentPath = [], extra = {}) {
    this.steps.push({
      type: "btChoose",
      index,
      indices: index !== undefined && index !== null ? [index] : [],
      chosenValue,
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      ...extra,
      message: extra.message || `Choose ${chosenValue}`,
    });
  }

  btReject(array, index, currentPath = [], extra = {}) {
    this.steps.push({
      type: "btReject",
      index,
      indices: index !== undefined && index !== null ? [index] : [],
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      ...extra,
      message: extra.message || extra.reason || "Choice rejected",
    });
  }

  btBacktrack(array, index, chosenValue, currentPath = [], extra = {}) {
    this.steps.push({
      type: "btBacktrack",
      index,
      indices: index !== undefined && index !== null ? [index] : [],
      chosenValue,
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      ...extra,
      message: extra.message || `Backtracking from ${chosenValue}`,
    });
  }

  btSkip(array, index, skippedValue, currentPath = [], extra = {}) {
    this.steps.push({
      type: "btSkip",
      index,
      indices: index !== undefined && index !== null ? [index] : [],
      skippedValue,
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      ...extra,
      message: extra.message || `Skipping ${skippedValue}`,
    });
  }

  btSolution(array, currentPath = [], allSolutions = [], extra = {}) {
    this.steps.push({
      type: "btSolution",
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      allSolutions: Array.isArray(allSolutions)
        ? JSON.parse(JSON.stringify(allSolutions))
        : allSolutions,
      ...extra,
      message: extra.message || "Solution found",
    });
  }

  btDone(array, allSolutions = [], extra = {}) {
    this.steps.push({
      type: "btDone",
      array: [...array],
      allSolutions: Array.isArray(allSolutions)
        ? JSON.parse(JSON.stringify(allSolutions))
        : allSolutions,
      ...extra,
      message: extra.message || "Backtracking complete",
    });
  }

   parenthesesState(path, open, close, n, extra = {}) {
    this.steps.push({
      type: "parenthesesState",
      path: Array.isArray(path) ? [...path] : path,
      currentPath: Array.isArray(path) ? [...path] : path,
      open,
      close,
      n,
      ...extra,
      message:
        extra.message ||
        `Current sequence: ${Array.isArray(path) ? path.join("") : path}`,
    });
  }

  sudokuState(board, row = null, col = null, value = null, extra = {}) {
    this.steps.push({
      type: "sudokuState",
      board: board.map((r) => [...r]),
      row,
      col,
      value,
      ...extra,
      message:
        extra.message ||
        (row !== null && col !== null
          ? `Sudoku state at row ${row}, col ${col}`
          : "Sudoku board updated"),
    });
  }

  mazeState(maze, row = null, col = null, path = [], extra = {}) {
    this.steps.push({
      type: "mazeState",
      maze: maze.map((r) => [...r]),
      row,
      col,
      path: Array.isArray(path) ? [...path] : path,
      currentPath: Array.isArray(path) ? [...path] : path,
      ...extra,
      message:
        extra.message ||
        (row !== null && col !== null
          ? `Rat at cell (${row}, ${col})`
          : "Maze state updated"),
    });
  }

    combinationState(array, target, currentPath = [], extra = {}) {
    this.steps.push({
      type: "combinationState",
      array: [...array],
      target,
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      path: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      ...extra,
      message:
        extra.message ||
        `Current combination: ${
          Array.isArray(currentPath) ? currentPath.join(", ") : currentPath
        }, target left: ${target}`,
    });
  }

  permutationState(array, currentPath = [], used = [], extra = {}) {
    this.steps.push({
      type: "permutationState",
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      path: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      used: Array.isArray(used) ? [...used] : used,
      visited: Array.isArray(used)
        ? array.filter((_, index) => used[index])
        : [],
      ...extra,
      message:
        extra.message ||
        `Current permutation path: ${
          Array.isArray(currentPath) ? currentPath.join(", ") : currentPath
        }`,
    });
  }

  subsetState(array, currentPath = [], extra = {}) {
    this.steps.push({
      type: "subsetState",
      array: [...array],
      currentPath: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      path: Array.isArray(currentPath) ? [...currentPath] : currentPath,
      ...extra,
      message:
        extra.message ||
        `Current subset: ${
          Array.isArray(currentPath) ? currentPath.join(", ") : currentPath
        }`,
    });
  }

  nQueensState(board, row = null, col = null, extra = {}) {
    this.steps.push({
      type: "nQueensState",
      board: board.map((r) => [...r]),
      row,
      col,
      ...extra,
      message:
        extra.message ||
        (row !== null && col !== null
          ? `Checking board at row ${row}, col ${col}`
          : "N-Queens board updated"),
    });
  }

  boardState(board, row = null, col = null, extra = {}) {
    this.steps.push({
      type: "boardState",
      board: board.map((r) => [...r]),
      row,
      col,
      ...extra,
      message:
        extra.message ||
        (row !== null && col !== null
          ? `Board state at row ${row}, col ${col}`
          : "Board updated"),
    });
  }


  getSteps() {
    return this.steps;
  }

  clearSteps() {
    this.steps = [];
  }
}

module.exports = StepEngine;




 