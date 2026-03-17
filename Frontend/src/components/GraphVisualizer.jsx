import { useEffect, useMemo, useState } from "react";

function GraphVisualizer({ steps = [], speed = 800 }) {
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

  const graph = current.graph || {};
  const visited = current.visited || [];
  const order = current.order || [];
  const queue = current.queue || [];
  const stack = current.stack || [];
  const indegree = current.indegree || {};
  const currentNode = current.current ?? current.node ?? null;
  const edgeFrom = current.from ?? null;
  const edgeTo = current.to ?? null;
  const cycleEdge = current.cycleEdge || [];

  const distances = current.distances || {};
  const previous = current.previous || {};
  const mstEdges = current.mstEdges || [];
  const totalWeight = current.totalWeight ?? null;
  const parent = current.parent || {};
  const rank = current.rank || {};

  const nodes = Object.keys(graph);

  const nextStep = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const isNodeVisited = (node) =>
    visited.includes(node) || visited.includes(Number(node));

  const isMstEdge = (from, to) => {
    return mstEdges.some(
      (edge) =>
        (String(edge.from) === String(from) && String(edge.to) === String(to)) ||
        (String(edge.from) === String(to) && String(edge.to) === String(from))
    );
  };

  const getNodeClass = (node) => {
    let cls = "bg-slate-700 border-slate-600 text-white";

    if (isNodeVisited(node)) {
      cls = "bg-green-600 border-green-400 text-white";
    }

    if (String(currentNode) === String(node)) {
      cls = "bg-yellow-500 border-yellow-300 text-black";
    }

    if (
      cycleEdge.length === 2 &&
      (String(cycleEdge[0]) === String(node) ||
        String(cycleEdge[1]) === String(node))
    ) {
      cls = "bg-red-600 border-red-400 text-white";
    }

    return cls;
  };

  const edgeList = useMemo(() => {
    const edges = [];
    const seen = new Set();

    Object.entries(graph).forEach(([from, neighbors]) => {
      if (!Array.isArray(neighbors)) return;

      neighbors.forEach((neighbor) => {
        let to;
        let weight = null;

        if (Array.isArray(neighbor)) {
          to = neighbor[0];
          weight = neighbor[1];
        } else {
          to = neighbor;
        }

        const keyA = `${from}->${to}`;
        const keyB = `${to}->${from}`;

        if (!seen.has(keyA) && !seen.has(keyB)) {
          edges.push({ from, to, weight });
          seen.add(keyA);
        }
      });
    });

    return edges;
  }, [graph]);

  return (
    <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold">Graph Visualization</h2>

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

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <p className="mb-4 text-sm text-slate-400">Nodes</p>
          <div className="flex flex-wrap gap-4">
            {nodes.length ? (
              nodes.map((node) => (
                <div
                  key={node}
                  className={`flex h-16 w-16 items-center justify-center rounded-full border-2 font-bold ${getNodeClass(
                    node
                  )}`}
                >
                  {node}
                </div>
              ))
            ) : (
              <p className="text-slate-400">No nodes available</p>
            )}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <p className="mb-4 text-sm text-slate-400">Edges</p>
          <div className="flex flex-col gap-3">
            {edgeList.length ? (
              edgeList.map((edge, idx) => {
                const isActive =
                  String(edge.from) === String(edgeFrom) &&
                  String(edge.to) === String(edgeTo);

                const isReverseActive =
                  String(edge.from) === String(edgeTo) &&
                  String(edge.to) === String(edgeFrom);

                const active = isActive || isReverseActive;
                const mst = isMstEdge(edge.from, edge.to);

                return (
                  <div
                    key={`${edge.from}-${edge.to}-${idx}`}
                    className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
                      active
                        ? "border-yellow-400 bg-yellow-500/20 text-yellow-200"
                        : mst
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                        : "border-slate-700 bg-slate-800 text-slate-200"
                    }`}
                  >
                    {edge.from} → {edge.to}
                    {edge.weight !== null ? `  (weight: ${edge.weight})` : ""}
                  </div>
                );
              })
            ) : (
              <p className="text-slate-400">No edges available</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Traversal Order</p>
          <p className="mt-1 font-medium">
            {order.length ? order.join(" → ") : "N/A"}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Visited Nodes</p>
          <p className="mt-1 font-medium">
            {visited.length ? visited.join(", ") : "N/A"}
          </p>
        </div>
      </div>

      {queue.length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Queue</p>
          <p className="mt-1 font-medium">{queue.join(" ← ")}</p>
        </div>
      )}

      {stack.length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Stack</p>
          <p className="mt-1 font-medium">{stack.join(" → ")}</p>
        </div>
      )}

      {(edgeFrom !== null || edgeTo !== null) && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Active Edge</p>
          <p className="mt-1 font-medium">
            {edgeFrom !== null && edgeTo !== null
              ? `${edgeFrom} → ${edgeTo}`
              : "N/A"}
          </p>
        </div>
      )}

      {Object.keys(indegree).length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="mb-3 text-sm text-slate-400">Indegree</p>
          <div className="flex flex-wrap gap-3">
            {Object.entries(indegree).map(([node, value]) => (
              <div
                key={node}
                className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium"
              >
                {node}: {value}
              </div>
            ))}
          </div>
        </div>
      )}

      {Object.keys(distances).length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="mb-3 text-sm text-slate-400">Distances</p>
          <div className="flex flex-wrap gap-3">
            {Object.entries(distances).map(([node, value]) => (
              <div
                key={node}
                className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium"
              >
                {node}: {value === Infinity ? "∞" : value}
              </div>
            ))}
          </div>
        </div>
      )}

      {Object.keys(previous).length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="mb-3 text-sm text-slate-400">Previous</p>
          <div className="flex flex-wrap gap-3">
            {Object.entries(previous).map(([node, value]) => (
              <div
                key={node}
                className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium"
              >
                {node}: {value ?? "null"}
              </div>
            ))}
          </div>
        </div>
      )}

      {mstEdges.length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="mb-3 text-sm text-slate-400">MST Edges</p>
          <div className="flex flex-col gap-2 text-sm">
            {mstEdges.map((edge, idx) => (
              <div key={idx} className="rounded-xl bg-slate-800 px-4 py-2">
                {edge.from} → {edge.to} ({edge.weight})
              </div>
            ))}
          </div>
        </div>
      )}

      {totalWeight !== null && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="text-sm text-slate-400">Total Weight</p>
          <p className="mt-1 font-medium">{totalWeight}</p>
        </div>
      )}

      {Object.keys(parent).length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="mb-3 text-sm text-slate-400">Disjoint Set Parent</p>
          <div className="flex flex-wrap gap-3">
            {Object.entries(parent).map(([node, value]) => (
              <div
                key={node}
                className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium"
              >
                {node}: {value}
              </div>
            ))}
          </div>
        </div>
      )}

      {Object.keys(rank).length > 0 && (
        <div className="mt-6 rounded-2xl bg-slate-950 p-4">
          <p className="mb-3 text-sm text-slate-400">Rank</p>
          <div className="flex flex-wrap gap-3">
            {Object.entries(rank).map(([node, value]) => (
              <div
                key={node}
                className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium"
              >
                {node}: {value}
              </div>
            ))}
          </div>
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
            <span className="h-4 w-4 rounded-full bg-slate-700"></span>
            <span>Normal Node</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-green-600"></span>
            <span>Visited</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-yellow-500"></span>
            <span>Current Node</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full bg-red-600"></span>
            <span>Cycle Node</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-4 w-4 rounded bg-emerald-500"></span>
            <span>MST Edge</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GraphVisualizer;