const StepEngine = require("../../engine/stepEngine");

function dfsTraversal(graph, startNode) {
  const engine = new StepEngine();

  if (!graph || startNode === undefined || startNode === null) {
    return engine.getSteps();
  }

  const visited = new Set();
  const order = [];

  function dfs(node) {
    visited.add(node);
    order.push(node);

    engine.visitNode(node, {
      graph,
      visited: [...visited],
      order: [...order],
      current: node,
      message: `Visited node ${node}`,
    });

    const neighbors = graph[node] || [];

    for (const neighbor of neighbors) {
      engine.traverseEdge(node, neighbor, {
        graph,
        visited: [...visited],
        order: [...order],
        current: node,
        message: `Traversing edge ${node} -> ${neighbor}`,
      });

      if (!visited.has(neighbor)) {
        engine.pushStack(neighbor, [...order]);
        dfs(neighbor);
        engine.popStack(neighbor, [...order]);
      }
    }
  }

  dfs(startNode);

  engine.addStep({
    type: "complete",
    graph,
    order,
    visited: [...visited],
    message: `DFS traversal completed. Order: ${order.join(" -> ")}`,
  });

  return engine.getSteps();
}

module.exports = dfsTraversal;