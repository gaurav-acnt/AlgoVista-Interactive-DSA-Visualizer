const StepEngine = require("../../engine/stepEngine");

function cycleDetectionUndirected(graph) {
  const engine = new StepEngine();

  if (!graph) {
    return engine.getSteps();
  }

  const visited = new Set();
  let hasCycle = false;

  function dfs(node, parent) {
    visited.add(node);

    engine.visitNode(node, {
      graph,
      visited: [...visited],
      current: node,
      message: `Visiting node ${node}`,
    });

    for (const neighbor of graph[node] || []) {
      engine.traverseEdge(node, neighbor, {
        graph,
        visited: [...visited],
        current: node,
        message: `Checking edge ${node} -> ${neighbor}`,
      });

      if (!visited.has(neighbor)) {
        if (dfs(neighbor, node)) return true;
      } else if (neighbor !== parent) {
        engine.addStep({
          type: "cycleFound",
          graph,
          current: node,
          cycleEdge: [node, neighbor],
          visited: [...visited],
          message: `Cycle found at edge ${node} - ${neighbor}`,
        });
        return true;
      }
    }

    return false;
  }

  for (const node of Object.keys(graph)) {
    if (!visited.has(node)) {
      if (dfs(node, null)) {
        hasCycle = true;
        break;
      }
    }
  }

  engine.addStep({
    type: hasCycle ? "complete" : "noCycle",
    graph,
    visited: [...visited],
    message: hasCycle
      ? "Cycle detection completed. Graph contains a cycle."
      : "Cycle detection completed. No cycle found.",
  });

  return engine.getSteps();
}

module.exports = cycleDetectionUndirected;