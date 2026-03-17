const StepEngine = require("../../engine/stepEngine");

function bfsTraversal(graph, startNode) {
  const engine = new StepEngine();

  if (!graph || startNode === undefined || startNode === null) {
    return engine.getSteps();
  }

  const visited = new Set();
  const queue = [];
  const order = [];

  queue.push(startNode);
  visited.add(startNode);
  engine.enqueueNode(startNode, queue);

  while (queue.length > 0) {
    const node = queue.shift();
    engine.dequeueNode(node, queue);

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
        message: `Checking edge ${node} -> ${neighbor}`,
      });

      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);

        engine.enqueueNode(neighbor, queue);
      }
    }
  }

  engine.addStep({
    type: "complete",
    graph,
    order,
    visited: [...visited],
    message: `BFS traversal completed. Order: ${order.join(" -> ")}`,
  });

  return engine.getSteps();
}

module.exports = bfsTraversal;