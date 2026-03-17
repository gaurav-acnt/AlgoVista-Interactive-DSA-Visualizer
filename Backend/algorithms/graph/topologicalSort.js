const StepEngine = require("../../engine/stepEngine");

function topologicalSort(graph) {
  const engine = new StepEngine();

  if (!graph) {
    return engine.getSteps();
  }

  const indegree = {};
  const queue = [];
  const order = [];

  for (const node of Object.keys(graph)) {
    indegree[node] = 0;
  }

  for (const node of Object.keys(graph)) {
    for (const neighbor of graph[node]) {
      if (indegree[neighbor] === undefined) indegree[neighbor] = 0;
      indegree[neighbor]++;
    }
  }

  engine.addStep({
    type: "indegree",
    graph,
    indegree: { ...indegree },
    message: "Calculated indegree of all nodes",
  });

  for (const node of Object.keys(indegree)) {
    if (indegree[node] === 0) {
      queue.push(node);
      engine.enqueueNode(node, queue);
    }
  }

  while (queue.length > 0) {
    const node = queue.shift();
    engine.dequeueNode(node, queue);

    order.push(node);
    engine.visitNode(node, {
      graph,
      indegree: { ...indegree },
      order: [...order],
      current: node,
      message: `Placed node ${node} in topological order`,
    });

    for (const neighbor of graph[node] || []) {
      engine.traverseEdge(node, neighbor, {
        graph,
        indegree: { ...indegree },
        order: [...order],
        current: node,
        message: `Reducing indegree of ${neighbor}`,
      });

      indegree[neighbor]--;

      engine.addStep({
        type: "indegreeUpdate",
        graph,
        indegree: { ...indegree },
        current: neighbor,
        order: [...order],
        message: `Indegree of ${neighbor} updated to ${indegree[neighbor]}`,
      });

      if (indegree[neighbor] === 0) {
        queue.push(neighbor);
        engine.enqueueNode(neighbor, queue);
      }
    }
  }

  engine.addStep({
    type: "complete",
    graph,
    order,
    indegree: { ...indegree },
    message:
      order.length === Object.keys(indegree).length
        ? `Topological sort completed. Order: ${order.join(" -> ")}`
        : "Graph contains a cycle, topological sort not possible",
  });

  return engine.getSteps();
}

module.exports = topologicalSort;