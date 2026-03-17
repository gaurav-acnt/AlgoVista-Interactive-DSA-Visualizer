import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

function ArrayVisualizer({ steps = [], speed = 800 }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(true);
  }, [steps]);

  useEffect(() => {
    if (!steps.length || !isPlaying) return;
    if (currentStep >= steps.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [currentStep, isPlaying, steps, speed]);

  const current = useMemo(() => steps[currentStep] || {}, [steps, currentStep]);

  const array = current.array || [];
  const indices = current.indices || [];
  const intervals = current.intervals || [];
  const mergedIntervals = current.merged || [];
  const outputArray = current.output || [];
  const dequeIndices = current.deque || [];
  const mapSnapshot = current.mapSnapshot || null;

  const dpArray = current.dp || [];
  const coins = current.coins || [];
  const amount = current.amount ?? null;
  const resultValue = current.result ?? null;

  const board = current.board || [];
  const maze = current.maze || [];
  const path = current.path || [];
  const solutions = current.solutions || current.allSolutions || [];
  const currentPath = current.currentPath || [];
  const currentString = current.currentString || current.string || "";
  const openCount = current.open ?? null;
  const closeCount = current.close ?? null;
  const row = current.row ?? null;
  const col = current.col ?? null;
  const num = current.num ?? current.value ?? current.chosenValue ?? null;
  const node = current.node ?? null;
  const stackOrQueue = current.stack || current.queue || [];
  const visited = current.visited || [];
  const recursionDepth = current.depth ?? current.level ?? null;

  const btStart = current.start ?? null;
  const btTarget = current.target ?? null;
  const btCurrentSum = current.currentSum ?? null;
  const chosenValue = current.chosenValue ?? null;
  const skippedValue = current.skippedValue ?? null;
  const reason = current.reason ?? null;

  const maxValue = Math.max(...array.map((v) => Math.abs(v)), 1);

  const pivotIndex = current.type === "pivot" ? current.index : null;
  const overwriteIndex = current.type === "overwrite" ? current.index : null;
  const minimumIndex = current.type === "minimum" ? current.index : null;
  const keyIndex = current.type === "key" ? current.index : null;
  const insertIndex = current.type === "insert" ? current.index : null;
  const checkIndex = current.type === "check" ? current.index : null;
  const foundIndex = current.type === "found" ? current.index : null;
  const heapifyIndex = current.type === "heapify" ? current.index : null;
  const countIndex = current.type === "count" ? current.index : null;
  const outputIndex = current.type === "outputPlace" ? current.index : null;
  const currentSumIndex = current.type === "currentSum" ? current.index : null;
  const resetIndex = current.type === "resetStart" ? current.index : null;
  const midIndex = current.type === "checkMid" ? current.mid : null;

  const currentIndex = current.type === "current" ? current.index : null;
  const prefixUpdateIndex = current.type === "prefixUpdate" ? current.index : null;

  const lookupIndex = current.type === "lookup" ? current.index : null;
  const pairIndices = current.type === "pairFound" ? current.indices || [] : [];

  const currentIntervalIndex =
    current.type === "intervalCompare" ||
    current.type === "intervalMerge" ||
    current.type === "intervalPush"
      ? current.currentIndex
      : null;

  const lastMergedIndex =
    current.type === "intervalCompare" || current.type === "intervalMerge"
      ? current.lastMergedIndex
      : null;

  const windowStart =
    current.type === "window" || current.type === "windowMax"
      ? current.start
      : null;

  const windowEnd =
    current.type === "window" || current.type === "windowMax"
      ? current.end
      : null;

  const dequePushIndex = current.type === "dequePush" ? current.index : null;
  const dequeRemovedIndex =
    current.type === "dequePop" ? current.removedIndex : null;
  const windowMaxIndex =
    current.type === "windowMax" ? current.maxIndex : null;

  const shiftFrom = current.type === "shift" ? current.from : null;
  const shiftTo = current.type === "shift" ? current.to : null;

  const sortedIndices = current.type === "sorted" ? current.indices || [] : [];

  const jumpStart = current.type === "jump" ? current.start : null;
  const jumpEnd = current.type === "jump" ? current.end : null;

  const blockStart = current.type === "block" ? current.start : null;
  const blockEnd = current.type === "block" ? current.end : null;

  const maxStart = current.type === "maxSum" ? current.start : null;
  const maxEnd = current.type === "maxSum" ? current.end : null;

  const heapSize =
    current.type === "heapify" ? current.heapSize : array.length;

  const isIntervalMode = intervals.length > 0;
  const isDPMode = dpArray.length > 0;
  const isBoardMode = Array.isArray(board) && board.length > 0;
  const isMazeMode = Array.isArray(maze) && maze.length > 0;
  const isNQueensMode =
    Array.isArray(board) &&
    board.length > 0 &&
    board.every((r) => Array.isArray(r)) &&
    board.some((r) => r.some((cell) => cell === "Q" || cell === "." || cell === 0 || cell === 1));
  const isRecursionMode =
    currentString !== "" ||
    openCount !== null ||
    closeCount !== null ||
    solutions.length > 0 ||
    recursionDepth !== null ||
    currentPath.length > 0;

  const nextStep = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const stringifyValue = (value) => {
    if (Array.isArray(value)) return JSON.stringify(value);
    if (value && typeof value === "object") return JSON.stringify(value);
    return String(value);
  };

  const renderSolution = (solution) => {
    if (
      Array.isArray(solution) &&
      solution.length > 0 &&
      solution.every((row) => Array.isArray(row))
    ) {
      return JSON.stringify(solution);
    }

    if (
      Array.isArray(solution) &&
      solution.length > 0 &&
      solution.every((row) => typeof row === "string")
    ) {
      return solution.join(" | ");
    }

    if (Array.isArray(solution)) {
      return JSON.stringify(solution);
    }

    return String(solution);
  };

  const getBarColor = (index) => {
    let bgClass = "bg-blue-600";

    if (current.type === "heapify" && index >= heapSize) {
      bgClass = "bg-slate-700";
    }

    if (
      windowStart !== null &&
      windowEnd !== null &&
      index >= windowStart &&
      index <= windowEnd
    ) {
      bgClass = "bg-cyan-600";
    }

    if (
      jumpStart !== null &&
      jumpEnd !== null &&
      index >= jumpStart &&
      index <= jumpEnd
    ) {
      bgClass = "bg-violet-500";
    }

    if (
      blockStart !== null &&
      blockEnd !== null &&
      index >= blockStart &&
      index <= blockEnd
    ) {
      bgClass = "bg-fuchsia-500";
    }

    if (
      maxStart !== null &&
      maxEnd !== null &&
      index >= maxStart &&
      index <= maxEnd
    ) {
      bgClass = "bg-green-500";
    }

    if (sortedIndices.includes(index)) bgClass = "bg-green-600";
    if (indices.includes(index)) bgClass = "bg-red-500";
    if (pairIndices.includes(index)) bgClass = "bg-green-400";
    if (dequeIndices.includes(index)) bgClass = "bg-orange-500";

    if (pivotIndex === index) bgClass = "bg-yellow-500";
    if (overwriteIndex === index) bgClass = "bg-emerald-500";
    if (minimumIndex === index) bgClass = "bg-purple-500";
    if (keyIndex === index) bgClass = "bg-pink-500";
    if (insertIndex === index) bgClass = "bg-green-500";
    if (shiftFrom === index || shiftTo === index) bgClass = "bg-orange-500";
    if (checkIndex === index) bgClass = "bg-cyan-500";
    if (foundIndex === index) bgClass = "bg-lime-500";
    if (heapifyIndex === index) bgClass = "bg-indigo-500";
    if (countIndex === index) bgClass = "bg-amber-500";
    if (outputIndex === index) bgClass = "bg-teal-500";
    if (midIndex === index) bgClass = "bg-violet-500";
    if (currentSumIndex === index) bgClass = "bg-sky-500";
    if (resetIndex === index) bgClass = "bg-rose-500";

    if (currentIndex === index) bgClass = "bg-blue-400";
    if (prefixUpdateIndex === index) bgClass = "bg-emerald-400";
    if (lookupIndex === index) bgClass = "bg-orange-400";
    if (dequePushIndex === index) bgClass = "bg-amber-400";
    if (dequeRemovedIndex === index) bgClass = "bg-rose-500";
    if (windowMaxIndex === index) bgClass = "bg-green-500";

    return bgClass;
  };

  const getDPCellColor = (index, value) => {
    let bgClass = "bg-slate-800";

    if (current.index === index) bgClass = "bg-blue-500";
    if (current.currentIndex === index) bgClass = "bg-blue-500";
    if (current.prevIndex === index) bgClass = "bg-purple-500";
    if (current.fromIndex === index) bgClass = "bg-orange-500";
    if (current.toIndex === index) bgClass = "bg-emerald-500";
    if (current.activeIndex === index) bgClass = "bg-amber-500";
    if (current.coinIndex === index) bgClass = "bg-pink-500";
    if (current.type === "found" && current.index === index) {
      bgClass = "bg-lime-500";
    }

    if (value === Infinity) bgClass = "bg-slate-700";

    return bgClass;
  };

  const getIntervalCardColor = (index) => {
    let bgClass = "bg-slate-800";

    if (index === lastMergedIndex) bgClass = "bg-yellow-500";
    if (index === currentIntervalIndex) bgClass = "bg-red-500";
    if (current.type === "intervalPush" && index === currentIntervalIndex) {
      bgClass = "bg-green-500";
    }
    if (current.type === "intervalMerge" && index === currentIntervalIndex) {
      bgClass = "bg-emerald-500";
    }

    return bgClass;
  };

  const getSudokuCellColor = (r, c, value) => {
    let bgClass = "bg-slate-800";

    if (r === row && c === col) bgClass = "bg-blue-500";
    if (current.type === "btCheck" && r === row && c === col) {
      bgClass = "bg-amber-500";
    }
    if (current.type === "btChoose" && r === row && c === col) {
      bgClass = "bg-emerald-500";
    }
    if (current.type === "btBacktrack" && r === row && c === col) {
      bgClass = "bg-rose-500";
    }
    if (current.type === "btReject" && r === row && c === col) {
      bgClass = "bg-red-500";
    }

    if (value !== 0 && value !== ".") {
      bgClass = bgClass === "bg-slate-800" ? "bg-slate-700" : bgClass;
    }

    return bgClass;
  };

  const getNQueensCellColor = (r, c, value) => {
    const isDark = (r + c) % 2 === 1;
    let bgClass = isDark ? "bg-slate-700" : "bg-slate-500";

    if (r === row && c === col) {
      if (current.type === "btCheck") bgClass = "bg-amber-500";
      else if (current.type === "btChoose") bgClass = "bg-emerald-500";
      else if (current.type === "btBacktrack") bgClass = "bg-rose-500";
      else if (current.type === "btReject") bgClass = "bg-red-500";
      else bgClass = "bg-blue-500";
    }

    if (value === "Q" || value === 1) {
      if (!(r === row && c === col)) {
        bgClass = "bg-violet-600";
      }
    }

    return bgClass;
  };

  const getMazeCellColor = (r, c, value) => {
    if (value === 0) return "bg-slate-950 border border-slate-800";

    if (r === row && c === col) {
      if (current.type === "btBacktrack" || current.type === "backtrack") {
        return "bg-rose-500";
      }
      if (
        current.type === "btCheck" ||
        current.type === "move" ||
        current.type === "explore"
      ) {
        return "bg-amber-500";
      }
      if (
        current.type === "btChoose" ||
        current.type === "solution" ||
        current.type === "btSolution"
      ) {
        return "bg-emerald-500";
      }
      if (current.type === "btReject") {
        return "bg-red-500";
      }

      return "bg-blue-500";
    }

    const inPath = path.some(
      (cell) => Array.isArray(cell) && cell[0] === r && cell[1] === c
    );
    if (inPath) return "bg-emerald-600 border border-slate-600";

    return "bg-slate-700 border border-slate-600";
  };

  return (
    <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold">Visualization</h2>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setIsPlaying(true)}
            className="rounded-2xl bg-blue-600 px-4 py-2 font-medium hover:bg-blue-500"
          >
            Play
          </button>
          <button
            onClick={() => setIsPlaying(false)}
            className="rounded-2xl bg-slate-700 px-4 py-2 font-medium hover:bg-slate-600"
          >
            Pause
          </button>
          <button
            onClick={prevStep}
            className="rounded-2xl bg-slate-700 px-4 py-2 font-medium hover:bg-slate-600"
          >
            Prev
          </button>
          <button
            onClick={nextStep}
            className="rounded-2xl bg-slate-700 px-4 py-2 font-medium hover:bg-slate-600"
          >
            Next
          </button>
        </div>
      </div>

      <div className="mt-6">
        <input
          type="range"
          min="0"
          max={Math.max(steps.length - 1, 0)}
          value={currentStep}
          onChange={(e) => {
            setIsPlaying(false);
            setCurrentStep(Number(e.target.value));
          }}
          className="w-full accent-blue-500"
        />
        <p className="mt-2 text-sm text-slate-400">
          Step {steps.length ? currentStep + 1 : 0} / {steps.length}
        </p>
      </div>

      <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-800 bg-slate-950 p-6">
        {isBoardMode ? (
          isNQueensMode ? (
            <div
              className="grid gap-2"
              style={{
                gridTemplateColumns: `repeat(${board[0]?.length || 1}, minmax(0, 1fr))`,
              }}
            >
              {board.map((boardRow, r) =>
                boardRow.map((value, c) => (
                  <motion.div
                    key={`${r}-${c}-${value}-${currentStep}`}
                    layout
                    transition={{ duration: 0.25 }}
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white shadow ${getNQueensCellColor(
                      r,
                      c,
                      value
                    )}`}
                  >
                    {value === "Q" || value === 1 ? "♛" : ""}
                  </motion.div>
                ))
              )}
            </div>
          ) : (
            <div className="grid w-fit grid-cols-9 gap-2">
              {board.map((boardRow, r) =>
                boardRow.map((value, c) => (
                  <motion.div
                    key={`${r}-${c}-${value}-${currentStep}`}
                    layout
                    transition={{ duration: 0.25 }}
                    className={`flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white shadow ${getSudokuCellColor(
                      r,
                      c,
                      value
                    )}`}
                  >
                    {value === 0 || value === "." ? "" : value}
                  </motion.div>
                ))
              )}
            </div>
          )
        ) : isMazeMode ? (
          <div
            className="grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${maze[0]?.length || 1}, minmax(0, 1fr))`,
            }}
          >
            {maze.map((mazeRow, r) =>
              mazeRow.map((value, c) => (
                <motion.div
                  key={`${r}-${c}-${value}-${currentStep}`}
                  layout
                  transition={{ duration: 0.25 }}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold text-white ${getMazeCellColor(
                    r,
                    c,
                    value
                  )}`}
                >
                  {r === 0 && c === 0
                    ? "S"
                    : r === maze.length - 1 && c === maze[0].length - 1
                    ? "E"
                    : value === 0
                    ? "X"
                    : ""}
                </motion.div>
              ))
            )}
          </div>
        ) : isDPMode ? (
          <div className="flex min-h-[180px] flex-wrap gap-4">
            {dpArray.map((value, index) => (
              <motion.div
                key={`${index}-${value}-${currentStep}`}
                layout
                transition={{ duration: 0.35 }}
                className={`rounded-2xl px-5 py-4 text-white shadow-lg ${getDPCellColor(
                  index,
                  value
                )}`}
              >
                <p className="text-xs text-slate-200">dp[{index}]</p>
                <p className="mt-1 text-lg font-bold">
                  {value === Infinity ? "∞" : value}
                </p>
              </motion.div>
            ))}
          </div>
        ) : !isIntervalMode ? (
          <div className="flex min-h-[320px] items-end gap-3">
            {array.map((value, index) => {
              const normalizedHeight =
                maxValue === 0
                  ? 44
                  : Math.max((Math.abs(value) / maxValue) * 260, 44);

              return (
                <motion.div
                  key={`${index}-${value}-${currentStep}`}
                  layout
                  transition={{ duration: 0.35 }}
                  className={`flex w-12 shrink-0 items-center justify-center rounded-t-xl text-sm font-bold text-white shadow-lg ${getBarColor(
                    index
                  )}`}
                  style={{ height: `${normalizedHeight}px` }}
                >
                  {value}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-[180px] flex-wrap gap-4">
            {intervals.map((interval, index) => (
              <motion.div
                key={`${index}-${interval[0]}-${interval[1]}-${currentStep}`}
                layout
                transition={{ duration: 0.35 }}
                className={`rounded-2xl px-5 py-4 text-white shadow-lg ${getIntervalCardColor(
                  index
                )}`}
              >
                <p className="text-xs text-slate-200">Interval {index}</p>
                <p className="mt-1 text-lg font-bold">
                  [{interval[0]}, {interval[1]}]
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {current.prefixArray && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Prefix Array</p>
          <div className="flex flex-wrap gap-3">
            {current.prefixArray.map((value, index) => (
              <div
                key={index}
                className={`flex h-14 w-14 items-center justify-center rounded-xl font-bold text-white ${
                  current.index === index ? "bg-emerald-500" : "bg-slate-800"
                }`}
              >
                {value}
              </div>
            ))}
          </div>
        </div>
      )}

      {current.countArray && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Count Array</p>
          <div className="flex flex-wrap gap-3">
            {current.countArray.map((value, index) => (
              <div
                key={index}
                className={`flex h-14 w-14 items-center justify-center rounded-xl font-bold text-white ${
                  current.activeIndex === index ? "bg-orange-500" : "bg-slate-800"
                }`}
              >
                {value}
              </div>
            ))}
          </div>
        </div>
      )}

      {dpArray.length > 0 && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">DP Table</p>
          <div className="flex flex-wrap gap-3">
            {dpArray.map((value, index) => (
              <div
                key={index}
                className={`flex h-14 min-w-[56px] items-center justify-center rounded-xl px-3 font-bold text-white ${getDPCellColor(
                  index,
                  value
                )}`}
              >
                {value === Infinity ? "∞" : value}
              </div>
            ))}
          </div>
        </div>
      )}

      {coins.length > 0 && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Coins</p>
          <div className="flex flex-wrap gap-3">
            {coins.map((coin, index) => (
              <div
                key={`${coin}-${index}`}
                className={`rounded-xl px-4 py-3 text-sm font-bold text-white ${
                  current.coinIndex === index ? "bg-pink-500" : "bg-slate-800"
                }`}
              >
                {coin}
              </div>
            ))}
          </div>
        </div>
      )}

      {mapSnapshot && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Hash Map</p>
          <div className="flex flex-wrap gap-3">
            {Object.entries(mapSnapshot).map(([key, value]) => (
              <div
                key={key}
                className="rounded-xl bg-slate-800 px-4 py-3 text-sm font-medium text-white"
              >
                {key} → {value}
              </div>
            ))}
          </div>
        </div>
      )}

      {mergedIntervals.length > 0 && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Merged Intervals</p>
          <div className="flex flex-wrap gap-3">
            {mergedIntervals.map((interval, index) => (
              <div
                key={`${index}-${interval[0]}-${interval[1]}`}
                className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white"
              >
                [{interval[0]}, {interval[1]}]
              </div>
            ))}
          </div>
        </div>
      )}

      {solutions.length > 0 && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Solutions</p>
          <div className="flex flex-wrap gap-3">
            {solutions.map((solution, index) => (
              <div
                key={`${index}-${JSON.stringify(solution)}`}
                className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white"
              >
                {renderSolution(solution)}
              </div>
            ))}
          </div>
        </div>
      )}

      {currentPath.length > 0 && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Current Backtracking Path</p>
          <div className="flex flex-wrap gap-3">
            {currentPath.map((item, index) => (
              <div
                key={`${index}-${JSON.stringify(item)}`}
                className="rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white"
              >
                {stringifyValue(item)}
              </div>
            ))}
          </div>
        </div>
      )}

      {path.length > 0 && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Current Path</p>
          <div className="flex flex-wrap gap-3">
            {path.map((cell, index) => (
              <div
                key={`${index}-${JSON.stringify(cell)}`}
                className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white"
              >
                {Array.isArray(cell) ? `(${cell[0]}, ${cell[1]})` : String(cell)}
              </div>
            ))}
          </div>
        </div>
      )}

      {currentString !== "" && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Current Recursive String</p>
          <p className="mt-2 break-all text-xl font-bold text-white">
            {currentString || "∅"}
          </p>
        </div>
      )}

      {(current.type === "dequePush" ||
        current.type === "dequePop" ||
        current.type === "windowMax") && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Deque (stores indices)</p>
          <div className="flex flex-wrap gap-3">
            {(current.deque || []).map((idx, i) => (
              <div
                key={`${idx}-${i}`}
                className="rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white"
              >
                {idx} ({array[idx]})
              </div>
            ))}
            {(!current.deque || current.deque.length === 0) && (
              <p className="text-sm text-slate-500">Deque is empty</p>
            )}
          </div>
        </div>
      )}

      {outputArray.length > 0 && (
        <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <p className="mb-4 text-sm text-slate-400">Output</p>
          <div className="flex flex-wrap gap-3">
            {outputArray.map((value, index) => (
              <div
                key={`${index}-${JSON.stringify(value)}`}
                className="flex min-h-[56px] min-w-[56px] items-center justify-center rounded-xl bg-green-600 px-4 font-bold text-white"
              >
                {Array.isArray(value) ? JSON.stringify(value) : value}
              </div>
            ))}
          </div>
        </div>
      )}

      {(current.type === "currentSum" || current.type === "maxSum") && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Current Sum Info</p>
          <p className="mt-1 font-medium">Sum: {current.sum}</p>
          {current.type === "maxSum" && (
            <p className="mt-1 text-sm text-slate-300">
              Best subarray: index {current.start} to {current.end}
            </p>
          )}
        </div>
      )}

      {current.type === "checkMid" && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Binary Search Info</p>
          <p className="mt-1 font-medium">
            Left: {current.left}, Mid: {current.mid}, Right: {current.right}
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Target: {current.target}
          </p>
        </div>
      )}

      {(current.type === "jump" || current.type === "block") && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Jump Search Info</p>
          <p className="mt-1 font-medium">
            Range: {current.start} to {current.end}
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Target: {current.target}
          </p>
        </div>
      )}

      {current.type === "heapify" && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Heap Info</p>
          <p className="mt-1 font-medium">Heapifying index {current.index}</p>
          <p className="mt-1 text-sm text-slate-300">
            Active heap size: {current.heapSize}
          </p>
        </div>
      )}

      {(current.type === "window" || current.type === "windowMax") && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Sliding Window Info</p>
          <p className="mt-1 font-medium">
            Window: {current.start} to {current.end}
          </p>
          {current.k !== undefined && (
            <p className="mt-1 text-sm text-slate-300">
              Window size: {current.k}
            </p>
          )}
          {current.type === "windowMax" && (
            <p className="mt-1 text-sm text-slate-300">
              Current maximum: {array[current.maxIndex]}
            </p>
          )}
        </div>
      )}

      {(isDPMode || current.n !== undefined || amount !== null) && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">DP Info</p>

          {current.n !== undefined && (
            <p className="mt-1 text-sm text-slate-300">n: {current.n}</p>
          )}

          {amount !== null && (
            <p className="mt-1 text-sm text-slate-300">Amount: {amount}</p>
          )}

          {current.coin !== undefined && (
            <p className="mt-1 text-sm text-slate-300">
              Current coin: {current.coin}
            </p>
          )}

          {current.value !== undefined && (
            <p className="mt-1 text-sm text-slate-300">
              Current value: {current.value}
            </p>
          )}

          {resultValue !== null && (
            <p className="mt-1 font-medium">
              Result: {resultValue === Infinity ? "∞" : resultValue}
            </p>
          )}
        </div>
      )}

      {(isRecursionMode || isBoardMode || isMazeMode) && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Recursion / Backtracking Info</p>

          {current.n !== undefined && (
            <p className="mt-1 text-sm text-slate-300">n: {current.n}</p>
          )}

          {openCount !== null && (
            <p className="mt-1 text-sm text-slate-300">Open count: {openCount}</p>
          )}

          {closeCount !== null && (
            <p className="mt-1 text-sm text-slate-300">Close count: {closeCount}</p>
          )}

          {recursionDepth !== null && (
            <p className="mt-1 text-sm text-slate-300">
              Depth: {recursionDepth}
            </p>
          )}

          {btStart !== null && (
            <p className="mt-1 text-sm text-slate-300">Start index: {btStart}</p>
          )}

          {btTarget !== null && (
            <p className="mt-1 text-sm text-slate-300">Target: {btTarget}</p>
          )}

          {btCurrentSum !== null && (
            <p className="mt-1 text-sm text-slate-300">
              Current sum: {btCurrentSum}
            </p>
          )}

          {row !== null && col !== null && (
            <p className="mt-1 text-sm text-slate-300">
              Position: ({row}, {col})
            </p>
          )}

          {num !== null && (
            <p className="mt-1 text-sm text-slate-300">Current value: {num}</p>
          )}

          {chosenValue !== null && (
            <p className="mt-1 text-sm text-slate-300">
              Chosen value: {chosenValue}
            </p>
          )}

          {skippedValue !== null && (
            <p className="mt-1 text-sm text-slate-300">
              Skipped value: {skippedValue}
            </p>
          )}

          {reason && (
            <p className="mt-1 text-sm text-slate-300">Reason: {reason}</p>
          )}

          {node !== null && (
            <p className="mt-1 text-sm text-slate-300">Node: {String(node)}</p>
          )}
        </div>
      )}

      {(visited.length > 0 || stackOrQueue.length > 0) && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {visited.length > 0 && (
            <div className="rounded-2xl bg-slate-950 p-4">
              <p className="mb-3 text-sm text-slate-400">Visited</p>
              <div className="flex flex-wrap gap-3">
                {visited.map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white"
                  >
                    {String(item)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {stackOrQueue.length > 0 && (
            <div className="rounded-2xl bg-slate-950 p-4">
              <p className="mb-3 text-sm text-slate-400">Stack / Queue</p>
              <div className="flex flex-wrap gap-3">
                {stackOrQueue.map((item, index) => (
                  <div
                    key={`${index}-${JSON.stringify(item)}`}
                    className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-bold text-white"
                  >
                    {Array.isArray(item) ? JSON.stringify(item) : String(item)}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Action</p>
          <p className="mt-1 font-medium capitalize">
            {current.type || "N/A"}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Message</p>
          <p className="mt-1 font-medium">
            {current.message || "No message available"}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-slate-950 p-4">
        <p className="mb-3 text-sm text-slate-400">Legend</p>
        <div className="flex flex-wrap gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-blue-600"></span>
            <span>Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-red-500"></span>
            <span>Compare / Invalid</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-yellow-500"></span>
            <span>Pivot / Last Merged</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-emerald-500"></span>
            <span>Overwrite / Place / Success</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-purple-500"></span>
            <span>Minimum / Previous</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-pink-500"></span>
            <span>Key / Coin</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-orange-500"></span>
            <span>Shift / Deque / Try</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-green-500"></span>
            <span>Insert / Best / Update</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-cyan-500"></span>
            <span>Check</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-lime-500"></span>
            <span>Found</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-green-600"></span>
            <span>Sorted / Path</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-indigo-500"></span>
            <span>Heapify</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-amber-500"></span>
            <span>Count / Active Cell</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-teal-500"></span>
            <span>Output Place</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-violet-500"></span>
            <span>Mid / Jump / Stack / Queen</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-fuchsia-500"></span>
            <span>Jump Block</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-sky-500"></span>
            <span>Current Sum</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-rose-500"></span>
            <span>Backtrack / Reset</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded bg-slate-700"></span>
            <span>Blocked / Fixed / Infinity</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArrayVisualizer;