import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

function getNodeColor(nodeValue, current, visitedValues) {
  if (
    (current.type === "treeFound" || current.type === "treeVisit") &&
    current.value === nodeValue
  ) {
    return "bg-lime-500";
  }

  if (current.type === "visit" && current.node === nodeValue) {
    return "bg-yellow-500";
  }

  if (current.type === "treeInsert" && current.value === nodeValue) {
    return "bg-emerald-500";
  }

  if (visitedValues.includes(nodeValue)) {
    return "bg-green-600";
  }

  return "bg-slate-700";
}

function TreeNode({
  node,
  current,
  visitedValues,
  depth = 0,
  maxDepth = 0,
}) {
  if (!node) return null;

  const gapClass =
    depth === 0
      ? "gap-20"
      : depth === 1
      ? "gap-12"
      : depth === 2
      ? "gap-8"
      : "gap-4";

  const nodeColor = getNodeColor(node.value, current, visitedValues);

  return (
    <div className="flex flex-col items-center">
      <motion.div
        layout
        transition={{ duration: 0.35 }}
        className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-white shadow-lg ${nodeColor}`}
      >
        {node.value}
      </motion.div>

      {(node.left || node.right) && (
        <>
          <div className="flex h-10 items-start justify-center">
            <div className="h-5 w-px bg-slate-500" />
          </div>

          <div className={`flex items-start justify-center ${gapClass}`}>
            <div className="flex flex-col items-center">
              {node.left ? (
                <>
                  <div className="h-6 w-px -rotate-45 bg-slate-500" />
                  <TreeNode
                    node={node.left}
                    current={current}
                    visitedValues={visitedValues}
                    depth={depth + 1}
                    maxDepth={maxDepth}
                  />
                </>
              ) : (
                <div className="w-14" />
              )}
            </div>

            <div className="flex flex-col items-center">
              {node.right ? (
                <>
                  <div className="h-6 w-px rotate-45 bg-slate-500" />
                  <TreeNode
                    node={node.right}
                    current={current}
                    visitedValues={visitedValues}
                    depth={depth + 1}
                    maxDepth={maxDepth}
                  />
                </>
              ) : (
                <div className="w-14" />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function TreeVisualizer({ steps = [], speed = 1000 }) {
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

  const tree = current.tree || null;

  const visitedValues = useMemo(() => {
    return steps
      .slice(0, currentStep + 1)
      .filter(
        (step) =>
          step.type === "treeVisit" ||
          step.type === "treeFound" ||
          step.type === "treeInsert"
      )
      .map((step) => step.value)
      .filter((value) => value !== undefined && value !== null);
  }, [steps, currentStep]);

  const traversalResult = useMemo(() => {
    const resultStep = [...steps]
      .slice(0, currentStep + 1)
      .reverse()
      .find((step) => step.result);

    return resultStep?.result || [];
  }, [steps, currentStep]);

  const nextStep = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 text-white shadow-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold">Tree Visualization</h2>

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

      <div className="mt-8 overflow-x-auto rounded-3xl border border-slate-800 bg-slate-950 p-8">
        <div className="flex min-h-[420px] min-w-max items-start justify-center">
          {tree ? (
            <TreeNode
              node={tree}
              current={current}
              visitedValues={visitedValues}
            />
          ) : (
            <p className="text-slate-400">No tree data available</p>
          )}
        </div>
      </div>

      {traversalResult.length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Traversal Result</p>
          <p className="mt-1 font-medium">{traversalResult.join(" → ")}</p>
        </div>
      )}

      {(current.type === "treeFound" || current.type === "treeNotFound") && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Search Result</p>
          <p className="mt-1 font-medium">
            {current.type === "treeFound"
              ? `Target ${current.target} found`
              : `Target ${current.target} not found`}
          </p>
        </div>
      )}

      {current.type === "treeInsert" && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Insertion Info</p>
          <p className="mt-1 font-medium">
            Inserted value {current.value}
            {current.parent !== null && current.parent !== undefined
              ? ` under parent ${current.parent}`
              : " as root node"}
          </p>
        </div>
      )}

      {current.type === "visit" && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Current Node</p>
          <p className="mt-1 font-medium">Visiting node {current.node}</p>
        </div>
      )}

      {current.type === "edge" && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Traversal Edge</p>
          <p className="mt-1 font-medium">
            Moving from {current.from} to {current.to}
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Action</p>
          <p className="mt-1 font-medium capitalize">{current.type || "N/A"}</p>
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
            <span className="h-4 w-4 rounded-full bg-slate-700"></span>
            <span>Unvisited</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-green-600"></span>
            <span>Visited</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-yellow-500"></span>
            <span>Current Visit</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-lime-500"></span>
            <span>Found / Traversed Node</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-emerald-500"></span>
            <span>Inserted Node</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TreeVisualizer;