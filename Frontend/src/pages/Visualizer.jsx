import { useEffect, useMemo, useState } from "react";
import {
  getAlgorithms,
  runManualVisualization,
  visualizeAlgorithm,
} from "../services/api";
import ArrayVisualizer from "../components/ArrayVisualizer";
import TreeVisualizer from "../components/TreeVisualizer";
import GraphVisualizer from "../components/GraphVisualizer";

function Visualizer() {
  const [question, setQuestion] = useState("");
  const [algorithms, setAlgorithms] = useState([]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("");

  const [arrayInput, setArrayInput] = useState("");
  const [targetInput, setTargetInput] = useState("");
  const [intervalsInput, setIntervalsInput] = useState("");
  const [windowSizeInput, setWindowSizeInput] = useState("");
  const [treeInput, setTreeInput] = useState("");
  const [graphInput, setGraphInput] = useState("");
  const [startNodeInput, setStartNodeInput] = useState("");
  const [nInput, setNInput] = useState("");
  const [coinsInput, setCoinsInput] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [boardInput, setBoardInput] = useState("");
  const [mazeInput, setMazeInput] = useState("");

  const [result, setResult] = useState(null);
  const [speed, setSpeed] = useState(800);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAlgorithms();
  }, []);

  const fetchAlgorithms = async () => {
    try {
      setError("");
      const res = await getAlgorithms();
      const list = Array.isArray(res?.data?.algorithms) ? res.data.algorithms : [];
      setAlgorithms(list);

      if (list.length > 0) {
        setSelectedAlgorithm((prev) => {
          const exists = list.some((algo) => algo.id === prev);
          return exists ? prev : list[0].id;
        });
      }
    } catch (err) {
      setError("Failed to load algorithms");
    }
  };

  const handleQuestionVisualize = async () => {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) {
      setError("Please enter an algorithm question");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const res = await visualizeAlgorithm(trimmedQuestion);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to visualize question");
    } finally {
      setLoading(false);
    }
  };

  const parseArrayInput = (input) => {
    return input
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((num) => !Number.isNaN(num));
  };

  const parseTreeInput = (input) => {
    return input
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter((item) => item !== "")
      .map((item) => {
        if (item === "null") return null;
        const num = Number(item);
        return Number.isNaN(num) ? null : num;
      });
  };

  const parseIntervalsInput = (input) => {
    try {
      const parsed = JSON.parse(input);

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

      return null;
    } catch {
      return null;
    }
  };

  const parseGraphInput = (input) => {
    try {
      const parsed = JSON.parse(input);

      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }

      return null;
    } catch {
      return null;
    }
  };

  const parseMatrixInput = (input) => {
    try {
      const parsed = JSON.parse(input);

      if (Array.isArray(parsed) && parsed.every((row) => Array.isArray(row))) {
        return parsed;
      }

      return null;
    } catch {
      return null;
    }
  };

  const isSearching =
    selectedAlgorithm === "binarySearch" ||
    selectedAlgorithm === "linearSearch" ||
    selectedAlgorithm === "jumpSearch" ||
    selectedAlgorithm === "twoSum" ||
    selectedAlgorithm === "bstSearch" ||
    selectedAlgorithm === "bstInsert" ||
    selectedAlgorithm === "combinationSum";

  const isSlidingWindow = selectedAlgorithm === "slidingWindowMaximum";
  const isMergeIntervals = selectedAlgorithm === "mergeIntervals";

  const isTreeAlgorithm =
    selectedAlgorithm === "bstInsert" ||
    selectedAlgorithm === "bstSearch" ||
    selectedAlgorithm === "levelOrderTraversal" ||
    selectedAlgorithm === "inorderTraversal" ||
    selectedAlgorithm === "preorderTraversal" ||
    selectedAlgorithm === "postorderTraversal";

  const isGraphTraversal =
    selectedAlgorithm === "bfsTraversal" ||
    selectedAlgorithm === "dfsTraversal";

  const isGraphOnly =
    selectedAlgorithm === "cycleDetectionUndirected" ||
    selectedAlgorithm === "topologicalSort";

  const isWeightedGraphTraversal =
    selectedAlgorithm === "dijkstraAlgorithm" ||
    selectedAlgorithm === "primsAlgorithm";

  const isWeightedGraphOnly =
    selectedAlgorithm === "kruskalsAlgorithm" ||
    selectedAlgorithm === "unionFindAlgorithm";

  const isGraphAlgorithm =
    isGraphTraversal ||
    isGraphOnly ||
    isWeightedGraphTraversal ||
    isWeightedGraphOnly;

  const isNumberInputAlgorithm =
    selectedAlgorithm === "fibonacciDP" ||
    selectedAlgorithm === "climbingStairs" ||
    selectedAlgorithm === "generateParentheses"||
    selectedAlgorithm === "nQueens";

  const isCoinChange = selectedAlgorithm === "coinChange";
  const isSudoku = selectedAlgorithm === "sudokuSolver";
  const isMaze = selectedAlgorithm === "ratInMaze";

  const handleManualVisualize = async () => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const payload = {
        algorithm: selectedAlgorithm,
      };

      if (!selectedAlgorithm) {
        setError("Please select an algorithm");
        setLoading(false);
        return;
      }

      if (isMergeIntervals) {
        const parsedIntervals = parseIntervalsInput(intervalsInput);

        if (!parsedIntervals || parsedIntervals.length === 0) {
          setError("Please enter valid intervals like [[1,3],[2,6],[8,10]]");
          setLoading(false);
          return;
        }

        payload.intervals = parsedIntervals;
      } else if (isSlidingWindow) {
        const parsedArray = parseArrayInput(arrayInput);

        if (parsedArray.length === 0) {
          setError("Please enter a valid comma-separated array");
          setLoading(false);
          return;
        }

        const k = Number(windowSizeInput);

        if (!k || Number.isNaN(k) || k <= 0) {
          setError("Please enter a valid window size");
          setLoading(false);
          return;
        }

        payload.array = parsedArray;
        payload.k = k;
        payload.windowSize = k;
      } else if (isCoinChange) {
        const parsedCoins = parseArrayInput(coinsInput);

        if (parsedCoins.length === 0) {
          setError("Please enter valid coins like 1,2,5");
          setLoading(false);
          return;
        }

        const amount = Number(amountInput);

        if (amountInput === "" || Number.isNaN(amount) || amount < 0) {
          setError("Please enter a valid amount");
          setLoading(false);
          return;
        }

        payload.coins = parsedCoins;
        payload.amount = amount;
      } else if (isNumberInputAlgorithm) {
        const n = Number(nInput);

        if (nInput === "" || Number.isNaN(n) || n < 0) {
          setError("Please enter a valid non-negative n");
          setLoading(false);
          return;
        }

        payload.n = n;
      } else if (isSudoku) {
        const parsedBoard = parseMatrixInput(boardInput);

        if (!parsedBoard || parsedBoard.length === 0) {
          setError(
            "Please enter a valid Sudoku board like [[5,3,0],[6,0,0],[0,9,8]]"
          );
          setLoading(false);
          return;
        }

        payload.board = parsedBoard;
      } else if (isMaze) {
        const parsedMaze = parseMatrixInput(mazeInput);

        if (!parsedMaze || parsedMaze.length === 0) {
          setError("Please enter a valid maze like [[1,0,0],[1,1,0],[0,1,1]]");
          setLoading(false);
          return;
        }

        payload.maze = parsedMaze;
      } else if (isSearching) {
        const parsedArray = parseArrayInput(arrayInput);

        if (parsedArray.length === 0 && !isTreeAlgorithm) {
          setError("Please enter a valid comma-separated array");
          setLoading(false);
          return;
        }

        if (targetInput === "" || Number.isNaN(Number(targetInput))) {
          setError("Please enter a valid target");
          setLoading(false);
          return;
        }

        if (!isTreeAlgorithm) {
          payload.array = parsedArray;
        }
        payload.target = Number(targetInput);
      } else if (isTreeAlgorithm) {
        const parsedTree = parseTreeInput(treeInput);

        if (parsedTree.length === 0) {
          setError("Please enter valid tree values like 10,5,15,null,7");
          setLoading(false);
          return;
        }

        payload.array = parsedTree;

        if (
          selectedAlgorithm === "bstInsert" ||
          selectedAlgorithm === "bstSearch"
        ) {
          if (targetInput === "" || Number.isNaN(Number(targetInput))) {
            setError("Please enter a valid target");
            setLoading(false);
            return;
          }

          payload.target = Number(targetInput);
        }
      } else if (isGraphTraversal || isWeightedGraphTraversal) {
        const parsedGraph = parseGraphInput(graphInput);

        if (!parsedGraph) {
          setError(
            'Please enter a valid graph like {"A":[["B",4],["C",2]],"B":[["A",4],["C",1]],"C":[["A",2]]}'
          );
          setLoading(false);
          return;
        }

        if (startNodeInput.trim() === "") {
          setError("Please enter a valid start node");
          setLoading(false);
          return;
        }

        payload.graph = parsedGraph;
        payload.startNode = startNodeInput.trim();
      } else if (isGraphOnly || isWeightedGraphOnly) {
        const parsedGraph = parseGraphInput(graphInput);

        if (!parsedGraph) {
          setError(
            'Please enter a valid graph like {"A":[["B",4],["C",2]],"B":[["A",4],["C",1]],"C":[["A",2]]}'
          );
          setLoading(false);
          return;
        }

        payload.graph = parsedGraph;
      } else {
        const parsedArray = parseArrayInput(arrayInput);

        if (parsedArray.length === 0) {
          setError("Please enter a valid comma-separated array");
          setLoading(false);
          return;
        }

        payload.array = parsedArray;
      }

      const res = await runManualVisualization(payload);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to run visualization");
    } finally {
      setLoading(false);
    }
  };

  const selectedAlgoMeta = useMemo(
    () => algorithms.find((algo) => algo.id === selectedAlgorithm),
    [algorithms, selectedAlgorithm]
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 md:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
            DSA Visualizer Playground
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-400">
            Visualize sorting, searching, array, tree, graph, dynamic programming,
            and backtracking algorithms using natural language questions or manual input.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
            {error}
          </div>
        )}

        <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h2 className="text-xl font-semibold">Question Mode</h2>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={question}
                onChange={(e) => {
                  setQuestion(e.target.value);
                  if (error) setError("");
                }}
                placeholder="Enter your algorithm question"
                className="flex-1 rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
              />
              <button
                onClick={handleQuestionVisualize}
                disabled={loading}
                className="w-full sm:w-auto rounded-2xl bg-blue-600 px-5 py-3 font-medium transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Loading..." : "Visualize"}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-4 sm:p-6 shadow-xl">
            <h2 className="text-xl font-semibold">Manual Mode</h2>
            <p className="mt-2 text-sm text-slate-400">
              Choose an algorithm and enter input directly.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Algorithm
                </label>
                <select
                  value={selectedAlgorithm}
                  onChange={(e) => {
                    setSelectedAlgorithm(e.target.value);
                    setError("");
                    setResult(null);
                  }}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                >
                  {algorithms.map((algo) => (
                    <option key={algo.id} value={algo.id}>
                      {algo.name}
                    </option>
                  ))}
                </select>
              </div>

              {isGraphAlgorithm ? (
                <>
                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Graph (Adjacency List JSON)
                    </label>
                    <textarea
                      value={graphInput}
                      onChange={(e) => setGraphInput(e.target.value)}
                      placeholder={
                        isWeightedGraphTraversal || isWeightedGraphOnly
                          ? 'e.g. {"A":[["B",4],["C",2]],"B":[["A",4],["C",1]],"C":[["A",2]]}'
                          : 'e.g. {"0":["1","2"],"1":["3"],"2":["4"],"3":[],"4":[]}'
                      }
                      rows={5}
                      className="w-full min-h-[120px] sm:min-h-[150px] rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>

                  {(isGraphTraversal || isWeightedGraphTraversal) && (
                    <div>
                      <label className="mb-2 block text-sm text-slate-300">
                        Start Node
                      </label>
                      <input
                        type="text"
                        value={startNodeInput}
                        onChange={(e) => setStartNodeInput(e.target.value)}
                        placeholder="e.g. A or 0"
                        className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                      />
                    </div>
                  )}
                </>
              ) : isMergeIntervals ? (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Intervals
                  </label>
                  <input
                    type="text"
                    value={intervalsInput}
                    onChange={(e) => setIntervalsInput(e.target.value)}
                    placeholder='e.g. [[1,3],[2,6],[8,10],[15,18]]'
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              ) : isCoinChange ? (
                <>
                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Coins
                    </label>
                    <input
                      type="text"
                      value={coinsInput}
                      onChange={(e) => setCoinsInput(e.target.value)}
                      placeholder="e.g. 1,2,5"
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Amount
                    </label>
                    <input
                      type="number"
                      value={amountInput}
                      onChange={(e) => setAmountInput(e.target.value)}
                      placeholder="e.g. 11"
                      className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                    />
                  </div>
                </>
              ) : isNumberInputAlgorithm ? (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">n</label>
                  <input
                    type="number"
                    value={nInput}
                    onChange={(e) => setNInput(e.target.value)}
                    placeholder="e.g. 3"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              ) : isSudoku ? (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Sudoku Board
                  </label>
                  <textarea
                    value={boardInput}
                    onChange={(e) => setBoardInput(e.target.value)}
                    placeholder='e.g. [[5,3,0,0,7,0,0,0,0],[6,0,0,1,9,5,0,0,0],[0,9,8,0,0,0,0,6,0],[8,0,0,0,6,0,0,0,3],[4,0,0,8,0,3,0,0,1],[7,0,0,0,2,0,0,0,6],[0,6,0,0,0,0,2,8,0],[0,0,0,4,1,9,0,0,5],[0,0,0,0,8,0,0,7,9]]'
                    rows={6}
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              ) : isMaze ? (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Maze
                  </label>
                  <textarea
                    value={mazeInput}
                    onChange={(e) => setMazeInput(e.target.value)}
                    placeholder='e.g. [[1,0,0,0],[1,1,0,1],[0,1,0,0],[1,1,1,1]]'
                    rows={5}
                    className="w-full min-h-[120px] sm:min-h-[150px] rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              ) : isTreeAlgorithm ? (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Tree Values
                  </label>
                  <input
                    type="text"
                    value={treeInput}
                    onChange={(e) => setTreeInput(e.target.value)}
                    placeholder="e.g. 10,5,15,null,7,12,18"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              ) : (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Array
                  </label>
                  <input
                    type="text"
                    value={arrayInput}
                    onChange={(e) => setArrayInput(e.target.value)}
                    placeholder="e.g. 7,2,5,3,9"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              )}

              {isSearching && !isTreeAlgorithm && (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Target
                  </label>
                  <input
                    type="number"
                    value={targetInput}
                    onChange={(e) => setTargetInput(e.target.value)}
                    placeholder="Enter target"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              )}

              {(selectedAlgorithm === "bstInsert" ||
                selectedAlgorithm === "bstSearch") && (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Target
                  </label>
                  <input
                    type="number"
                    value={targetInput}
                    onChange={(e) => setTargetInput(e.target.value)}
                    placeholder={
                      selectedAlgorithm === "bstInsert"
                        ? "Enter value to insert"
                        : "Enter value to search"
                    }
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              )}

              {isSlidingWindow && (
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Window Size (k)
                  </label>
                  <input
                    type="number"
                    value={windowSizeInput}
                    onChange={(e) => setWindowSizeInput(e.target.value)}
                    placeholder="Enter window size"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-blue-500"
                  />
                </div>
              )}

              <button
                onClick={handleManualVisualize}
                disabled={loading}
                className="w-full rounded-2xl bg-emerald-600 px-5 py-3 font-medium transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Running..." : "Run Visualization"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 grid-cols-1 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h3 className="text-lg font-semibold">Selected Algorithm</h3>

            {selectedAlgoMeta ? (
              <div className="mt-4 space-y-2 text-sm text-slate-300">
                <p>
                  <span className="font-medium text-white">Name:</span>{" "}
                  {selectedAlgoMeta.name}
                </p>
                <p>
                  <span className="font-medium text-white">Category:</span>{" "}
                  {selectedAlgoMeta.category}
                </p>
                <p>
                  <span className="font-medium text-white">Structure:</span>{" "}
                  {selectedAlgoMeta.structure}
                </p>
                <p>
                  <span className="font-medium text-white">Time Complexity:</span>{" "}
                  {selectedAlgoMeta.timeComplexity}
                </p>
                <p>
                  <span className="font-medium text-white">Space Complexity:</span>{" "}
                  {selectedAlgoMeta.spaceComplexity}
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-400">No algorithm selected</p>
            )}
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl lg:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h3 className="text-lg font-semibold">Animation Speed</h3>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
                {speed} ms
              </span>
            </div>

            <input
              type="range"
              min="100"
              max="1500"
              step="100"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="mt-6 w-full accent-blue-500"
            />
          </div>
        </div>

        {result && (
          <>
            <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
              <h2 className="text-2xl font-bold">{result.algorithm}</h2>
              <p className="mt-3 text-slate-400">{result.description}</p>

              <div className="mt-5 grid gap-4 grid-cols-2 sm:grid-cols-2 md:grid-cols-4">
                <div className="rounded-2xl bg-slate-950 p-4">
                  <p className="text-sm text-slate-400">Category</p>
                  <p className="mt-1 font-medium">{result.category}</p>
                </div>
                <div className="rounded-2xl bg-slate-950 p-4">
                  <p className="text-sm text-slate-400">Structure</p>
                  <p className="mt-1 font-medium">{result.structure}</p>
                </div>
                <div className="rounded-2xl bg-slate-950 p-4">
                  <p className="text-sm text-slate-400">Time Complexity</p>
                  <p className="mt-1 font-medium">{result.timeComplexity}</p>
                </div>
                <div className="rounded-2xl bg-slate-950 p-4">
                  <p className="text-sm text-slate-400">Space Complexity</p>
                  <p className="mt-1 font-medium">{result.spaceComplexity}</p>
                </div>
              </div>
            </div>

            {result.structure === "tree" ? (
              <TreeVisualizer steps={result.steps} speed={speed} />
            ) : result.structure === "graph" ? (
              <GraphVisualizer steps={result.steps} speed={speed} />
            ) : (
              <ArrayVisualizer steps={result.steps} speed={speed} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Visualizer;


